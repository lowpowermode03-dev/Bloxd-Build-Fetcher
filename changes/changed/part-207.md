# Changed — Bundle Modifications Report (Part 207 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `207 / 210` (**235** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 206](part-206.md) · [Part 208 →](part-208.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1384 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 627. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18970` → after: `L61642-L61710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R61642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L61642-L61710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L61642-L61710) · [Before (L18970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L18970)

```diff
-               return Om.length ? Promise.all(Om).then((() => Qm)) : Qm
+             },
+             showKeys: XU,
+             hide: () => {
+               (0, hU.reportAnalyticsClick)({
+                 id: "prompt.dismiss",
+                 value: `toast:${aU.kind}`
+               }), dU.h.dismiss(pU), sU()
+             }
+           })]
+         })
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => iU,
+         h: () => zU,
+         i: () => LU,
+ ... (53 more added lines; see GitHub link above)
```

#### 628. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18972-L18977` → after: `L61712-L62420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R61712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L61712-L62420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L61712-L62420) · [Before (L18972-L18977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L18972-L18977)

```diff
-           }));
- 
-           function gx(mm, xm, Qm, am, Xm) {
-             if (mm.issues.length) {
-               if (Xm && !(Qm in am)) return;
-               xm.issues.push(...Sm(Qm, mm.issues))
+           };
+         for (const HU of EU.m) HU !== pU && (dU[HU] = {
+           ...dU[HU],
+           eligibleFromMs: Math.max(dU[HU].eligibleFromMs, aU + bU)
+         });
+         return dU
+       }
+ 
+       function WU(UU, pU, aU) {
+         const {
+           cycle: cU,
+           shownAtMs: XU,
+           toastedAtMs: dU,
+           eligibleFromMs: HU
+         } = UU[pU], sU = 0 === cU && EU.m.every((pU => 0 === UU[pU].cycle));
+         return null === dU && (sU || null !== XU || HU <= aU)
+ ... (693 more added lines; see GitHub link above)
```

#### 629. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18979-L18993` → after: `L62422-L62488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62422-L62488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62422-L62488) · [Before (L18979-L18993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L18979-L18993)

```diff
-             void 0 === mm.value ? Qm in am && (xm.value[Qm] = void 0) : xm.value[Qm] = mm.value
-           }
- 
-           function Yx(mm) {
-             const xm = Object.keys(mm.shape);
-             for (const Xm of xm)
-               if (!mm.shape?.[Xm]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${Xm}": expected a Zod schema`);
-             const Qm = (am = mm.shape, Object.keys(am).filter((mm => "optional" === am[mm]._zod.optin && "optional" === am[mm]._zod.optout)));
-             var am;
-             return {
-               ...mm,
-               keys: xm,
-               keySet: new Set(xm),
-               numKeys: xm.length,
-               optionalKeys: new Set(Qm)
+           }),
+           error: rU,
+           children: [(0, TU.jsx)(dU.j, {
+             className: "AccountRecoveryPrimary",
+             disabled: !GU || "resend" === MU,
+             loading: "verify" === MU,
+             onClick: () => {
+               SU()
+             },
+             children: hU("general:continue")
+           }), iU && (0, TU.jsxs)("div", {
+             className: "AccountRecoveryResend",
+             children: [(0, TU.jsx)(HU.d, {
+               disabled: null !== MU,
+               onClick: null === LU ? sU : () => {
+                 NU(LU)
+ ... (51 more added lines; see GitHub link above)
```

#### 630. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18996-L19007` → after: `L62521-L62723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62521-L62723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62521-L62723) · [Before (L18996-L19007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L18996-L19007)

```diff
- 
-           function vx(mm, xm, Qm, am, Xm, Om) {
-             const nm = [],
-               gm = Xm.keySet,
-               Ym = Xm.catchall._zod,
-               cm = Ym.def.type,
-               Km = "optional" === Ym.optout;
-             for (const ym in xm) {
-               if (gm.has(ym)) continue;
-               if ("never" === cm) {
-                 nm.push(ym);
-                 continue
+         }), [pU, hU, aU, cU]), null === HU ? (0, TU.jsx)(fU, {
+           title: XU("accountRecovery:findTitle"),
+           children: (0, TU.jsx)(IU.c, {})
+         }) : (0, TU.jsx)(fU, {
+           title: XU("accountRecovery:findTitle"),
+           error: HU,
+           children: (0, TU.jsx)(dU.c, {
+             className: "AccountRecoveryPrimary",
+             padDefaultFocus: !0,
+             onClick: () => {
+               sU(null), DU(hU + 1)
+             },
+             children: XU("general:tryAgain")
+           })
+         })
+       }
+ ... (187 more added lines; see GitHub link above)
```

#### 631. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19009-L19047` → after: `L62725-L62738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62725-L62738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62725-L62738) · [Before (L19009-L19047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19009-L19047)

```diff
-               const Xm = Ym.run({
-                 value: xm[ym],
-                 issues: []
-               }, am);
-               Xm instanceof Promise ? mm.push(Xm.then((mm => gx(mm, Qm, ym, xm, Km)))) : gx(Xm, Qm, ym, xm, Km)
-             }
-             return nm.length && Qm.issues.push({
-               code: "unrecognized_keys",
-               keys: nm,
-               input: xm,
-               inst: Om
-             }), mm.length ? Promise.all(mm).then((() => Qm)) : Qm
-           }
-           const cx = am("$ZodObject", ((mm, xm) => {
-             Hm.init(mm, xm);
-             const Qm = Object.getOwnPropertyDescriptor(xm, "shape");
- ... (23 more removed lines; see GitHub link above)
+             });
+           case "code":
+             return (0, TU.jsx)(FU, {
+               api: MU.c,
+               pending: CU.pending,
+               onResent: UU => {
+                 rU({
+                   kind: "code",
+                   pending: UU
+                 })
+               },
+               onVerified: BU,
+               onUseAnotherEmail: () => {
+                 (0, RU.c)(), qU()
```

#### 632. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19049-L19052` → after: `L62740-L62876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62740-L62876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62740-L62876) · [Before (L19049-L19052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19049-L19052)

```diff
-               return Qm
-             }));
-             const Xm = Pm,
-               Om = xm.catchall;
+             }, CU.pending.requestId);
+           case "link":
+             return (0, TU.jsx)(ZU, {
+               link: CU.link,
+               onVerified: BU,
+               onRefused: xU
+             });
+           case "account":
+             return (0, TU.jsx)(WU, {
+               api: MU.c,
+               verified: CU.verified,
+               byStoreAccount: CU.byStoreAccount,
+               onUseEmail: () => {
+                 lU()
+               },
+               onRefused: CU.byStoreAccount ? () => {
+ ... (121 more added lines; see GitHub link above)
```

#### 633. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19054-L19073` → after: `L62878-L62882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62878-L62882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62878-L62882) · [Before (L19054-L19073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19054-L19073)

```diff
-             mm._zod.parse = (xm, Qm) => {
-               nm ?? (nm = am.value);
-               const gm = xm.value;
-               if (!Xm(gm)) return xm.issues.push({
-                 expected: "object",
-                 code: "invalid_type",
-                 input: gm,
-                 inst: mm
-               }), xm;
-               xm.value = {};
-               const Ym = [],
-                 cm = nm.shape;
-               for (const mm of nm.keys) {
-                 const am = cm[mm],
-                   Xm = "optional" === am._zod.optout,
-                   Om = am._zod.run({
- ... (4 more removed lines; see GitHub link above)
+             try {
+               aU = await this.trafficCode()
+             } catch (EU) {
+               return console.error("Account recovery couldn't get a traffic code:", EU), {
+                 error: EU instanceof vU.d ? "verifyHuman" : "failed"
```

#### 634. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19077-L19088` → after: `L62885-L62892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62885-L62892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62885-L62892) · [Before (L19077-L19088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19077-L19088)

```diff
-           }));
- 
-           function Kx(mm, xm, Qm, am) {
-             for (const Om of mm)
-               if (0 === Om.issues.length) return xm.value = Om.value, xm;
-             const Xm = mm.filter((mm => !om(mm)));
-             return 1 === Xm.length ? (xm.value = Xm[0].value, Xm[0]) : (xm.issues.push({
-               code: "invalid_union",
-               input: xm.value,
-               inst: Qm,
-               errors: mm.map((mm => mm.issues.map((mm => rm(mm, am, gm())))))
-             }), xm)
+             return await this.send("request", null === pU ? {
+               email: UU,
+               trafficCode: aU
+             } : {
+               email: UU,
+               trafficCode: aU,
+               resendOf: pU
+             })
```

#### 635. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19090-L19114` → after: `L62894-L62925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62894-L62925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62894-L62925) · [Before (L19090-L19114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19090-L19114)

```diff
-           const yx = am("$ZodUnion", ((mm, xm) => {
-             Hm.init(mm, xm), bm(mm._zod, "optin", (() => xm.options.some((mm => "optional" === mm._zod.optin)) ? "optional" : void 0)), bm(mm._zod, "optout", (() => xm.options.some((mm => "optional" === mm._zod.optout)) ? "optional" : void 0)), bm(mm._zod, "values", (() => {
-               if (xm.options.every((mm => mm._zod.values))) return new Set(xm.options.flatMap((mm => Array.from(mm._zod.values))))
-             })), bm(mm._zod, "pattern", (() => {
-               if (xm.options.every((mm => mm._zod.pattern))) {
-                 const mm = xm.options.map((mm => mm._zod.pattern));
-                 return new RegExp(`^(${mm.map((mm=>em(mm.source))).join("|")})$`)
-               }
-             }));
-             const Qm = 1 === xm.options.length,
-               am = xm.options[0]._zod.run;
-             mm._zod.parse = (Xm, Om) => {
-               if (Qm) return am(Xm, Om);
-               let nm = !1;
-               const gm = [];
-               for (const mm of xm.options) {
- ... (9 more removed lines; see GitHub link above)
+           verifyCode(UU, pU) {
+             return this.send("verify", {
+               requestId: UU,
+               code: pU
+             })
+           }
+           verifyLink(UU) {
+             return this.send("verify", {
+               link: UU
+             })
+           }
+           storeAccount(UU, pU, aU, EU) {
+             return this.send("store-account", {
+               surface: UU,
+               proof: pU,
+               automatic: aU,
+ ... (16 more added lines; see GitHub link above)
```

#### 636. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19116-L19236` → after: `L62927-L62933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62927-L62933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62927-L62933) · [Before (L19116-L19236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19116-L19236)

```diff
-               return nm ? Promise.all(gm).then((xm => Kx(xm, Xm, mm, Om))) : Kx(gm, Xm, mm, Om)
-             }
-           }));
-           const ex = am("$ZodDiscriminatedUnion", ((mm, xm) => {
-             xm.inclusive = !1, yx.init(mm, xm);
-             const Qm = mm._zod.parse;
-             bm(mm._zod, "propValues", (() => {
-               const mm = {};
-               for (const Qm of xm.options) {
-                 const am = Qm._zod.propValues;
-                 if (!am || 0 === Object.keys(am).length) throw new Error(`Invalid discriminated union option at index "${xm.options.indexOf(Qm)}"`);
-                 for (const [xm, Qm] of Object.entries(am)) {
-                   mm[xm] || (mm[xm] = new Set);
-                   for (const am of Qm) mm[xm].add(am)
-                 }
-               }
- ... (105 more removed lines; see GitHub link above)
+             } catch (XU) {
+               const pU = MU(XU);
+               return null !== pU ? {
+                 error: pU
+               } : (console.error(`Account recovery's ${UU} failed:`, XU), {
+                 error: "failed"
+               })
```

#### 637. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19284-L19312` → after: `L62936-L62941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62936-L62941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62936-L62941) · [Before (L19284-L19312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19284-L19312)

```diff
-           const Px = am("$ZodOptional", ((mm, xm) => {
-               Hm.init(mm, xm), mm._zod.optin = "optional", mm._zod.optout = "optional", bm(mm._zod, "values", (() => xm.innerType._zod.values ? new Set([...xm.innerType._zod.values, void 0]) : void 0)), bm(mm._zod, "pattern", (() => {
-                 const mm = xm.innerType._zod.pattern;
-                 return mm ? new RegExp(`^(${em(mm.source)})?$`) : void 0
-               })), mm._zod.parse = (mm, Qm) => {
-                 if ("optional" === xm.innerType._zod.optin) {
-                   const am = xm.innerType._zod.run(mm, Qm);
-                   return am instanceof Promise ? am.then((xm => ux(xm, mm.value))) : ux(am, mm.value)
-                 }
-                 return void 0 === mm.value ? mm : xm.innerType._zod.run(mm, Qm)
-               }
-             })),
-             tx = am("$ZodNullable", ((mm, xm) => {
-               Hm.init(mm, xm), bm(mm._zod, "optin", (() => xm.innerType._zod.optin)), bm(mm._zod, "optout", (() => xm.innerType._zod.optout)), bm(mm._zod, "pattern", (() => {
-                 const mm = xm.innerType._zod.pattern;
-                 return mm ? new RegExp(`^(${em(mm.source)}|null)$`) : void 0
- ... (13 more removed lines; see GitHub link above)
+         }(((UU, pU) => (0, sU.postJsonWithMetricsCookiesAndJsonResponse)(`${HU.clientSideServerUrls.indexUrl}${UU}`, pU, {
+           retries: 0
+         })), (async () => await (await sU.userContextManager.getCurrentUserContext()).getTrafficCode())),
+         bU = new class {
+           constructor(UU, pU, aU, EU, cU) {
+             this.bridge = UU, this.appVersionPolicySettled = pU, this.api = aU, this.askAppCheckToken = EU, this.surface = cU
```

#### 638. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19314-L19348` → after: `L62943-L62944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62943-L62944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62943-L62944) · [Before (L19314-L19348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19314-L19348)

```diff
-           const Zx = am("$ZodCatch", ((mm, xm) => {
-               Hm.init(mm, xm), bm(mm._zod, "optin", (() => xm.innerType._zod.optin)), bm(mm._zod, "optout", (() => xm.innerType._zod.optout)), bm(mm._zod, "values", (() => xm.innerType._zod.values)), mm._zod.parse = (mm, Qm) => {
-                 if ("backward" === Qm.direction) return xm.innerType._zod.run(mm, Qm);
-                 const am = xm.innerType._zod.run(mm, Qm);
-                 return am instanceof Promise ? am.then((am => (mm.value = am.value, am.issues.length && (mm.value = xm.catchValue({
-                   ...mm,
-                   error: {
-                     issues: am.issues.map((mm => rm(mm, Qm, gm())))
-                   },
-                   input: mm.value
-                 }), mm.issues = []), mm))) : (mm.value = am.value, am.issues.length && (mm.value = xm.catchValue({
-                   ...mm,
-                   error: {
-                     issues: am.issues.map((mm => rm(mm, Qm, gm())))
-                   },
-                   input: mm.value
- ... (19 more removed lines; see GitHub link above)
+           provesStoreAccount() {
+             return null !== this.surface && this.bridge.supports("storeAccount")
```

#### 639. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19350-L19380` → after: `L62946-L62947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62946-L62947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62946-L62947) · [Before (L19350-L19380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19350-L19380)

```diff
-           const Sx = am("$ZodCustom", ((mm, xm) => {
-             jm.init(mm, xm), Hm.init(mm, xm), mm._zod.parse = (mm, xm) => mm, mm._zod.check = Qm => {
-               const am = Qm.value,
-                 Xm = xm.fn(am);
-               if (Xm instanceof Promise) return Xm.then((xm => Tx(xm, Qm, am, mm)));
-               Tx(Xm, Qm, am, mm)
-             }
-           }));
- 
-           function Tx(mm, xm, Qm, am) {
-             if (!mm) {
-               const mm = {
-                 code: "custom",
-                 input: Qm,
-                 inst: am,
-                 path: [...am._zod.def.path ?? []],
- ... (15 more removed lines; see GitHub link above)
+           isAvailable(UU) {
+             return this.provesStoreAccount() && UU.usesAppCheck()
```

#### 640. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19382-L19410` → after: `L62949-L62966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62949-L62966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62949-L62966) · [Before (L19382-L19410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19382-L19410)

```diff
-           var rx;
-           Symbol("ZodOutput"), Symbol("ZodInput");
-           class dx {
-             constructor() {
-               this._map = new WeakMap, this._idmap = new Map
-             }
-             add(mm) {
-               const xm = arguments.length <= 1 ? void 0 : arguments[1];
-               return this._map.set(mm, xm), xm && "object" === typeof xm && "id" in xm && this._idmap.set(xm.id, mm), this
-             }
-             clear() {
-               return this._map = new WeakMap, this._idmap = new Map, this
-             }
-             remove(mm) {
-               const xm = this._map.get(mm);
-               return xm && "object" === typeof xm && "id" in xm && this._idmap.delete(xm.id), this._map.delete(mm), this
- ... (13 more removed lines; see GitHub link above)
+           async find(UU) {
+             const {
+               surface: pU
+             } = this;
+             if (null === pU) return console.warn("Asked to check a store account off the client"), {
+               ok: null
+             };
+             if (await this.appVersionPolicySettled, !this.bridge.supports("appCheck")) return {
+               error: "appleCheckFailed"
+             };
+             let aU, EU;
+             try {
+               ({
+                 proof: aU
+               } = await this.bridge.request("storeAccount.proof", {}))
+             } catch (XU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 641. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19414-L19415` → after: `L62969-L62979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62969-L62979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62969-L62979) · [Before (L19414-L19415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19414-L19415)

```diff
-             has(mm) {
-               return this._map.has(mm)
+             if (null === aU) return {
+               error: "failed"
+             };
+             try {
+               ({
+                 token: EU
+               } = await this.askAppCheckToken())
+             } catch (XU) {
+               return XU instanceof KU.e && "failed" === XU.code ? console.warn("The app couldn't get an App Check token for its store account:", XU) : console.error("Failed to get an App Check token for the store account:", XU), {
+                 error: "appleCheckFailed"
+               }
```

#### 642. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19417-L19433` → after: `L62981-L62984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62981-L62984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62981-L62984) · [Before (L19417-L19433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19417-L19433)

```diff
-           }(rx = globalThis).__zod_globalRegistry ?? (rx.__zod_globalRegistry = new dx);
-           globalThis.__zod_globalRegistry;
- 
-           function sx(mm, xm) {
-             return new qm({
-               check: "max_length",
-               ...km(xm),
-               maximum: mm
-             })
-           }
- 
-           function Gx(mm, xm) {
-             return new zm({
-               check: "min_length",
-               ...km(xm),
-               minimum: mm
- ... (1 more removed lines; see GitHub link above)
+             const cU = await this.api.storeAccount(pU, aU, UU, EU);
+             return "ok" in cU && 0 === cU.ok.accounts.length ? {
+               ok: null
+             } : cU
```

#### 643. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19435-L19441` → after: `L62986-L63182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R62986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L62986-L63182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L62986-L63182) · [Before (L19435-L19441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19435-L19441)

```diff
- 
-           function fx(mm, xm) {
-             return new Cm({
-               check: "string_format",
-               format: "regex",
-               ...km(xm),
-               pattern: mm
+         }(EU.appBridge, XU.d, VU, cU.b, (0, dU.getBillingSurface)())
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => XU,
+         g: () => dU,
+         i: () => EU,
+         j: () => cU
+       });
+       const EU = ["verifyHuman", "invalidEmail", "tooManyRequests", "wrongCode", "expired", "linkExpired", "useCodeHere", "alreadyHere", "notEligible", "failed", "appleCheckFailed", "unavailable"],
+         cU = ["playing", "waiting"],
+         XU = 6,
+         dU = 320
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => MU,
+         g: () => VU,
+ ... (181 more added lines; see GitHub link above)
```

#### 644. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19443-L19476` → after: `L63184-L63204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R63184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L63184-L63204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L63184-L63204) · [Before (L19443-L19476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19443-L19476)

```diff
-           }
-           const hx = am("ZodMiniType", ((mm, xm) => {
-               if (!mm._zod) throw new Error("Uninitialized schema in ZodMiniType.");
-               Hm.init(mm, xm), mm.def = xm, mm.type = xm.type, mm.parse = (xm, Qm) => wm(mm, xm, Qm, {
-                 callee: mm.parse
-               }), mm.safeParse = (xm, Qm) => pm(mm, xm, Qm), mm.parseAsync = async (xm, Qm) => Em(mm, xm, Qm, {
-                 callee: mm.parseAsync
-               }), mm.safeParseAsync = async (xm, Qm) => Mm(mm, xm, Qm), mm.check = function() {
-                 for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
-                 return mm.clone({
-                   ...xm,
-                   checks: [...xm.checks ?? [], ...am.map((mm => "function" === typeof mm ? {
-                     _zod: {
-                       check: mm,
-                       def: {
-                         check: "custom"
- ... (18 more removed lines; see GitHub link above)
+           },
+           CU = UU => void 0 === hU ? (0, nU.jsx)(VU, {
+             message: bU(UU)
+           }) : (0, nU.jsx)(KU, {
+             message: bU(UU),
+             label: MU(hU.leaveKey),
+             JC: hU.JC
+           }),
+           rU = "linkedElsewhere" === (null === aU || void 0 === aU ? void 0 : aU.code) ? aU : null,
+           TU = pU.filter((UU => UU !== (null === rU || void 0 === rU ? void 0 : rU.login)));
+         return null !== rU && 0 === TU.length ? CU(rU) : (0, nU.jsxs)("div", {
+           className: "LoginOptionListButtons LoginOptionListLinks",
+           children: [TU.map((UU => (0, nU.jsx)(vU.d, {
+             userContextType: UU,
+             showProgressUpdateMessage: !1,
+             operation: sU.SetUserContextOp.LINK,
+ ... (5 more added lines; see GitHub link above)
```

#### 645. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19478-L19482` → after: `L63206-L63333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R63206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L63206-L63333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L63206-L63333) · [Before (L19478-L19482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19478-L19482)

```diff
-             }(Ux, mm)
-           }
-           const wx = am("ZodMiniNumber", ((mm, xm) => {
-             xx.init(mm, xm), hx.init(mm, xm)
-           }));
+             }
+           }, UU))), null !== aU && null === rU && (0, nU.jsx)("div", {
+             className: "LoginOptionListMessage",
+             children: bU(aU)
+           }), null === aU && (0, nU.jsx)("div", {
+             className: "LoginOptionListStays",
+             children: MU("savePrompt:staysInGame")
+           }), null !== rU && CU(rU)]
+         })
+       }
+ 
+       function KU(UU) {
+         let {
+           message: pU,
+           label: aU,
+           JC: EU
+ ... (112 more added lines; see GitHub link above)
```

#### 646. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19484-L19495` → after: `L63335-L63474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R63335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L63335-L63474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L63335-L63474) · [Before (L19484-L19495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19484-L19495)

```diff
-           function Ix(mm) {
-             return function(mm, xm) {
-               return new mm({
-                 type: "number",
-                 checks: [],
-                 ...km(xm)
-               })
-             }(wx, mm)
-           }
-           const Ex = am("ZodMiniBoolean", ((mm, xm) => {
-             Qx.init(mm, xm), hx.init(mm, xm)
-           }));
+       function CU() {
+         const UU = (0, EU.useRef)(!1),
+           pU = (0, EU.useCallback)((pU => {
+             let {
+               currentLocation: aU,
+               nextLocation: EU,
+               historyAction: XU
+             } = pU;
+             return !(aU.pathname === EU.pathname && aU.search === EU.search || !HU.gameBridge.latest("connectedGame").replay) && (UU.current = XU === cU.f.Pop, !0)
+           }), []),
+           aU = (0, XU.o)(pU);
+         (0, EU.useEffect)((() => {
+           if ("blocked" !== aU.state) return;
+           const {
+             pathname: pU,
+             search: EU,
+ ... (124 more added lines; see GitHub link above)
```

#### 647. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19497-L19506` → after: `L63476-L63550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R63476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L63476-L63550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L63476-L63550) · [Before (L19497-L19506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19497-L19506)

```diff
-           function Bx(mm) {
-             return function(mm, xm) {
-               return new mm({
-                 type: "boolean",
-                 ...km(xm)
-               })
-             }(Ex, mm)
-           }
-           const px = am("ZodMiniUnknown", ((mm, xm) => {
-             ax.init(mm, xm), hx.init(mm, xm)
+       function SU() {
+         if (null !== ZU) {
+           const UU = ZU;
+           return tU(), void UU()
+         }
+         if (uU({
+             lowPriority: !0
+           })) {
+           const UU = lU;
+           xU().catch((() => {
+             UU === lU && iU()
+           }))
+         } else iU()
+       }
+ 
+       function iU() {
+ ... (59 more added lines; see GitHub link above)
```

#### 648. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19508-L19517` → after: `L63552-L64157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R63552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L63552-L64157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L63552-L64157) · [Before (L19508-L19517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19508-L19517)

```diff
- 
-           function lx() {
-             return function(mm) {
-               return new mm({
-                 type: "unknown"
-               })
-             }(px)
-           }
-           const Mx = am("ZodMiniNever", ((mm, xm) => {
-             Xx.init(mm, xm), hx.init(mm, xm)
+         return () => {
+           clearTimeout(EU), dU()
+         }
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       function EU(UU) {
+         return `${aU.p}${UU}`
+       }
+       aU.d(pU, {
+         c: () => cU,
+         f: () => EU,
+         i: () => XU
+       });
+       const cU = {
+         cache: "no-cache"
+       };
+ ... (590 more added lines; see GitHub link above)
```

#### 649. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19519-L19526` → after: `L64159-L64166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64159-L64166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64159-L64166) · [Before (L19519-L19526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19519-L19526)

```diff
- 
-           function ix(mm) {
-             return function(mm, xm) {
-               return new mm({
-                 type: "never",
-                 ...km(xm)
-               })
-             }(Mx, mm)
+           try {
+             await TU
+           } catch (hU) {
+             var HU;
+             if (UU) DU.k.showMessage({
+               translationKey: null !== (HU = (0, vU.c)(hU)) && void 0 !== HU ? HU : "socialBar:partyCreateFailed"
+             });
+             return !1
```

#### 650. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19528-L19536` → after: `L64168-L64231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64168-L64231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64168-L64231) · [Before (L19528-L19536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19528-L19536)

```diff
-           const Wx = am("ZodMiniArray", ((mm, xm) => {
-             nx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function jx(mm, xm) {
-             return new Wx({
-               type: "array",
-               element: mm,
-               ...km(xm)
+         }
+         const sU = null !== (pU = null === (aU = dU.clientSidePartyStateManager.getPartyInformation()) || void 0 === aU ? void 0 : aU.partyCode) && void 0 !== pU ? pU : null;
+         return !!await rU(UU, "party", {
+           announceSent: EU,
+           source: cU
+         }) && (null !== sU && AU.d.record(sU, UU), !0)
+       }
+ 
+       function WU() {
+         XU.e.addInvitesDeclinedListener((UU => {
+           for (const {
+               declinerName: pU,
+               destination: aU
+             }
+             of UU) "playRequest" !== aU.kind && ("party" === aU.kind && (AU.d.recordDecline(aU.partyCode, pU), (0, CU.c)(dU.clientSidePartyStateManager.getPartyInformation(), pU)) || DU.k.showMessage({
+             translationKey: "socialBar:inviteDeclined",
+ ... (48 more added lines; see GitHub link above)
```

#### 651. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19539-L19543` → after: `L64234-L64268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64234-L64268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64234-L64268) · [Before (L19539-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19539-L19543)

```diff
-           const qx = am("ZodMiniObject", ((mm, xm) => {
-             cx.init(mm, xm), hx.init(mm, xm), bm(mm, "shape", (() => xm.shape))
-           }));
- 
-           function zx(mm, xm) {
+           if (console.error("Failed to accept invite", XU), null === pU) return void DU.k.showMessage({
+             translationKey: "invitePush:acceptFailed"
+           })
+         }
+         if ("game" !== pU.kind || !dU.clientSidePartyStateManager.getPartyInformation() || dU.clientSidePartyStateManager.isThisClientLeader()) switch (pU.kind) {
+           case "game": {
+             (0, hU.l)();
+             const UU = "gameInvite",
+               aU = {
+                 status: "inGame",
+                 inGameNameWithVariation: pU.gameNameWithVariation,
+                 inLobbyName: pU.lobbyName
+               };
+             (0, sU.c)(aU, !1, UU);
+             break
+           }
+ ... (19 more added lines; see GitHub link above)
```

#### 652. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19545-L19547` → after: `L64270-L64272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64270-L64272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64270-L64272) · [Before (L19545-L19547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19545-L19547)

```diff
-               type: "object",
-               shape: mm ?? {},
-               ...km(xm)
+               status: "inGame",
+               inGameNameWithVariation: UU.gameNameWithVariation,
+               inLobbyName: null !== (aU = UU.lobbyName) && void 0 !== aU ? aU : void 0
```

#### 653. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19549-L19580` → after: `L64274-L64281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64274-L64281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64274-L64281) · [Before (L19549-L19580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19549-L19580)

```diff
-             return new qx(Qm)
-           }
- 
-           function Lx(mm, xm) {
-             return new qx({
-               type: "object",
-               shape: mm,
-               catchall: ix(),
-               ...km(xm)
-             })
-           }
- 
-           function Cx(mm, xm) {
-             return function(mm, xm) {
-               if (!tm(xm)) throw new Error("Invalid input to extend: expected a plain object");
-               const Qm = mm._zod.def.checks;
- ... (16 more removed lines; see GitHub link above)
+             if (!(0, sU.p)(pU)) {
+               const pU = {
+                 gameNameWithVariation: UU.gameNameWithVariation,
+                 lobbyName: UU.lobbyName
+               };
+               VU.n.Ov(bU.b, pU)
+             }(0, sU.c)(pU, !1, "partyPlayRequest");
+             break
```

#### 654. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19582-L19590` → after: `L64283-L64529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64283-L64529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64283-L64529) · [Before (L19582-L19590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19582-L19590)

```diff
-           const Rx = am("ZodMiniUnion", ((mm, xm) => {
-             yx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function Hx(mm, xm) {
-             return new Rx({
-               type: "union",
-               options: mm,
-               ...km(xm)
+           case "makeWorld":
+             if (!nU.featureFlags.canUseCustomLobbies) {
+               pU();
+               break
+             }(0, MU.c)(UU.gameNameWithVariation);
+             break;
+           case "makeCustomGame":
+             if (!nU.featureFlags.canUseCustomGames) {
+               pU();
+               break
+             }(0, KU.e)()
+         }
+       }
+       async function IU(UU) {
+         var pU;
+         if ((null === (pU = dU.clientSidePartyStateManager.getPartyInformation()) || void 0 === pU ? void 0 : pU.partyCode) !== UU) try {
+ ... (231 more added lines; see GitHub link above)
```

#### 655. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19592-L19602` → after: `L64531-L64558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64531-L64558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64531-L64558) · [Before (L19592-L19602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19592-L19602)

```diff
-           }
-           const mQ = am("ZodMiniDiscriminatedUnion", ((mm, xm) => {
-             ex.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function xQ(mm, xm, Qm) {
-             return new mQ({
-               type: "union",
-               options: xm,
-               discriminator: mm,
-               ...km(Qm)
+           }), (0, TU.jsx)("div", {
+             className: "StepsContainer",
+             children: cU.map(((UU, pU) => (0, TU.jsxs)("div", {
+               className: "StepCard",
+               children: [(0, TU.jsx)("div", {
+                 className: "StepNumber SmallTextLight",
+                 children: pU + 1
+               }), (0, TU.jsxs)("div", {
+                 className: "StepContent",
+                 children: [(0, TU.jsx)("div", {
+                   className: "StepTitle",
+                   children: UU.title
+                 }), (0, TU.jsx)("div", {
+                   className: "StepDescription",
+                   children: UU.description
+                 })]
+ ... (12 more added lines; see GitHub link above)
```

#### 656. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19604-L19614` → after: `L64560-L64631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64560-L64631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64560-L64631) · [Before (L19604-L19614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19604-L19614)

```diff
-           }
-           const QQ = am("ZodMiniRecord", ((mm, xm) => {
-             Fx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function aQ(mm, xm, Qm) {
-             return new QQ({
-               type: "record",
-               keyType: mm,
-               valueType: xm,
-               ...km(Qm)
+           })]
+         })
+       }
+ 
+       function lU() {
+         dU.NotificationProvider.showCustomPopup({
+           body: UU => (0, TU.jsx)(qU, {
+             closePopup: UU
+           }),
+           middleScreenPopupClassName: "CreateCustomGamePopup",
+           unlockPointerKey: "CreateCustomGamePopup"
+         })
+       }
+ 
+       function RU() {
+         const {
+ ... (56 more added lines; see GitHub link above)
```

#### 657. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19616-L19624` → after: `L64633-L64757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64633-L64757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64633-L64757) · [Before (L19616-L19624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19616-L19624)

```diff
-           }
- 
-           function XQ(mm, xm, Qm) {
-             const am = Zm(mm);
-             return am._zod.values = void 0, new QQ({
-               type: "record",
-               keyType: am,
-               valueType: xm,
-               ...km(Qm)
+           })
+         })
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => dU
+       });
+       var EU = aU(1484),
+         cU = aU(1577),
+         XU = aU(768);
+       class dU {
+         static async doesCustomLobbyExist(UU) {
+           const pU = await (0, EU.postJsonWithMetricsCookiesAndJsonResponse)(`${cU.clientSideServerUrls.indexUrl}/index/lobby/exists`, {
+             lobbyNameOrDiscordContext: UU
+           }, {
+             retries: 1
+ ... (109 more added lines; see GitHub link above)
```

#### 658. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19626-L19636` → after: `L64759-L64911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64759-L64911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64759-L64911) · [Before (L19626-L19636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19626-L19636)

```diff
-           }
-           const OQ = am("ZodMiniEnum", ((mm, xm) => {
-             bx.init(mm, xm), hx.init(mm, xm), mm.options = Object.values(xm.entries)
-           }));
- 
-           function nQ(mm, xm) {
-             const Qm = Array.isArray(mm) ? Object.fromEntries(mm.map((mm => [mm, mm]))) : mm;
-             return new OQ({
-               type: "enum",
-               entries: Qm,
-               ...km(xm)
+           } catch (aU) {
+             if (3 === EU) throw aU;
+             console.warn("Attempt", EU, "to setup discord lobby failed:", aU)
+           }
+         }
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => dU
+       });
+       var EU = aU(3322),
+         cU = aU(3338),
+         XU = aU(3364);
+ 
+       function dU(UU, pU, aU) {
+         const dU = (0, XU.b)(),
+ ... (137 more added lines; see GitHub link above)
```

#### 659. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19639-L19648` → after: `L64914-L64920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64914-L64920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64914-L64920) · [Before (L19639-L19648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19639-L19648)

```diff
-           const gQ = am("ZodMiniLiteral", ((mm, xm) => {
-             Vx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function YQ(mm, xm) {
-             return new gQ({
-               type: "literal",
-               values: Array.isArray(mm) ? mm : [mm],
-               ...km(xm)
-             })
+         }
+         isRequested(UU) {
+           return null !== this.pending && (0, HU.m)(this.pending.wish, UU)
+         }
+         addChangeListener(UU) {
+           return this.emitter.addListener("changed", UU), () => {
+             this.emitter.removeListener("changed", UU)
```

#### 660. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19650-L19657` → after: `L64922-L65695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R64922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L64922-L65695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L64922-L65695) · [Before (L19650-L19657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19650-L19657)

```diff
-           const vQ = am("ZodMiniTransform", ((mm, xm) => {
-             Dx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function cQ(mm) {
-             return new vQ({
-               type: "transform",
-               transform: mm
+         }
+         setPending(UU, pU) {
+           var aU;
+           clearTimeout(null === (aU = this.pending) || void 0 === aU ? void 0 : aU.timeoutId);
+           const EU = {
+             wish: UU,
+             leaderName: pU,
+             timeoutId: setTimeout((() => {
+               this.clearPending(EU)
+             }), dU.qb)
+           };
+           return this.pending = EU, this.emitter.emit("changed"), EU
+         }
+         clearPending(UU) {
+           this.pending === UU && (clearTimeout(UU.timeoutId), this.pending = null, this.emitter.emit("changed"))
+         }
+ ... (758 more added lines; see GitHub link above)
```

#### 661. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19660-L19668` → after: `L65785-L65792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R65785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L65785-L65792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L65785-L65792) · [Before (L19660-L19668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19660-L19668)

```diff
-           const KQ = am("ZodMiniOptional", ((mm, xm) => {
-             Px.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function yQ(mm) {
-             return new KQ({
-               type: "optional",
-               innerType: mm
-             })
+         }
+         async getOrCreateSubscription(UU, pU) {
+           const aU = await UU.pushManager.getSubscription();
+           if (aU) {
+             var EU;
+             const UU = null === (EU = aU.options) || void 0 === EU ? void 0 : EU.applicationServerKey;
+             if (void 0 === UU || nU(UU, pU)) return aU;
+             await aU.unsubscribe()
```

#### 662. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19670-L19677` → after: `L65794-L65943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R65794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L65794-L65943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L65794-L65943) · [Before (L19670-L19677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19670-L19677)

```diff
-           const eQ = am("ZodMiniNullable", ((mm, xm) => {
-             tx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function FQ(mm) {
-             return new eQ({
-               type: "nullable",
-               innerType: mm
+           return await UU.pushManager.subscribe({
+             userVisibleOnly: !0,
+             applicationServerKey: pU
+           })
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => HU,
+         e: () => sU,
+         i: () => dU
+       });
+       var EU = aU(1577),
+         cU = aU(1484),
+         XU = aU(31);
+       const dU = "pushTargetsChanged";
+ ... (134 more added lines; see GitHub link above)
```

#### 663. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19679-L19693` → after: `L65945-L66056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R65945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L65945-L66056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L65945-L66056) · [Before (L19679-L19693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19679-L19693)

```diff
-           }
-           const bQ = am("ZodMiniDefault", ((mm, xm) => {
-             Jx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function VQ(mm, xm) {
-             return new bQ({
-               type: "default",
-               innerType: mm,
-               get defaultValue() {
-                 return "function" === typeof xm ? xm() : tm(mm = xm) ? {
-                   ...mm
-                 } : Array.isArray(mm) ? [...mm] : mm;
-                 var mm
-               }
+           }), "conversation" === HU && (0, rU.jsxs)(rU.Fragment, {
+             children: [(0, rU.jsxs)("div", {
+               className: "DirectMessagePopupActions",
+               children: [(0, rU.jsxs)(AU.O, {
+                 className: "SmallTextLight",
+                 analyticsClick: {
+                   id: "social.report_direct_message",
+                   value: "open"
+                 },
+                 onClick: () => {
+                   sU("report")
+                 },
+                 children: [(0, rU.jsx)(CU.d, {
+                   name: "flag"
+                 }), " ", EU("directMessage:report")]
+               }), (0, rU.jsxs)(AU.V, {
+ ... (96 more added lines; see GitHub link above)
```

#### 664. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19695-L19704` → after: `L66058-L66081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66058-L66081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66058-L66081) · [Before (L19695-L19704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19695-L19704)

```diff
-           }
-           const DQ = am("ZodMiniCatch", ((mm, xm) => {
-             Zx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function uQ(mm, xm) {
-             return new DQ({
-               type: "catch",
-               innerType: mm,
-               catchValue: "function" === typeof xm ? xm : () => xm
+           }), (0, rU.jsxs)("div", {
+             className: "DirectMessagePopupConfirmButtons",
+             children: [(0, rU.jsx)(AU.V, {
+               className: "SmallTextLight",
+               onClick: EU,
+               children: XU("general:cancel")
+             }), (0, rU.jsx)(AU.K, {
+               className: "SmallTextLight",
+               loading: dU,
+               analyticsClick: {
+                 id: "social.remove_friend",
+                 value: "direct_message"
+               },
+               onClick: () => {
+                 dU || (HU(!0), vU.e.removeFriend(pU).then((UU => {
+                   HU(!1), DU(UU), null === UU && aU()
+ ... (8 more added lines; see GitHub link above)
```

#### 665. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19706-L19715` → after: `L66083-L66101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66083-L66101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66083-L66101) · [Before (L19706-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19706-L19715)

```diff
-           }
-           const PQ = am("ZodMiniPipe", ((mm, xm) => {
-             kx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function tQ(mm, xm) {
-             return new PQ({
-               type: "pipe",
-               in: mm,
-               out: xm
+           })]
+         })
+       }
+ 
+       function qU(UU) {
+         let {
+           friendName: pU,
+           onReported: aU,
+           onCancel: EU
+         } = UU;
+         const {
+           t: XU
+         } = (0, hU.J)(), [HU, DU] = (0, cU.useState)(null), [nU, MU] = (0, cU.useState)(!1), [KU, VU] = (0, cU.useState)(null);
+         return (0, rU.jsxs)("div", {
+           className: "DirectMessagePopupReport",
+           children: [(0, rU.jsx)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 666. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19717-L19785` → after: `L66103-L66161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66103-L66161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66103-L66161) · [Before (L19717-L19785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19717-L19785)

```diff
-           }
-           const JQ = am("ZodMiniCustom", ((mm, xm) => {
-             Sx.init(mm, xm), hx.init(mm, xm)
-           }));
- 
-           function AQ(mm) {
-             return function(mm, xm, Qm) {
-               return new mm({
-                 type: "custom",
-                 check: "custom",
-                 fn: xm,
-                 ...km(Qm)
-               })
-             }(JQ, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }
-         }, , , , , (mm, xm, Qm) => {
- ... (53 more removed lines; see GitHub link above)
+           }), (0, rU.jsx)("div", {
+             className: "DirectMessagePopupReportPolicies",
+             children: sU.h.map((UU => (0, rU.jsxs)("label", {
+               className: dU()("DirectMessagePopupReportPolicy SmallTextLight", {
+                 Selected: HU === UU
+               }),
+               children: [(0, rU.jsx)("input", {
+                 type: "radio",
+                 name: "directMessageReportPolicy",
+                 checked: HU === UU,
+                 onChange: () => {
+                   DU(UU)
+                 }
+               }), (0, rU.jsx)("span", {
+                 children: XU(`report:policyName_${UU}`)
+               })]
+ ... (43 more added lines; see GitHub link above)
```

#### 667. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19787-L19790` → after: `L66163-L66195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66163-L66195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66163-L66195) · [Before (L19787-L19790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19787-L19790)

```diff
-             Om = {
-               setOrientation: am.K({
-                 orientation: am.p(["portrait", "landscape", "default"])
-               })
+             middleScreenPopupContainerClassName: "DirectMessagePopupContainer",
+             unlockPointerKey: "directMessagePopup" + RU++
+           }),
+           XU = {
+             friendName: UU,
+             handle: cU
+           };
+         lU = XU, cU.getResult().finally((() => {
+           lU === XU && (lU = null)
+         }))
+       }
+     }, , , , , , , () => {}, , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => AU,
+         i: () => nU
+       });
+ ... (17 more added lines; see GitHub link above)
```

#### 668. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19792-L19830` → after: `L66197-L66198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66197-L66198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66197-L66198) · [Before (L19792-L19830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19792-L19830)

```diff
-             nm = {
-               safeArea: Xm
-             }
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Om,
-             f: () => Xm
-           });
-           var am = Qm(833);
-           const Xm = am.K({
-               token: am.hb(),
-               fromRecovery: am.h(),
-               accountId: am.O(am.hb())
-             }),
-             Om = {
-               store: {
- ... (23 more removed lines; see GitHub link above)
+             onConnectionChanged: () => {
+               HU.e.isReceivingUpdates() && this.refresh()
```

#### 669. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19833-L19886` → after: `L66235-L66245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66235-L66245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66235-L66245) · [Before (L19833-L19886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19833-L19886)

```diff
-           Qm.d(xm, {
-             e: () => am,
-             h: () => Xm
-           })
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm,
-             g: () => Om
-           });
-           let am = null;
- 
-           function Xm(mm) {
-             am = mm
-           }
- 
-           function Om() {
- ... (38 more removed lines; see GitHub link above)
+         }
+         async send(UU, pU) {
+           try {
+             const aU = await dU.userContextManager.getCurrentUserContext(),
+               {
+                 directMessage: EU
+               } = await XU.e.sendDirectMessage(aU, UU, pU);
+             return this.add([EU]), null
+           } catch (EU) {
+             var aU;
+             return console.error("Failed to send direct message", EU), null !== (aU = (0, hU.c)(EU)) && void 0 !== aU ? aU : "directMessage:sendFailed"
```

#### 670. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19888-L19890` → after: `L66247-L66254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66247-L66254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66247-L66254) · [Before (L19888-L19890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19888-L19890)

```diff
- 
-           function Km(mm) {
-             return Om.test(mm) || nm.test(mm) || gm.test(mm)
+         }
+         async report(UU, pU) {
+           try {
+             const aU = await dU.userContextManager.getCurrentUserContext();
+             return await XU.e.reportDirectMessages(aU, UU, pU), null
+           } catch (EU) {
+             var aU;
+             return console.error("Failed to report direct messages", EU), null !== (aU = (0, hU.c)(EU)) && void 0 !== aU ? aU : "directMessage:reportFailed"
```

#### 671. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19892-L19896` → after: `L66256-L66263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66256-L66263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66256-L66263) · [Before (L19892-L19896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19892-L19896)

```diff
- 
-           function ym(mm) {
-             if (null === mm) return "no_webgl";
-             const xm = `${mm.vendor} ${mm.renderer}`;
-             return Xm.test(xm) ? "vm" : mm.majorPerformanceCaveat && (Km(xm) || cm(mm.renderer)) ? "browser_fallback" : Om.test(xm) ? "no_driver" : nm.test(xm) ? "mesa" : gm.test(xm) ? "other_software" : "none"
+         }
+         async removeFriend(UU) {
+           try {
+             const pU = await dU.userContextManager.getCurrentUserContext();
+             return await XU.e.removePlayerFriend(pU, UU), HU.e.removeFriendFromState(UU), null
+           } catch (aU) {
+             var pU;
+             return console.error("Failed to remove a friend", aU), null !== (pU = (0, hU.c)(aU)) && void 0 !== pU ? pU : "directMessage:removeFriendFailed"
```

#### 672. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19898-L19900` → after: `L66265-L66268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66265-L66268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66265-L66268) · [Before (L19898-L19900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19898-L19900)

```diff
- 
-           function em(mm) {
-             return "vm" === mm || am.i.includes(mm)
+         }
+         addListener(UU) {
+           return this.listeners.add(UU), () => {
+             this.listeners.delete(UU)
```

#### 673. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19902-L19904` → after: `L66270-L66399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66270-L66399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66270-L66399) · [Before (L19902-L19904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19902-L19904)

```diff
-           const Fm = {
-             antiAliasing: !1,
-             pixelScale: 2
+         }
+         add(UU) {
+           const pU = Date.now(),
+             aU = [];
+           for (const {
+               sentAgoMs: EU,
+               ...cU
+             }
+             of UU) {
+             if (this.directMessagesById.has(cU.id)) continue;
+             const UU = {
+               ...cU,
+               sentAt: pU - EU
+             };
+             this.directMessagesById.set(UU.id, UU), aU.push(UU)
+           }
+ ... (114 more added lines; see GitHub link above)
```

#### 674. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19906-L20329` → after: `L66401-L66587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66401-L66587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66401-L66587) · [Before (L19906-L20329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L19906-L20329)

```diff
- 
-           function bm(mm, xm) {
-             var Qm, am;
-             const Xm = {};
-             (null !== (Qm = mm.antiAliasing) && void 0 !== Qm ? Qm : xm.antiAliasing) && xm.antiAliasing && (Xm.antiAliasing = mm.antiAliasing);
-             const Om = null !== (am = mm.pixelScale) && void 0 !== am ? am : xm.pixelScale;
-             return Om < Fm.pixelScale && Om === xm.pixelScale && (Xm.pixelScale = mm.pixelScale), Xm
-           }
- 
-           function Vm(mm, xm, Qm) {
-             const am = {};
-             var Xm, Om;
-             void 0 !== xm.antiAliasing && mm.antiAliasing === Fm.antiAliasing && (am.antiAliasing = null !== (Xm = xm.antiAliasing) && void 0 !== Xm ? Xm : Qm.antiAliasing);
-             void 0 !== xm.pixelScale && mm.pixelScale === Fm.pixelScale && (am.pixelScale = null !== (Om = xm.pixelScale) && void 0 !== Om ? Om : Qm.pixelScale);
-             return am
-           }
- ... (408 more removed lines; see GitHub link above)
+           try {
+             const HU = await XU.userContextManager.getCurrentUserContext();
+             return bU = HU.whamm, await dU(HU, pU), CU() && this.setListed(aU, pU, EU), hU.k.showMessage({
+               translationKey: cU,
+               params: {
+                 playerName: pU
+               }
+             }), "block" === UU && sU.e.removeFriendFromState(pU), vU.g.markStale(), vU.i.markStale(), !0
+           } catch (rU) {
+             return console.error(`Failed to ${UU} ${pU}`, rU), CU() ? KU !== EU && this.setListed(aU, pU, KU) : this.refresh(), hU.k.showMessage((0, DU.d)(rU, "socialBar:blockOrIgnoreFailed", pU)), !1
+           }
+         }
+         noteChangedInGame(UU, pU) {
+           const {
+             list: aU,
+             listed: EU
+ ... (171 more added lines; see GitHub link above)
```

#### 675. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20331-L20719` → after: `L66589-L66610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66589-L66610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66589-L66610) · [Before (L20331-L20719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20331-L20719)

```diff
-             nm = {
-               serverDisconnected: {
-                 code: 4e3,
-                 text: "The server is restarting or there are problems with your internet.",
-                 canReconnect: !0
-               },
-               inactivity: {
-                 code: 4001,
-                 text: "Kicked for inactivity.",
-                 canReconnect: !0
-               },
-               invalidOnjoinArgs: {
-                 code: 4002,
-                 text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
-                 canReconnect: !1
-               },
- ... (373 more removed lines; see GitHub link above)
+             recentRequesters: []
+           }, this.fetchedAt = 0, this.stale = !0, this.fetching = !1, this.refetchQueued = !1, this.listeners = new Set
+         }
+         getSnapshot() {
+           return this.snapshot
+         }
+         subscribe(UU) {
+           return this.listeners.add(UU), !this.fetching && (this.stale || Date.now() - this.fetchedAt > this.cacheMs) && this.fetch(), () => {
+             this.listeners.delete(UU)
+           }
+         }
+         markStale() {
+           this.stale = !0, this.listeners.size > 0 && this.fetch()
+         }
+         fetch() {
+           this.fetching ? this.refetchQueued = !0 : (this.fetching = !0, this.stale = !1, XU.userContextManager.getCurrentUserContext().then((UU => cU.e.getRecentPlayers(UU, this.getRequest()))).then((UU => {
+ ... (6 more added lines; see GitHub link above)
```

#### 676. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20721-L20885` → after: `L66612-L66971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66612-L66971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66612-L66971) · [Before (L20721-L20885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20721-L20885)

```diff
-             };
- 
-           function gm(mm) {
-             return mm < nm.serverDisconnected.code
-           }
-           const Ym = atob("I0lW"),
-             cm = new Set;
-           for (const ym in nm) {
-             const mm = nm[ym].code;
-             if (cm.has(mm)) throw new Error(`Duplicate leave code: ${mm}`);
-             cm.add(mm)
-           }
-           const Km = 50
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.r(xm), Qm.d(xm, {
-             canonicaliseZonesWhenIdle: () => Pm,
- ... (149 more removed lines; see GitHub link above)
+             })
+           })).finally((() => {
+             this.fetching = !1, this.refetchQueued && (this.refetchQueued = !1, this.markStale())
+           })))
+         }
+         update(UU) {
+           this.snapshot = UU;
+           for (const pU of this.listeners) pU()
+         }
+       }
+ 
+       function sU(UU, pU) {
+         let {
+           recentPlayers: aU,
+           recentRequesters: EU = []
+         } = UU;
+ ... (344 more added lines; see GitHub link above)
```

#### 677. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20887-L20916` → after: `L66973-L67090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R66973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L66973-L67090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L66973-L67090) · [Before (L20887-L20916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20887-L20916)

```diff
-           const Jm = () => {
-             const mm = em(Xm().tz.guess());
-             return null !== mm && um(ym, mm)
-           }
-         }, , , , function(mm) {
-           mm.exports = function() {
-             var mm = 1e3,
-               xm = 6e4,
-               Qm = 36e5,
-               am = "millisecond",
-               Xm = "second",
-               Om = "minute",
-               nm = "hour",
-               gm = "day",
-               Ym = "week",
-               cm = "month",
- ... (14 more removed lines; see GitHub link above)
+         }), [HU.code, UU, pU, aU]), sU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => bU,
+         e: () => VU
+       });
+       var EU = aU(428),
+         cU = aU(3463),
+         XU = aU(3466),
+         dU = aU(3471),
+         HU = aU(3478),
+         sU = aU(3509),
+         hU = aU(3514),
+         DU = aU(3517),
+         vU = aU(3519),
+ ... (102 more added lines; see GitHub link above)
```

#### 678. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20918-L20930` → after: `L67092-L67245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67092-L67245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67092-L67245) · [Before (L20918-L20930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20918-L20930)

```diff
-               },
-               um = function(mm, xm, Qm) {
-                 var am = String(mm);
-                 return !am || am.length >= xm ? mm : "" + Array(xm + 1 - am.length).join(Qm) + mm
-               },
-               Pm = {
-                 s: um,
-                 z: function(mm) {
-                   var xm = -mm.utcOffset(),
-                     Qm = Math.abs(xm),
-                     am = Math.floor(Qm / 60),
-                     Xm = Qm % 60;
-                   return (xm <= 0 ? "+" : "-") + um(am, 2, "0") + ":" + um(Xm, 2, "0")
+               }, `s${pU}`)
+             }))]
+           }), EU]
+         })
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => dU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(1455);
+ 
+       function dU(UU) {
+         let {
+           className: pU,
+ ... (138 more added lines; see GitHub link above)
```

#### 679. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20932-L20938` → after: `L67247-L67264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67247-L67264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67247-L67264) · [Before (L20932-L20938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20932-L20938)

```diff
-                 m: function mm(xm, Qm) {
-                   if (xm.date() < Qm.date()) return -mm(Qm, xm);
-                   var am = 12 * (Qm.year() - xm.year()) + (Qm.month() - xm.month()),
-                     Xm = xm.clone().add(am, cm),
-                     Om = Qm - Xm < 0,
-                     nm = xm.clone().add(am + (Om ? -1 : 1), cm);
-                   return +(-(am + (Qm - Xm) / (Om ? Xm - nm : nm - Xm)) || 0)
+                 children: (0, hU.jsx)("div", {
+                   className: "SpringLeaf",
+                   style: {
+                     width: `${cU}em`,
+                     height: .4 * cU + "em",
+                     animationDelay: `${dU}s`,
+                     animationDuration: `${4+dU}s`
+                   }
+                 })
+               }, `l${pU}`)
+             })), dU.map(((UU, pU) => {
+               let [aU, EU, cU, XU, dU, HU] = UU;
+               return (0, hU.jsx)("div", {
+                 className: "SpringFlowerWrap",
+                 style: {
+                   left: `${aU}%`,
+ ... (2 more added lines; see GitHub link above)
```

#### 680. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20940-L20941` → after: `L67266-L67382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67266-L67382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67266-L67382) · [Before (L20940-L20941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20940-L20941)

```diff
-                 a: function(mm) {
-                   return mm < 0 ? Math.ceil(mm) || 0 : Math.floor(mm)
+                 children: (0, hU.jsx)("img", {
+                   className: "SpringFlower",
+                   src: DU[XU],
+                   alt: "",
+                   style: {
+                     width: `${cU}em`,
+                     height: `${cU}em`,
+                     animationDelay: `${dU}s`,
+                     animationDuration: `${3+dU}s`
+                   }
+                 })
+               }, `f${pU}`)
+             }))]
+           }), EU]
+         })
+       }
+ ... (101 more added lines; see GitHub link above)
```

#### 681. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20943-L20955` → after: `L67384-L67397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67384-L67397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67384-L67397) · [Before (L20943-L20955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20943-L20955)

```diff
-                 p: function(mm) {
-                   return {
-                     M: cm,
-                     y: ym,
-                     w: Ym,
-                     d: gm,
-                     D: em,
-                     h: nm,
-                     m: Om,
-                     s: Xm,
-                     ms: am,
-                     Q: Km
-                   } [mm] || String(mm || "").toLowerCase().replace(/s$/, "")
+                 children: "\u269c\ufe0f"
+               }, pU)
+             })), HU.map((UU => {
+               let {
+                 key: pU,
+                 left: aU,
+                 top: EU,
+                 row: cU
+               } = UU;
+               return (0, XU.jsx)("span", {
+                 className: `MedievalAccent ${cU}`,
+                 style: {
+                   left: aU,
+                   top: EU
```

#### 682. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20957-L20958` → after: `L67399-L67471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67399-L67471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67399-L67471) · [Before (L20957-L20958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20957-L20958)

```diff
-                 u: function(mm) {
-                   return void 0 === mm
+                 children: "\u2726"
+               }, pU)
+             }))]
+           }), EU]
+         })
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => hU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(1455);
+       const dU = [
+           [34, 22, 1, 13, -3, !1],
+           [50, 48, .75, 17, -11, !1],
+ ... (57 more added lines; see GitHub link above)
```

#### 683. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20960-L20978` → after: `L67473-L67501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67473-L67501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67473-L67501) · [Before (L20960-L20978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20960-L20978)

```diff
-               },
-               tm = "en",
-               Jm = {};
-             Jm[tm] = Dm;
-             var Am = "$isDayjsObject",
-               Zm = function(mm) {
-                 return mm instanceof Tm || !(!mm || !mm[Am])
-               },
-               km = function mm(xm, Qm, am) {
-                 var Xm;
-                 if (!xm) return tm;
-                 if ("string" == typeof xm) {
-                   var Om = xm.toLowerCase();
-                   Jm[Om] && (Xm = Om), Qm && (Jm[Om] = Qm, Xm = Om);
-                   var nm = xm.split("-");
-                   if (!Xm && nm.length > 1) return mm(nm[0])
- ... (3 more removed lines; see GitHub link above)
+               }, `s${pU}`)
+             })), (0, XU.jsx)("div", {
+               className: "HalloweenMoon"
+             }), (0, XU.jsx)("div", {
+               className: "HalloweenCloud HalloweenCloud1"
+             }), (0, XU.jsx)("div", {
+               className: "HalloweenCloud HalloweenCloud2"
+             }), (0, XU.jsx)("div", {
+               className: "HalloweenHills HalloweenHillsFar"
+             }), (0, XU.jsx)("div", {
+               className: "HalloweenTree"
+             }), (0, XU.jsx)("div", {
+               className: "HalloweenManor"
+             }), (0, XU.jsx)("div", {
+               className: "HalloweenHills HalloweenHillsNear"
+             }), (0, XU.jsx)(sU, {
+ ... (13 more added lines; see GitHub link above)
```

#### 684. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20980-L20998` → after: `L67503-L67611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67503-L67611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67503-L67611) · [Before (L20980-L20998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L20980-L20998)

```diff
-                 return !am && Xm && (tm = Xm), Xm || !am && tm
-               },
-               om = function(mm, xm) {
-                 if (Zm(mm)) return mm.clone();
-                 var Qm = "object" == typeof xm ? xm : {};
-                 return Qm.date = mm, Qm.args = arguments, new Tm(Qm)
-               },
-               Sm = Pm;
-             Sm.l = km, Sm.i = Zm, Sm.w = function(mm, xm) {
-               return om(mm, {
-                 locale: xm.$L,
-                 utc: xm.$u,
-                 x: xm.$x,
-                 $offset: xm.$offset
-               })
-             };
- ... (3 more removed lines; see GitHub link above)
+               }, `b${pU}`)
+             }))]
+           }), EU]
+         })
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => rU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(76),
+         dU = aU(3523),
+         HU = aU(1455);
+       const sU = [1, 12, 23, 34, 45, 56, 67, 78, 89];
+ 
+ ... (93 more added lines; see GitHub link above)
```

#### 685. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21000-L21221` → after: `L67613-L67635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67613-L67635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67613-L67635) · [Before (L21000-L21221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21000-L21221)

```diff
-                 var um = Dm.prototype;
-                 return um.parse = function(mm) {
-                   this.$d = function(mm) {
-                     var xm = mm.date,
-                       Qm = mm.utc;
-                     if (null === xm) return new Date(NaN);
-                     if (Sm.u(xm)) return new Date;
-                     if (xm instanceof Date) return new Date(xm);
-                     if ("string" == typeof xm && !/Z$/i.test(xm)) {
-                       var am = xm.match(bm);
-                       if (am) {
-                         var Xm = am[2] - 1 || 0,
-                           Om = (am[7] || "0").substring(0, 3);
-                         return Qm ? new Date(Date.UTC(am[1], Xm, am[3] || 1, am[4] || 0, am[5] || 0, am[6] || 0, Om)) : new Date(am[1], Xm, am[3] || 1, am[4] || 0, am[5] || 0, am[6] || 0, Om)
-                       }
-                     }
- ... (206 more removed lines; see GitHub link above)
+               }, `p${pU}`)
+             })), vU.map(((UU, pU) => {
+               let {
+                 x: aU,
+                 y: EU,
+                 height: cU,
+                 rot: XU,
+                 mirrored: dU,
+                 delay: sU
+               } = UU;
+               return (0, HU.jsx)("div", {
+                 className: "CandyCaneWrap",
+                 style: {
+                   left: `${aU}%`,
+                   top: `${EU}%`,
+                   transform: `rotate(${XU}deg)${dU?" scaleX(-1)":""}`
+ ... (7 more added lines; see GitHub link above)
```

#### 686. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21278-L21287` → after: `L67638-L67920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67638-L67920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67638-L67920) · [Before (L21278-L21287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21278-L21287)

```diff
-               }, nm.utc = function(xm) {
-                 var Qm = Om(this.toDate(), {
-                   locale: this.$L,
-                   utc: !0
-                 });
-                 return xm ? Qm.add(this.utcOffset(), mm) : Qm
-               }, nm.local = function() {
-                 return Om(this.toDate(), {
-                   locale: this.$L,
-                   utc: !1
+               }, `c${pU}`)
+             }))]
+           }), EU]
+         })
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => Ep,
+         f: () => sp,
+         g: () => Hp,
+         k: () => hp,
+         m: () => wU,
+         n: () => OU,
+         r: () => Dp
+       });
+       var EU = aU(76);
+ ... (267 more added lines; see GitHub link above)
```

#### 687. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21289-L21404` → after: `L67922-L67932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67922-L67932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67922-L67932) · [Before (L21289-L21404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21289-L21404)

```diff
-               };
-               var gm = nm.parse;
-               nm.parse = function(mm) {
-                 mm.utc && (this.$u = !0), this.$utils().u(mm.$offset) || (this.$offset = mm.$offset), gm.call(this, mm)
-               };
-               var Ym = nm.init;
-               nm.init = function() {
-                 if (this.$u) {
-                   var mm = this.$d;
-                   this.$y = mm.getUTCFullYear(), this.$M = mm.getUTCMonth(), this.$D = mm.getUTCDate(), this.$W = mm.getUTCDay(), this.$H = mm.getUTCHours(), this.$m = mm.getUTCMinutes(), this.$s = mm.getUTCSeconds(), this.$ms = mm.getUTCMilliseconds()
-                 } else Ym.call(this)
-               };
-               var cm = nm.utcOffset;
-               nm.utcOffset = function(am, Xm) {
-                 var Om = this.$utils().u;
-                 if (Om(am)) return this.$u ? 0 : Om(this.$offset) ? cm.call(this) : this.$offset;
- ... (100 more removed lines; see GitHub link above)
+               })
+             }), !MU && (0, dU.jsx)("div", {
+               className: "JingleGarlands",
+               children: Array.from({
+                 length: sU
+               }, ((UU, pU) => {
+                 const aU = !hU.includes(pU);
+                 return AU && aU ? null : (0, dU.jsx)("div", {
+                   className: cU()("JingleGarland", {
+                     JingleGarlandShifted: (pU - hU[1]) % 2 === 0,
+                     JingleGarlandExtra: aU
```

#### 688. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21406-L21413` → after: `L67934-L68039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R67934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L67934-L68039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L67934-L68039) · [Before (L21406-L21413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21406-L21413)

```diff
-                   Ym = Math.round((nm - new Date(gm)) / 1e3 / 60),
-                   cm = 15 * -Math.round(nm.getTimezoneOffset() / 15) - Ym;
-                 if (Number(cm)) {
-                   if (Qm = Xm(gm, {
-                       locale: this.$L
-                     }).$set("millisecond", this.$ms).utcOffset(cm, !0), xm) {
-                     var Km = Qm.utcOffset();
-                     Qm = Qm.add(am - Km, "minute")
+                   children: Array.from({
+                     length: HU
+                   }, ((UU, pU) => (0, dU.jsxs)("div", {
+                     className: "JingleSwag",
+                     children: [(0, dU.jsx)("div", {
+                       className: "JingleSwagGarland"
+                     }), (0, dU.jsx)("div", {
+                       className: "JingleBow"
+                     }), (0, dU.jsx)(vU, {
+                       hang: DU(pU)
+                     })]
+                   }, pU)))
+                 }, pU)
+               }))
+             })]
+           }), EU]
+ ... (90 more added lines; see GitHub link above)
```

#### 689. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21415-L21462` → after: `L68041-L68320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R68041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L68041-L68320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L68041-L68320) · [Before (L21415-L21462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21415-L21462)

```diff
-                 } else Qm = this.utcOffset(0, xm);
-                 return Qm.$x.$timezone = mm, Qm
-               }, Ym.offsetName = function(mm) {
-                 var xm = this.$x.$timezone || Xm.tz.guess(),
-                   Qm = nm(this.valueOf(), xm, {
-                     timeZoneName: mm
-                   }).find((function(mm) {
-                     return "timezonename" === mm.type.toLowerCase()
-                   }));
-                 return Qm && Qm.value
-               };
-               var cm = Ym.startOf;
-               Ym.startOf = function(mm, xm) {
-                 if (!this.$x || !this.$x.$timezone) return cm.call(this, mm, xm);
-                 var Qm = Xm(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
-                   locale: this.$L
- ... (32 more removed lines; see GitHub link above)
+                 })
+               }, `c${pU}`)
+             })), !KU && (0, dU.jsx)("div", {
+               className: "SnowflakesSnowLayer SnowflakesSnowMid"
+             }), !HU && !KU && DU.map(((UU, pU) => {
+               let [aU, EU, cU, XU, HU] = UU;
+               return (0, dU.jsx)("div", {
+                 className: "SnowflakesTumbler",
+                 style: {
+                   left: `${aU}%`,
+                   width: sU(EU),
+                   "--drift": `${HU}em`,
+                   animationDuration: `${cU}s`,
+                   animationDelay: `${XU}s`
+                 }
+               }, `f${pU}`)
+ ... (264 more added lines; see GitHub link above)
```

#### 690. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21464-L21477` → after: `L68322-L68324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R68322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L68322-L68324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L68322-L68324) · [Before (L21464-L21477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21464-L21477)

```diff
- 
-           function Xm() {
-             var mm;
-             const xm = globalThis,
-               Qm = null !== (mm = xm.nativeRequestIdleCallback) && void 0 !== mm ? mm : xm.requestIdleCallback,
-               am = xm.cancelIdleCallback;
-             return "function" === typeof Qm && "function" === typeof am ? {
-               request: Qm,
-               cancel: am
-             } : void 0
-           }
- 
-           function Om() {
-             return void 0 !== Xm()
+           for (const pU of UU) {
+             let UU = AU.get(pU);
+             UU || (UU = new Set, AU.set(pU, UU)), UU.add(EU)
```

#### 691. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21479-L21492` → after: `L68326-L68376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R68326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L68326-L68376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L68326-L68376) · [Before (L21479-L21492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21479-L21492)

```diff
-           const nm = function(mm) {
-             let {
-               timeoutMs: xm
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const Qm = Xm();
-             if (void 0 !== Qm) {
-               const {
-                 request: am,
-                 cancel: Xm
-               } = Qm, Om = void 0 === xm ? am.call(globalThis, mm) : am.call(globalThis, mm, {
-                 timeout: xm
-               });
-               return () => {
-                 Xm.call(globalThis, Om)
+           return WU(UU) !== aU && pU(), () => {
+             for (const pU of UU) {
+               const UU = AU.get(pU);
+               null === UU || void 0 === UU || UU.delete(EU), 0 === (null === UU || void 0 === UU ? void 0 : UU.size) && AU.delete(pU)
+             }
+           }
+         }), [cU])
+       }
+       var lU = aU(1455);
+       const RU = {
+         skin: "skin_0_11",
+         eyes: "eyes_0_0",
+         eyebrows: "eyebrows_1_2",
+         head: "head_1_2",
+         hat: "hat_none"
+       };
+ ... (35 more added lines; see GitHub link above)
```

#### 692. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21494-L21525` → after: `L68378-L80716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R68378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L68378-L80716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L68378-L80716) · [Before (L21494-L21525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21494-L21525)

```diff
-             }
-             const Om = setTimeout((() => {
-               mm(am)
-             }), 100);
-             return () => {
-               clearTimeout(Om)
-             }
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => em,
-             g: () => bm,
-             j: () => ym
-           });
-           var am = Qm(936),
-             Xm = Qm(941),
- ... (16 more removed lines; see GitHub link above)
+             }, `${UU}:${dU}`)
+           }))]
+         })
+       }), ((UU, pU) => PU(UU.cosmetics) === PU(pU.cosmetics)))
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => KU,
+         g: () => bU,
+         k: () => CU,
+         n: () => TU,
+         p: () => rU
+       });
+       var EU = aU(139),
+         cU = aU(428),
+         XU = aU(3799);
+       const dU = {
+ ... (12323 more added lines; see GitHub link above)
```

#### 693. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21528-L21529` → after: `L80722-L80933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R80722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L80722-L80933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L80722-L80933) · [Before (L21528-L21529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21528-L21529)

```diff
-           function em(mm) {
-             return !Km() && Fm(mm)
+       function CU() {
+         const [UU, pU] = (0, EU.useState)(bU.getState().data);
+         return (0, EU.useEffect)((() => {
+           const UU = () => {
+             pU(bU.getState().data)
+           };
+           return UU(), bU.subscribe(UU)
+         }), []), UU
+       }
+ 
+       function rU(UU, pU) {
+         if (0 === UU.length || 0 === pU.length) return 0 === UU.length ? pU : UU;
+         if (pU[0].number > UU.at(-1).number + 1) return pU;
+         if (pU.at(-1).number < UU[0].number - 1) return UU;
+         return [...new Map([...UU, ...pU].map((UU => [UU.number, UU]))).values()].sort(((UU, pU) => UU.number - pU.number))
+       }
+ ... (196 more added lines; see GitHub link above)
```

#### 694. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21531-L21536` → after: `L80935-L81287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R80935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L80935-L81287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L80935-L81287) · [Before (L21531-L21536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21531-L21536)

```diff
- 
-           function Fm(mm) {
-             if (null === mm || "" === mm.vendor) return null;
-             if ("intel" !== (0, Om.normaliseGpuVendor)(mm.vendor)) return !0;
-             const xm = (0, Xm.j)(mm.vendor, mm.architecture);
-             return "other_intel" === xm ? null : Vm(xm)
+         }]), [hU]);
+         return (0, rU.jsx)(AU.h, {
+           playerSocialPreview: {
+             ...pU.preview,
+             location: {
+               status: "offline"
+             }
+           },
+           status: dU ? (0, rU.jsx)(PU, {
+             recentPlayer: pU,
+             now: aU
+           }) : null,
+           zIndex: cU,
+           onSendFriendRequest: function() {
+             HU.d.send(hU, XU).then((UU => {
+               UU && (null === sU || void 0 === sU || sU())
+ ... (337 more added lines; see GitHub link above)
```

#### 695. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21538-L21540` → after: `L81289-L81647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R81289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L81289-L81647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L81289-L81647) · [Before (L21538-L21540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21538-L21540)

```diff
- 
-           function bm(mm) {
-             cm = Fm(mm)
+         }), [pU, aU, IU, GU]);
+         return BU.current = eU, jU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => nU,
+         h: () => AU
+       });
+       var EU = aU(76),
+         cU = aU(1423),
+         XU = aU.n(cU),
+         dU = aU(1609),
+         HU = aU(2018),
+         sU = aU(1906),
+         hU = aU(2065),
+         DU = aU(3450),
+ ... (343 more added lines; see GitHub link above)
```

#### 696. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21542-L21554` → after: `L81649-L81855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R81649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L81649-L81855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L81649-L81855) · [Before (L21542-L21554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21542-L21554)

```diff
- 
-           function Vm(mm) {
-             return "intel_arc" === mm || "intel_xe_lpg_plus" === mm
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Pm,
-             g: () => Ym,
-             k: () => bm,
-             n: () => ym,
-             r: () => Km,
-             u: () => Vm,
-             w: () => um
+         }), [DU, pU, aU]), HU
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => nU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(153),
+         dU = aU(2038),
+         HU = aU(1609),
+         sU = aU(1666),
+         hU = aU(2018),
+         DU = aU(4023),
+         vU = aU(4083),
+         AU = aU(1455);
+ ... (191 more added lines; see GitHub link above)
```

#### 697. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21556-L21557` → after: `L81857-L82380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R81857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L81857-L82380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L81857-L82380) · [Before (L21556-L21557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21556-L21557)

```diff
-           var am = Qm(89),
-             Xm = Qm(785);
+           sU = null
+         }), []);
+         const XU = (0, EU.useCallback)((UU => {
+           hU = {
+             tab: UU
+           }, cU(UU)
+         }), []);
+         return [aU, XU]
+       }
+ 
+       function bU() {
+         const [UU, pU] = (0, EU.useState)(DU);
+         return nU(pU), (0, EU.useLayoutEffect)((() => {
+           pU(DU)
+         }), []), UU
+       }
+ ... (508 more added lines; see GitHub link above)
```

#### 698. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21559-L21572` → after: `L82382-L82937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R82382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L82382-L82937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L82382-L82937) · [Before (L21559-L21572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21559-L21572)

```diff
-           function Om(mm, xm, Qm) {
-             switch (mm) {
-               case "windows":
-                 return "intel" === xm ? `windows_intel_${Qm()}` : "nvidia" === xm || "amd" === xm ? `windows_${xm}` : "other";
-               case "macos":
-                 return "apple" === xm ? "mac_apple" : "mac_other";
-               case "chrome_os":
-                 return "intel" === xm ? "chromeos_intel" : "chromeos_other";
-               case "android":
-                 return "qualcomm" === xm || "arm" === xm ? `android_${xm}` : "android_other";
-               case "ios":
-                 return "ios";
-               default:
-                 return "other"
+       function CU(UU, pU) {
+         return bU(hU(UU, pU))
+       }
+ 
+       function rU(UU) {
+         const pU = new Set;
+         for (const cU of nU(UU)) {
+           var aU, EU;
+           const [UU, dU] = cU.split("|");
+           pU.add(`${UU}|${null!==(aU=null===(EU=(0,XU.g)(dU))||void 0===EU?void 0:EU[0])&&void 0!==aU?aU:dU}`)
+         }
+         return pU.size
+       }
+ 
+       function TU(UU, pU, aU) {
+         const EU = (0, XU.k)(UU, pU);
+ ... (540 more added lines; see GitHub link above)
```

#### 699. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21575-L21625` → after: `L82941-L83098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R82941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L82941-L83098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L82941-L83098) · [Before (L21575-L21625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21575-L21625)

```diff
-           const nm = [
-               [
-                 ["46d0", "46d1", "46d2", "46d3", "46d4"], "intel_xe_lp", "low"
-               ]
-             ],
-             gm = [
-               [
-                 ["01", "04", "0a", "0d", "0f", "16", "22"], "intel_gen7_8", "low"
-               ],
-               [
-                 ["19", "59", "5a", "31", "3e", "87", "9b"], "intel_gen9", "low"
-               ],
-               [
-                 ["45", "4e", "98"], "intel_gen11", "low"
-               ],
-               [
- ... (35 more removed lines; see GitHub link above)
+           let cU;
+           this.input.view().set(pU);
+           try {
+             cU = this.handle.jW(UU, aU)
+           } catch (XU) {
+             return this.fail(XU, "building a frame"), null
+           }
+           return this.output.view().subarray(0, cU)
+         }
+         roomDataHeader(UU) {
+           if (!this.hasCipherPass) return null;
+           let pU;
+           try {
+             pU = this.handle.eW(UU)
+           } catch (aU) {
+             return this.fail(aU, "building a frame"), null
+ ... (142 more added lines; see GitHub link above)
```

#### 700. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21627-L21629` → after: `L83100-L83176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83100-L83176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83100-L83176) · [Before (L21627-L21629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21627-L21629)

```diff
-           function Km(mm) {
-             var xm, Qm;
-             return null === (xm = /\(0x(?:0000)?([0-9a-f]{4})\)/i.exec(mm)) || void 0 === xm || null === (Qm = xm[1]) || void 0 === Qm ? void 0 : Qm.toLowerCase()
+               function aU(...UU) {
+                 return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+               }
+               aU(Xp[26]), np([
+                 [UU[Xp[5]]], UU[Xp[20]]
+               ] = cp, zU(UU[Xp[5]], UU[Xp[20]][aU(Xp[60]) + Xp[151]] ^ mU))
+             },
+             [XU(Xp[61])]: function(UU, pU, aU) {
+               aU || (aU = function(...UU) {
+                 UU[Xp[12]] = Xp[1]
+               }), pU || (pU = function(...pU) {
+                 return pU[Xp[12]] = Xp[2], typeof pp[pU[Xp[1]]] === Xp[17] ? pp[pU[Xp[1]]] = UU(ap[pU[Xp[1]]]) : pp[pU[Xp[1]]]
+               }), UU || (UU = function(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[-Xp[64]] = '26@?:%<~e`{aB#c!^ufx|K$hR>Gr;w(]vP[F1nQMAZ"IEyodC3zs}),Sl&W5bt.H4p9gDJjk_V*0Li=Y+TX/7NqO8Um', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[Xp[63]] = UU[Xp[14]].length, UU[Xp[41]] = [], UU[Xp[57]] = Xp[1], UU[Xp[9]] = Xp[1], UU … [truncated]
+                   if (UU[Xp[6]] = UU[-Xp[64]].indexOf(UU[Xp[14]][UU[Xp[62]]]), UU[Xp[6]] !== -Xp[2])
+                     if (UU[Xp[36]] < Xp[1]) UU[Xp[36]] = UU[Xp[6]];
+ ... (61 more added lines; see GitHub link above)
```

#### 701. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21631` → after: `L83178-L83199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83178-L83199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83178-L83199) · [Before (L21631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21631)

```diff
-           new Set(["0102", "0106", "010a", "0112", "0116", "0122", "0126"]);
+           XU(138) in Dp && hU(), cp = []
+         }
+         if (pU === XU(Xp[8]) + XU(140)) {
+           function DU(...pU) {
+             var aU;
+             if (pU[Xp[12]] = Xp[1], XU(141) + "o" in Dp && function(...UU) {
+                 UU[Xp[12]] = Xp[1]
+               }(), np(aU = function(...pU) {
+                 return cp = pU, sU[UU].apply(this)
+               }, pU[-Xp[72]] = EU[UU]), pU[-Xp[72]]) {
+               function cU(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[74]] = 'jPAp/(91oZB@$N>CD2M"ESeng<mFGHrIulkU}c8,)?Yh!4]Vi;WdT#XQ:~&JKbRf%5tOsLvq=yzw^_76*`x.30+|{a[', UU[-Xp[73]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[-Xp[73]].length, UU[Xp[41]] = [], UU[Xp[57]] = Xp[1], UU[Xp[9]] = Xp[1], U … [truncated]
+                   if (UU[Xp[39]] = UU[Xp[74]].indexOf(UU[-Xp[73]][UU[Xp[3]]]), UU[Xp[39]] !== -Xp[2])
+                     if (UU[Xp[36]] < Xp[1]) UU[Xp[36]] = UU[Xp[39]];
+                     else {
+                       np(UU[Xp[36]] += UU[Xp[39]] * Xp[29], UU[Xp[57]] |= UU[Xp[36]] << UU[Xp[9]], UU[Xp[9]] += (UU[Xp[36]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+ ... (6 more added lines; see GitHub link above)
```

#### 702. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21633-L21645` → after: `L83201-L83208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83201-L83208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83201-L83208) · [Before (L21633-L21645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21633-L21645)

```diff
-           function ym(mm) {
-             const xm = mm.toLowerCase(),
-               Qm = Km(xm),
-               am = void 0 === Qm ? void 0 : em(Qm);
-             if (void 0 !== am) return am;
-             for (const [Xm, Om, nm] of cm)
-               if (Xm.test(xm)) return {
-                 family: Om,
-                 tier: nm
-               };
-             return {
-               family: "other_intel",
-               tier: "unknown"
+               function dU(UU) {
+                 return typeof pp[UU] === Xp[17] ? pp[UU] = cU(ap[UU]) : pp[UU]
+               }
+ 
+               function HU(...UU) {
+                 UU[Xp[12]] = Xp[1]
+               }
+               dU(144) in Dp && HU(), Ap(aU, pU[-Xp[72]])
```

#### 703. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21648` → after: `L83212-L83213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83212-L83213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83212-L83213) · [Before (L21648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21648)

```diff
- 
+           HU = Ep[UU] || (Ep[UU] = DU())
+         } else {
```

#### 704. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21650-L21659` → after: `L83215-L83228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83215-L83228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83215-L83228) · [Before (L21650-L21659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21650-L21659)

```diff
-             for (const [xm, Qm, am] of nm)
-               if (xm.includes(mm)) return {
-                 family: Qm,
-                 tier: am
-               };
-             for (const [xm, Qm, am] of gm)
-               if (xm.includes(mm.slice(0, 2))) return {
-                 family: Qm,
-                 tier: am
-               }
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (np(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = Xp[1], XU = Xp[1], dU = -Xp[2]), HU = Xp[1]; HU < aU; HU++) {
+               var sU = '6105<,u@/U$e&xN.F>a;bL]T`7S=+Ezo!t|I#On:RBQA"9crg{d^)KZvWHwC_yk~8pM*3j4GXfVDl[(PJY?2iqsm%h}'.indexOf(pU[HU]);
+               if (sU !== -Xp[2])
+                 if (dU < Xp[1]) dU = sU;
+                 else {
+                   np(dU += sU * Xp[29], cU |= dU << XU, XU += (dU & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(EU.push(cU & Xp[11]), cU >>= Xp[3], XU -= Xp[3])
+                   } while (XU > Xp[7]);
+                   dU = -Xp[2]
+                 }
+             }
+             return dU > -Xp[2] && EU.push((cU | dU << XU) & Xp[11]), sp(EU)
```

#### 705. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21663-L21670` → after: `L83231-L83232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83231-L83232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83231-L83232) · [Before (L21663-L21670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21663-L21670)

```diff
-           function bm() {
-             var mm;
-             return Fm ??= function() {
-               const mm = (0, am.getOperatingSystem)();
-               if ("windows" !== mm) return Dm(mm, (0, am.getGpuVendor)());
-               const xm = (0, Xm.y)();
-               return null === xm ? null : um(xm)
-             }(), null !== (mm = Fm) && void 0 !== mm ? mm : "other"
+           function AU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = vU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 706. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21673-L21679` → after: `L83235-L83246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83235-L83246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83235-L83246) · [Before (L21673-L21679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21673-L21679)

```diff
-           function Vm(mm) {
-             if (null !== Fm) return Fm;
-             const xm = (0, am.getOperatingSystem)(),
-               Qm = (0, Xm.u)();
-             if ("windows" === xm) {
-               const mm = null === Qm ? (0, Xm.v)() : Qm;
-               return mm ? um(mm) : null
+           function nU(...UU) {
+             function pU(...UU) {
+               for (np(UU[Xp[12]] = Xp[2], UU[Xp[79]] = 'ZKi~@4SlsfdLQ+RW6u|TPqoYa,"cz?DAG`._C$#*r8vp)HtgO(}=:ehBNmIVXEnbj1JUykF&w^x;29/%!537{>[0<]M', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[20]].length, UU[Xp[80]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1], UU[X … [truncated]
+                 if (UU[-Xp[61]] = UU[Xp[79]].indexOf(UU[Xp[20]][UU[-Xp[60]]]), UU[-Xp[61]] !== -Xp[2])
+                   if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[-Xp[61]];
+                   else {
+                     np(UU[Xp[7]] += UU[-Xp[61]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                     do {
+                       np(UU[Xp[80]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                     } while (UU[Xp[22]] > Xp[7]);
+                     UU[Xp[7]] = -Xp[2]
+                   } return UU[Xp[7]] > -Xp[2] && UU[Xp[80]].push((UU[Xp[16]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[80]])
```

#### 707. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21685-L21687` → after: `L83249-L83265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83249-L83265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83249-L83265) · [Before (L21685-L21687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21685-L21687)

```diff
-           function Dm(mm, xm) {
-             return Om(mm, xm, (() => "unknown"))
-           }
+             function aU(...UU) {
+               return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+             }
+             UU[Xp[12]] = Xp[1],
+               function(...UU) {
+                 function pU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'yQaiPmrRbcEspkgT3+/2tvZ[^.=1,6|8!)&;H}]`K_oF:$#l7z>WS*A(nC5V"N?BYXDqIOwxhf@M4Gd9u<{%UJL0je~', UU[-Xp[8]] = "" + (UU[Xp[1]] || ""), UU[-Xp[81]] = UU[-Xp[8]].length, UU[Xp[10]] = [], UU[-Xp[84]] = Xp[1], UU[Xp[22]] = Xp[1], … [truncated]
+                     if (UU[-Xp[82]] = UU[Xp[5]].indexOf(UU[-Xp[8]][UU[Xp[43]]]), UU[-Xp[82]] !== -Xp[2])
+                       if (UU[-Xp[83]] < Xp[1]) UU[-Xp[83]] = UU[-Xp[82]];
+                       else {
+                         np(UU[-Xp[83]] += UU[-Xp[82]] * Xp[29], UU[-Xp[84]] |= UU[-Xp[83]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[83]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[Xp[10]].push(UU[-Xp[84]] & Xp[11]), UU[-Xp[84]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                         } while (UU[Xp[22]] > Xp[7]);
+                         UU[-Xp[83]] = -Xp[2]
+                       } return UU[-Xp[83]] > -Xp[2] && UU[Xp[10]].push((UU[-Xp[84]] | UU[-Xp[83]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
+ ... (1 more added lines; see GitHub link above)
```

#### 708. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21689-L21691` → after: `L83267-L83271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83267-L83271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83267-L83271) · [Before (L21689-L21691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21689-L21691)

```diff
-           function um(mm) {
-             return Om("windows", (0, am.normaliseGpuVendor)(mm.vendor), (() => ym(mm.renderer).tier))
-           }
+                 function aU(UU) {
+                   var pU, aU, EU, cU, XU = [];
+                   for (np(pU = Xp[1], aU = UU.length, EU = void 0, cU = void 0); pU < aU;) np(EU = UU.charCodeAt(pU++), EU >= Xp[89] && EU <= Xp[125] && pU < aU ? (64512 & (cU = UU.charCodeAt(pU++))) == Xp[90] ? XU.push(((EU & Xp[85]) << Xp[88]) + (cU & Xp[85]) + Xp[86]) : (XU.pu … [truncated]
+                   return XU
+                 }
```

#### 709. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21693-L21816` → after: `L83273-L83276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83273-L83276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83273-L83276) · [Before (L21693-L21816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21693-L21816)

```diff
-           function Pm(mm, xm) {
-             const Qm = mm * xm / 1e6;
-             return Qm < 1 ? "under_1" : Qm < 2 ? "1_to_2" : Qm < 4 ? "2_to_4" : "4_plus"
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             C: () => hm,
-             E: () => Zm,
-             H: () => om,
-             d: () => Gm,
-             f: () => rm,
-             j: () => tm,
-             l: () => Pm,
-             o: () => fm,
-             q: () => Jm,
-             u: () => Sm,
- ... (108 more removed lines; see GitHub link above)
+                 function EU(...pU) {
+                   for (np(pU[Xp[12]] = Xp[2], pU[Xp[5]] = pU[Xp[1]].length, pU[Xp[37]] = -Xp[2], pU[Xp[27]] = Xp[18], pU[Xp[87]] = ""); ++pU[Xp[37]] < pU[Xp[5]];) pU[Xp[27]] = pU[Xp[1]][pU[Xp[37]]], pU[Xp[27]] > Xp[127] && np(pU[Xp[27]] -= Xp[86], pU[Xp[87]] += UU[Xp[2]](pU[Xp[27 … [truncated]
+                   return pU[Xp[87]]
+                 }
```

#### 710. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21818-L21824` → after: `L83278-L83291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83278-L83291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83278-L83291) · [Before (L21818-L21824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21818-L21824)

```diff
-           function um(mm, xm) {
-             var Qm;
-             return null === (Qm = mm.find((mm => {
-               let [Qm] = mm;
-               return Qm.test(xm)
-             }))) || void 0 === Qm ? void 0 : Qm[1]
-           }
+                 function cU(...UU) {
+                   if (UU[Xp[12]] = Xp[2], UU[Xp[1]] >= Xp[89] && UU[Xp[1]] <= Xp[126]) {
+                     function pU(...UU) {
+                       for (np(UU[Xp[12]] = Xp[2], UU[Xp[93]] = 'G6bjICkNB.V]vm7<U1uRHTsSF/nM>~r9;Qfh)4(,5`A^3LZW*+82a_&gzt}w@|xEiOXJ%lDY#[o?eqKyd:$c=0Pp!"{', UU[-Xp[91]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[-Xp[91]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = X … [truncated]
+                         if (UU[Xp[6]] = UU[Xp[93]].indexOf(UU[-Xp[91]][UU[Xp[3]]]), UU[Xp[6]] !== -Xp[2])
+                           if (UU[-Xp[92]] < Xp[1]) UU[-Xp[92]] = UU[Xp[6]];
+                           else {
+                             np(UU[-Xp[92]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[-Xp[92]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[92]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                             do {
+                               np(UU[Xp[10]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                             } while (UU[Xp[22]] > Xp[7]);
+                             UU[-Xp[92]] = -Xp[2]
+                           } return UU[-Xp[92]] > -Xp[2] && UU[Xp[10]].push((UU[Xp[16]] | UU[-Xp[92]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
+                     }
```

#### 711. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21826-L21852` → after: `L83293-L83296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83293-L83296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83293-L83296) · [Before (L21826-L21852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21826-L21852)

```diff
-           function Pm(mm, xm) {
-             var Qm, am;
-             if ((0, nm.g)(xm)) return "unknown";
-             if ((0, nm.k)(xm)) return "other";
-             const Om = xm.toLowerCase().trim();
-             var gm;
-             if (/\b(mali|immortalis)\b/.test(Om)) return null !== (gm = um(cm, Om)) && void 0 !== gm ? gm : "other_arm";
-             const Dm = /\badreno\D*(\d)\d\d/.exec(Om);
-             var Pm;
-             if (Dm) return null !== (Pm = Km[Dm[1]]) && void 0 !== Pm ? Pm : "other_qualcomm";
-             if (/powervr|\bimg\b/.test(Om)) return /rogue|\bg[emt]\d{4}/.test(Om) ? "powervr_rogue" : /[bd]-series|\b[bd]x[met]\b/.test(Om) ? "powervr_b_d" : "other_powervr";
-             if (/xclipse/.test(Om)) return "samsung_xclipse";
-             if (/\bapple\b/.test(Om)) return "apple";
-             const tm = null !== (Qm = um(bm, Om)) && void 0 !== Qm ? Qm : (0, Xm.normaliseGpuVendor)(mm),
-               Jm = Ym.g.test(Om) ? void 0 : function(mm, xm) {
-                 switch (mm) {
- ... (11 more removed lines; see GitHub link above)
+                     function aU(...UU) {
+                       return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                     }
+                     throw Error(aU(Xp[99]) + aU(149) + aU(150) + UU[Xp[1]].toString(Xp[114]).toUpperCase() + (aU(151) + aU(152) + aU(Xp[69]) + Xp[16]))
```

#### 712. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21863-L21868` → after: `L83300-L83302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83300-L83302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83300-L83302) · [Before (L21863-L21868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21863-L21868)

```diff
-           function tm(mm, xm) {
-             var Qm, am, Om;
-             const nm = (0, Xm.normaliseGpuVendor)(mm),
-               gm = xm.toLowerCase().replace(/[^a-z0-9]/g, "");
-             return null !== (Qm = null !== (am = null === (Om = Dm[nm]) || void 0 === Om ? void 0 : Om[gm]) && void 0 !== am ? am : Vm[nm]) && void 0 !== Qm ? Qm : "other"
-           }
+                 function XU(...pU) {
+                   return pU[Xp[12]] = Xp[14], UU[Xp[2]](pU[Xp[1]] >> pU[Xp[2]] & Xp[21] | Xp[61])
+                 }
```

#### 713. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21870-L21874` → after: `L83304-L83306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83304-L83306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83304-L83306) · [Before (L21870-L21874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21870-L21874)

```diff
-           function Jm(mm, xm) {
-             const Qm = Dm[(0, Xm.normaliseGpuVendor)(mm)];
-             return void 0 !== Qm && Object.values(Qm).includes(xm)
-           }
-           const Am = "wasmRendererGlFamily";
+                 function dU(...pU) {
+                   return pU[Xp[12]] = Xp[2], (4294967168 & pU[Xp[1]]) == Xp[1] ? UU[Xp[2]](pU[Xp[1]]) : (pU[-Xp[94]] = "", (4294965248 & pU[Xp[1]]) == Xp[1] ? pU[-Xp[94]] = UU[Xp[2]](pU[Xp[1]] >> Xp[22] & Xp[95] | Xp[101]) : (4294901760 & pU[Xp[1]]) == Xp[1] ? np(cU(pU[Xp[1]]), p … [truncated]
+                 }
```

#### 714. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21876-L21879` → after: `L83308-L83326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83308-L83326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83308-L83326) · [Before (L21876-L21879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21876-L21879)

```diff
-           function Zm(mm, xm) {
-             const Qm = Pm(mm, xm);
-             gm.f.getItem(Am) !== Qm && gm.f.setItem(Am, Qm)
-           }
+                 function HU(...pU) {
+                   function aU(...UU) {
+                     for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '(Pad>0Hkpqr#=!EK<,hz.jleLWmgi_:AfY}y;`QDGCo[I@^Vb~7x53{?6MZUw/B2%XsSO]+"RNT&$1)tJ9nF|vuc48*', UU[Xp[99]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[99]].length, UU[Xp[41]] = [], UU[-Xp[52]] = Xp[1], UU[Xp[22]] = Xp[1] … [truncated]
+                       if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[99]][UU[Xp[93]]]), UU[Xp[39]] !== -Xp[2])
+                         if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                         else {
+                           np(UU[Xp[7]] += UU[Xp[39]] * Xp[29], UU[-Xp[52]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                           do {
+                             np(UU[Xp[41]].push(UU[-Xp[52]] & Xp[11]), UU[-Xp[52]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                           } while (UU[Xp[22]] > Xp[7]);
+                           UU[Xp[7]] = -Xp[2]
+                         } return UU[Xp[7]] > -Xp[2] && UU[Xp[41]].push((UU[-Xp[52]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[41]])
+                   }
+                   if (pU[Xp[12]] = Xp[1], UU[Xp[20]] >= UU[Xp[27]]) throw Error(AU(Xp[56]));
+                   if (np(pU[Xp[20]] = UU[Xp[100]][UU[Xp[20]]] & Xp[11], UU[Xp[20]]++), (pU[Xp[20]] & Xp[101]) == Xp[61]) return pU[Xp[20]] & Xp[21];
+                   throw Error(function(...UU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 715. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21881-L21885` → after: `L83328-L83353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83328-L83353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83328-L83353) · [Before (L21881-L21885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21881-L21885)

```diff
-           function km() {
-             var mm;
-             const xm = gm.f.getItem(Am);
-             return null !== (mm = am.o.find((mm => mm === xm && "_unloaded" !== mm))) && void 0 !== mm ? mm : null
-           }
+                 function sU(...pU) {
+                   function aU(...UU) {
+                     for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'r?["4`]=!6+^%:_u039*|~QO{BP1.XAJfnGbHNcLRIoKeEmhFadiYUk7Zq/&2Tt>vVwDC,l(};)gz8$xy#5pSWsM<j@', UU[Xp[102]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[102]].length, UU[Xp[41]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1 … [truncated]
+                       if (UU[Xp[6]] = UU[Xp[5]].indexOf(UU[Xp[102]][UU[Xp[43]]]), UU[Xp[6]] !== -Xp[2])
+                         if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                         else {
+                           np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                           do {
+                             np(UU[Xp[41]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                           } while (UU[Xp[22]] > Xp[7]);
+                           UU[Xp[7]] = -Xp[2]
+                         } return UU[Xp[7]] > -Xp[2] && UU[Xp[41]].push((UU[Xp[16]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[41]])
+                   }
+                   if (pU[Xp[12]] = Xp[1], np(pU[Xp[5]] = Xp[18], pU[Xp[2]] = Xp[18], pU[Xp[14]] = Xp[18], pU[Xp[10]] = Xp[18], pU[-Xp[106]] = Xp[18]), UU[Xp[20]] > UU[Xp[27]]) {
+                     function EU(...UU) {
+                       for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = '4w]&XD$vP6y!2L"cV+Ga:eont3%<7JWC=~jQE.sR|Smq(9T;Y)l}B{,x/hF?rifH0pgd`Z5Oku^I1z>K*AUb@#M_8N[', UU[-Xp[103]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[-Xp[103]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[0]] = X … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 716. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21887-L21890` → after: `L83355-L83376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83355-L83376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83355-L83376) · [Before (L21887-L21890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21887-L21890)

```diff
-           function om(mm) {
-             const xm = km();
-             return null !== xm && Jm(mm, xm) ? xm : tm(mm, "")
-           }
+                     function XU(...UU) {
+                       return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                     }
+                     throw Error(XU(156))
+                   }
+                   if (UU[Xp[20]] == UU[Xp[27]]) return Xp[42];
+                   if (np(pU[Xp[5]] = UU[Xp[100]][UU[Xp[20]]] & Xp[11], UU[Xp[20]]++), (pU[Xp[5]] & Xp[61]) == Xp[1]) return pU[Xp[5]];
+                   if ((pU[Xp[5]] & Xp[64]) == Xp[101]) {
+                     if (np(pU[Xp[2]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[95]) << Xp[22] | pU[Xp[2]]), pU[-Xp[106]] >= Xp[61]) return pU[-Xp[106]];
+                     {
+                       function dU(...UU) {
+                         for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = ',DGIdaXKeQ5Z;[Mi|^>lm{p"rqhf%x(JsPb~&HC<+?.B}#1$]c4F*8oR3!S6TW0v=`:AnygV9juO2NYk)_EUtwz7/@L', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[20]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[107]] = X … [truncated]
+                           if (UU[Xp[39]] = UU[Xp[2]].indexOf(UU[Xp[20]][UU[Xp[3]]]), UU[Xp[39]] !== -Xp[2])
+                             if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                             else {
+                               np(UU[Xp[7]] += UU[Xp[39]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[107]], UU[Xp[107]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+ ... (6 more added lines; see GitHub link above)
```

#### 717. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21892-L21894` → after: `L83378-L83403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83378-L83403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83378-L83403) · [Before (L21892-L21894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21892-L21894)

```diff
-           function Sm() {
-             const mm = (0, Om.m)();
-             return null === mm ? km() : Pm(mm.vendor, mm.renderer)
+                       function sU(...UU) {
+                         return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = dU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                       }
+                       throw Error(sU(Xp[132]))
+                     }
+                   }
+                   if ((pU[Xp[5]] & Xp[108]) == Xp[64]) {
+                     if (np(pU[Xp[2]] = HU(), pU[Xp[14]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[81]) << Xp[24] | pU[Xp[2]] << Xp[22] | pU[Xp[14]]), pU[-Xp[106]] >= 2048) return cU(pU[-Xp[106]]), pU[-Xp[106]];
+                     throw Error(AU(158))
+                   }
+                   if ((pU[Xp[5]] & Xp[98]) == Xp[108] && (np(pU[Xp[2]] = HU(), pU[Xp[14]] = HU(), pU[Xp[10]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[7]) << Xp[96] | pU[Xp[2]] << Xp[24] | pU[Xp[14]] << Xp[22] | pU[Xp[10]]), pU[-Xp[106]] >= Xp[86] && pU[-Xp[106]] <= 1114111)) return … [truncated]
+                   throw Error(function(...UU) {
+                     return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = aU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                   }(159))
+                 }
+                 UU[Xp[12]] = Xp[2], UU[Xp[2]] = String.fromCharCode, np(UU[Xp[100]] = Xp[18], UU[Xp[27]] = Xp[18], UU[Xp[20]] = Xp[18]), np(UU[Xp[1]].version = function(...UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 718. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21896-L21899` → after: `L83405-L83418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83405-L83418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83405-L83418) · [Before (L21896-L21899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21896-L21899)

```diff
-           let Tm = null;
- 
-           function rm() {
-             return Tm ??= sm(), Tm
+           AU(Xp[58]) in Dp && nU(), HU = sU[UU]()
+         }
+         if (aU === XU(Xp[113]) + XU(164)) {
+           function MU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[-Xp[109]] = '9RZpmBWnTgqXcGbeY$A~{|s7P#;<uDyE1,Fvol)+Qh[(C3zV"JN`HxwLIS.kM2O^4=&0@?jKa5}fU8i/r*t6_d!%>:]', UU[-Xp[108]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[-Xp[108]].length, UU[-Xp[110]] = [], UU[Xp[57]] = Xp[1], UU[Xp[22]] = Xp[1] … [truncated]
+               if (UU[Xp[6]] = UU[-Xp[109]].indexOf(UU[-Xp[108]][UU[Xp[43]]]), UU[Xp[6]] !== -Xp[2])
+                 if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                 else {
+                   np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[57]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[-Xp[110]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                   } while (UU[Xp[22]] > Xp[7]);
+                   UU[Xp[7]] = -Xp[2]
+                 } return UU[Xp[7]] > -Xp[2] && UU[-Xp[110]].push((UU[Xp[57]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[-Xp[110]])
```

#### 719. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21902-L21904` → after: `L83421-L83422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83421-L83422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83421-L83422) · [Before (L21902-L21904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21902-L21904)

```diff
-           function dm() {
-             var mm;
-             return null !== (mm = Tm) && void 0 !== mm ? mm : sm()
+           function KU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = MU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 720. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21907-L21910` → after: `L83425-L83426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83425-L83426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83425-L83426) · [Before (L21907-L21910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21907-L21910)

```diff
-           function sm() {
-             var mm;
-             const xm = (0, Om.i)();
-             return null !== (mm = Gm()) && void 0 !== mm ? mm : null === xm ? null : tm(xm.vendor, xm.architecture)
+           function VU(...UU) {
+             UU[Xp[12]] = Xp[1]
```

#### 721. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21912-L21922` → after: `L83428-L83429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83428-L83429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83428-L83429) · [Before (L21912-L21922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21912-L21922)

```diff
- 
-           function Gm() {
-             const mm = (0, Om.m)();
-             if (null !== mm) return Pm(mm.vendor, mm.renderer);
-             const xm = (0, Om.i)();
-             if (null === xm) return null;
-             if ("" === xm.architecture || (0, Om.f)()) {
-               const mm = km();
-               return null !== mm && Jm(xm.vendor, mm) ? mm : null
-             }
-             return tm(xm.vendor, xm.architecture)
+           return KU(165) + "r" in Dp && VU(), {
+             [KU(168) + KU(169)]: HU
```

#### 722. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21924-L21945` → after: `L83431-L83442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83431-L83442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83431-L83442) · [Before (L21924-L21945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21924-L21945)

```diff
- 
-           function fm(mm, xm) {
-             if (mm) {
-               const xm = mm.trim(),
-                 Qm = Ym.g.test(xm),
-                 am = function(mm) {
-                   var xm, Qm, am;
-                   const Xm = /^angle \((.*)\)$/i.exec(mm);
-                   if (!Xm) return mm;
-                   const Om = Xm[1].split(", "),
-                     nm = null !== (xm = Om[1]) && void 0 !== xm ? xm : Om[0];
-                   return null !== (Qm = null === (am = /^vulkan [\d.]+ \((.*)\)$/i.exec(nm)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : nm.replace(/^angle metal renderer:\s*/i, "")
-                 }(xm.replace(Ym.g, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                 Xm = (0, Ym.r)(am),
-                 Om = `${void 0===Xm?"":`:${Xm}`}${Qm?":similar":""}`;
-               return `${am.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-Om.length)}${Om}`
- ... (6 more removed lines; see GitHub link above)
+         } {
+           function bU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '3ijSQWpB8aNA@V6XP2h9Lkt)_Ke7rfzOd~*U:ZqF}Hg%`<JM{]yo4In>Y/^RG!5TDExC=mlw&0;+b($vs#.c[1"?u|,', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[20]].length, UU[Xp[45]] = [], UU[Xp[57]] = Xp[1], UU[Xp[9]] = Xp[1], UU[Xp[11 … [truncated]
+               if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[20]][UU[Xp[3]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[Xp[112]] < Xp[1]) UU[Xp[112]] = UU[Xp[39]];
+                 else {
+                   np(UU[Xp[112]] += UU[Xp[39]] * Xp[29], UU[Xp[57]] |= UU[Xp[112]] << UU[Xp[9]], UU[Xp[9]] += (UU[Xp[112]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[Xp[45]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[Xp[9]] -= Xp[3])
+                   } while (UU[Xp[9]] > Xp[7]);
+                   UU[Xp[112]] = -Xp[2]
+                 } return UU[Xp[112]] > -Xp[2] && UU[Xp[45]].push((UU[Xp[57]] | UU[Xp[112]] << UU[Xp[9]]) & Xp[11]), sp(UU[Xp[45]])
```

#### 723. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21948-L21950` → after: `L83445-L83446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83445-L83446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83445-L83446) · [Before (L21948-L21950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21948-L21950)

```diff
-           function hm() {
-             var mm, xm;
-             return fm(null !== (mm = null === (xm = (0, Om.m)()) || void 0 === xm ? void 0 : xm.renderer) && void 0 !== mm ? mm : null, (0, Om.i)())
+           function CU(UU) {
+             return typeof pp[UU] === Xp[17] ? pp[UU] = bU(ap[UU]) : pp[UU]
```

#### 724. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21967-L21986` → after: `L83449-L83453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83449-L83453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83449-L83453) · [Before (L21967-L21986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21967-L21986)

```diff
-           function gm() {
-             if ("ios" !== (0, Xm.getOperatingSystem)()) return !1;
-             const {
-               screenWidth: mm,
-               screenHeight: xm,
-               devicePixelRatio: Qm
-             } = (0, Om.f)();
-             return function(mm, xm, Qm) {
-               return nm.has((0, am.j)(mm, xm, Qm))
-             }(mm, xm, Qm)
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Km,
-             e: () => cm,
-             f: () => nm
- ... (4 more removed lines; see GitHub link above)
+           function rU(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[Xp[5]] = function(...UU) {
+               function pU(...UU) {
+                 return UU[Xp[12]] = Xp[14], dU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])))
+               }
```

#### 725. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21988-L21995` → after: `L83455-L83457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83455-L83457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83455-L83457) · [Before (L21988-L21995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21988-L21995)

```diff
-           function nm() {
-             return {
-               ...(0, Om.j)(),
-               hardwareConcurrency: navigator.hardwareConcurrency
-             }
-           }
-           const gm = new Set(["428x926@3", "393x852@3", "430x932@3", "402x874@3", "440x956@3", "420x912@3"]),
-             Ym = 8;
+               function aU(...UU) {
+                 return UU[Xp[12]] = Xp[28], HU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])), UU[Xp[14]])
+               }
```

#### 726. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21997-L21999` → after: `L83459-L83461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83459-L83461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83459-L83461) · [Before (L21997-L21999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L21997-L21999)

```diff
-           function cm(mm) {
-             return Math.min(mm.screenWidth, mm.screenHeight) >= am.g ? mm.hardwareConcurrency >= Ym ? "ipad_m" : "ipad" : gm.has((0, am.j)(mm.screenWidth, mm.screenHeight, mm.devicePixelRatio)) ? "iphone_6gb" : "iphone"
-           }
+               function EU(UU) {
+                 return DU(TU(hU(UU), UU.length * Xp[3]))
+               }
```

#### 727. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22001-L22016` → after: `L83463-L83470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83463-L83470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83463-L83470) · [Before (L22001-L22016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22001-L22016)

```diff
-           function Km() {
-             return "ios" !== (0, Xm.getOperatingSystem)() ? "not_ios" : cm(nm())
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => dm,
-             e: () => sm,
-             g: () => Gm,
-             j: () => Om,
-             m: () => fm,
-             p: () => Tm,
-             s: () => rm,
-             t: () => Vm
-           });
-           var am = Qm(89),
-             Xm = Qm(857);
+               function cU(UU, pU) {
+                 var aU, EU, cU = hU(UU);
+                 cU.length > Xp[114] && (cU = TU(cU, UU.length * Xp[3]));
+                 var XU = Array(Xp[114]),
+                   dU = Array(Xp[114]);
+                 for (aU = Xp[1]; aU < Xp[114]; aU++) np(XU[aU] = 909522486 ^ cU[aU], dU[aU] = 1549556828 ^ cU[aU]);
+                 return EU = TU(XU.concat(hU(pU)), Xp[116] + pU.length * Xp[3]), DU(TU(dU.concat(EU), hp(CU(176) + Xp[115], Xp[116], 256)))
+               }
```

#### 728. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22018-L22024` → after: `L83472-L83473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83472-L83473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83472-L83473) · [Before (L22018-L22024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22018-L22024)

```diff
-           function Om() {
-             return {
-               screenWidth: window.screen.width,
-               screenHeight: window.screen.height,
-               devicePixelRatio: window.devicePixelRatio
-             }
-           }
+               function XU(pU) {
+                 var aU, EU, cU, XU;
```

#### 729. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22026-L22075` → after: `L83475-L83486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83475-L83486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83475-L83486) · [Before (L22026-L22075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22026-L22075)

```diff
-           function nm() {
-             return {
-               outerWidth: window.outerWidth,
-               innerWidth: window.innerWidth,
-               outerHeight: window.outerHeight,
-               innerHeight: window.innerHeight,
-               availWidth: window.screen.availWidth,
-               topLevel: !(0, Xm.h)()
-             }
-           }
-           const gm = [1, 1.1, .9, 1.25, .8, .75, 1.5, 2 / 3, 1.75, 2, .5, 2.5, 3, 1 / 3, 4, .25, 5],
-             Ym = [
-               [600, 800],
-               [600, 1024],
-               [720, 1280],
-               [768, 1024],
- ... (34 more removed lines; see GitHub link above)
+                 function HU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'zdTVo*pi;9uc0vaRNqt`}GbD>lKJhCH~P7|M:w3Qf[YZ.B]k+Os)"m^&I5j%$x1?S_6X!n#4EgF,Ae@=yUL2/W{(8r<', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[-Xp[117]] = UU[Xp[20]].length, UU[Xp[110]] = [], UU[Xp[57]] = Xp[1], UU[-Xp[119]] = Xp[ … [truncated]
+                     if (UU[Xp[118]] = UU[Xp[5]].indexOf(UU[Xp[20]][UU[Xp[43]]]), UU[Xp[118]] !== -Xp[2])
+                       if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[118]];
+                       else {
+                         np(UU[Xp[7]] += UU[Xp[118]] * Xp[29], UU[Xp[57]] |= UU[Xp[7]] << UU[-Xp[119]], UU[-Xp[119]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[Xp[110]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[-Xp[119]] -= Xp[3])
+                         } while (UU[-Xp[119]] > Xp[7]);
+                         UU[Xp[7]] = -Xp[2]
+                       } return UU[Xp[7]] > -Xp[2] && UU[Xp[110]].push((UU[Xp[57]] | UU[Xp[7]] << UU[-Xp[119]]) & Xp[11]), sp(UU[Xp[110]])
+                 }
```

#### 730. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22077-L22079` → after: `L83488-L83498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83488-L83498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83488-L83498) · [Before (L22077-L22079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22077-L22079)

```diff
-           function Km(mm, xm) {
-             return Math.abs(mm - xm) <= xm * cm
-           }
+                 function sU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = HU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
+                 try {
+                   UU[-Xp[113]]
+                 } catch (dU) {
+                   UU[-Xp[113]] = Xp[1]
+                 }
+                 for (np(aU = UU[-Xp[113]] ? CU(Xp[110]) + CU(Xp[84]) + CU(179) : sU(180) + sU(181) + sU(182), EU = "", cU = void 0), XU = Xp[1]; XU < pU.length; XU++) np(cU = pU.charCodeAt(XU), EU += aU.charAt(cU >>> Xp[41] & Xp[81]) + aU.charAt(cU & Xp[81]));
+                 return EU
+               }
```

#### 731. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22081-L22083` → after: `L83500-L83512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83500-L83512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83500-L83512) · [Before (L22081-L22083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22081-L22083)

```diff
-           function ym(mm, xm) {
-             return "windows" === mm ? xm > 1 - cm : "macos" !== mm || (Km(xm, 1) || Km(xm, 2))
-           }
+               function dU(...pU) {
+                 function EU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = 'F$<cWE^zyD[ZJ0,GhQO%+8KeMsp;]@U>HfSr}/v_qk1)7*Va#2!T635mx{Ng~4oCLbYnuRBP&t(AlIi"`?|Xwd.=:9j', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[-Xp[120]] = UU[Xp[14]].length, UU[-Xp[122]] = [], UU[Xp[16]] = Xp[1], UU[-Xp[121]] = Xp … [truncated]
+                     if (UU[Xp[6]] = UU[Xp[2]].indexOf(UU[Xp[14]][UU[Xp[3]]]), UU[Xp[6]] !== -Xp[2])
+                       if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                       else {
+                         np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[-Xp[121]], UU[-Xp[121]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[-Xp[122]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[-Xp[121]] -= Xp[3])
+                         } while (UU[-Xp[121]] > Xp[7]);
+                         UU[Xp[7]] = -Xp[2]
+                       } return UU[Xp[7]] > -Xp[2] && UU[-Xp[122]].push((UU[Xp[16]] | UU[Xp[7]] << UU[-Xp[121]]) & Xp[11]), sp(UU[-Xp[122]])
+                 }
```

#### 732. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22085-L22087` → after: `L83514-L83526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83514-L83526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83514-L83526) · [Before (L22085-L22087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22085-L22087)

```diff
-           function em(mm) {
-             return ym("windows", mm) && Km(4 * mm, Math.round(4 * mm))
-           }
+                 function cU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
+                 pU[Xp[12]] = Xp[2];
+                 try {
+                   UU[Xp[2]]
+                 } catch (aU) {
+                   UU[Xp[2]] = ""
+                 }
+                 for (np(pU[Xp[5]] = CU(183) + CU(184) + cU(185) + cU(Xp[123]) + cU(Xp[62]) + cU(188), pU[-Xp[123]] = "", pU[-Xp[99]] = pU[Xp[1]].length), pU[Xp[10]] = Xp[1]; pU[Xp[10]] < pU[-Xp[99]]; pU[Xp[10]] += Xp[28])
+                   for (pU[Xp[57]] = pU[Xp[1]].charCodeAt(pU[Xp[10]]) << Xp[114] | (pU[Xp[10]] + Xp[2] < pU[-Xp[99]] ? pU[Xp[1]].charCodeAt(pU[Xp[10]] + Xp[2]) << Xp[3] : Xp[1]) | (pU[Xp[10]] + Xp[14] < pU[-Xp[99]] ? pU[Xp[1]].charCodeAt(pU[Xp[10]] + Xp[14]) : Xp[1]), pU[-Xp[124]] … [truncated]
+                 return pU[-Xp[123]]
+               }
```

#### 733. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22089-L22100` → after: `L83528-L83538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83528-L83538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83528-L83538) · [Before (L22089-L22100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22089-L22100)

```diff
-           function Fm(mm, xm) {
-             const Qm = mm.devicePixelRatio;
-             return gm.filter((am => "macos" === xm ? ym(xm, Qm / am) : function(mm, xm) {
-               const Qm = Math.min(mm.screenWidth, mm.screenHeight) * mm.devicePixelRatio / xm,
-                 am = Math.max(mm.screenWidth, mm.screenHeight) * mm.devicePixelRatio / xm;
-               return Ym.some((mm => {
-                 let [xm, Xm] = mm;
-                 return Km(Qm, xm) && Km(am, Xm)
-               }))
-             }(mm, am) && ("windows" !== xm || em(Qm / am))))
-           }
-           const bm = 16;
+               function HU(...UU) {
+                 var pU, aU, EU, cU;
+                 for (np(UU[Xp[12]] = Xp[14], UU[Xp[57]] = UU[Xp[2]].length, UU[Xp[20]] = Array()), UU[Xp[27]] = Array(Math.ceil(UU[Xp[1]].length / Xp[14])), pU = Xp[1]; pU < UU[Xp[27]].length; pU++) UU[Xp[27]][pU] = UU[Xp[1]].charCodeAt(pU * Xp[14]) << Xp[3] | UU[Xp[1]].charCodeA … [truncated]
+                 for (; UU[Xp[27]].length > Xp[1];) {
+                   for (np(cU = Array(), EU = Xp[1]), pU = Xp[1]; pU < UU[Xp[27]].length; pU++) np(EU = (EU << Xp[114]) + UU[Xp[27]][pU], aU = Math.floor(EU / UU[Xp[57]]), EU -= aU * UU[Xp[57]]), (cU.length > Xp[1] || aU > Xp[1]) && (cU[cU.length] = aU);
+                   np(UU[Xp[20]][UU[Xp[20]].length] = EU, UU[Xp[27]] = cU)
+                 }
+                 for (UU[Xp[9]] = "", pU = UU[Xp[20]].length - Xp[2]; pU >= Xp[1]; pU--) UU[Xp[9]] += UU[Xp[2]].charAt(UU[Xp[20]][pU]);
+                 for (UU[Xp[22]] = Math.ceil(UU[Xp[1]].length * Xp[3] / (Math.log(UU[Xp[2]].length) / Math.log(Xp[14]))), pU = UU[Xp[9]].length; pU < UU[Xp[22]]; pU++) UU[Xp[9]] = UU[Xp[2]][Xp[1]] + UU[Xp[9]];
+                 return UU[Xp[9]]
+               }
```

#### 734. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22102-L22105` → after: `L83540-L83544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83540-L83544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83540-L83544) · [Before (L22102-L22105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22102-L22105)

```diff
-           function Vm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.getOperatingSystem)();
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, am.isBlink)()) && ("windows" === mm || "macos" === mm || "chrome_os" === mm || "linux" === mm)
-           }
+               function sU(...UU) {
+                 var pU, aU;
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = "", UU[Xp[14]] = -Xp[2]); ++UU[Xp[14]] < UU[Xp[1]].length;) np(pU = UU[Xp[1]].charCodeAt(UU[Xp[14]]), aU = UU[Xp[14]] + Xp[2] < UU[Xp[1]].length ? UU[Xp[1]].charCodeAt(UU[Xp[14]] + Xp[2]) : Xp[1]), Xp[89] <= pU && pU <= Xp[1 … [truncated]
+                 return UU[Xp[2]]
+               }
```

#### 735. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22107-L22118` → after: `L83546-L83550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83546-L83550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83546-L83550) · [Before (L22107-L22118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22107-L22118)

```diff
-           function Dm(mm, xm, Qm) {
-             const am = "windows" === Qm && mm.outerWidth < mm.availWidth ? bm : 0,
-               Xm = Math.abs(mm.outerWidth - xm.screenWidth) <= 1 && Math.abs(mm.outerHeight - xm.screenHeight) <= 1,
-               Om = gm.filter((Om => {
-                 if (!ym(Qm, xm.devicePixelRatio / Om)) return !1;
-                 const nm = Xm && Math.abs(mm.innerWidth * Om - xm.screenWidth) <= Om + 1 && Math.abs(mm.innerHeight * Om - xm.screenHeight) <= Om + 1,
-                   gm = mm.outerWidth - mm.innerWidth * Om,
-                   Ym = mm.outerHeight - mm.innerHeight * Om >= -Om - 1;
-                 return nm || mm.topLevel && gm >= -Om - 1 && gm <= am + Om + 1 && Ym
-               }));
-             return 1 === Om.length ? Om[0] : void 0
-           }
+               function hU(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = Array(UU[Xp[1]].length >> Xp[14])), UU[Xp[14]] = Xp[1]; UU[Xp[14]] < UU[Xp[2]].length; UU[Xp[14]]++) UU[Xp[2]][UU[Xp[14]]] = Xp[1];
+                 for (UU[Xp[14]] = Xp[1]; UU[Xp[14]] < UU[Xp[1]].length * Xp[3]; UU[Xp[14]] += Xp[3]) UU[Xp[2]][UU[Xp[14]] >> Xp[57]] |= (UU[Xp[1]].charCodeAt(UU[Xp[14]] / Xp[3]) & Xp[11]) << Xp[75] - UU[Xp[14]] % Xp[130];
+                 return UU[Xp[2]]
+               }
```

#### 736. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22120-L22131` → after: `L83552-L83555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83552-L83555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83552-L83555) · [Before (L22120-L22131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22120-L22131)

```diff
-           function um(mm, xm, Qm, am) {
-             var Xm, Om;
-             const nm = mm.devicePixelRatio;
-             if (!Vm(Qm, am)) return 1;
-             const gm = Dm(xm, mm, Qm),
-               Ym = Fm(mm, Qm).filter((mm => void 0 === gm || mm <= gm));
-             return void 0 === gm || 0 !== Ym.length && !Ym.includes(gm) ? null !== (Xm = null !== (Om = Ym.find((mm => 1 === mm || em(nm / mm)))) && void 0 !== Om ? Om : Ym[0]) && void 0 !== Xm ? Xm : 1 : gm
-           }
-           const Pm = 300;
-           let tm;
-           const Jm = new Set;
-           let Am, Zm = !1;
+               function DU(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = ""), UU[Xp[20]] = Xp[1]; UU[Xp[20]] < UU[Xp[1]].length * Xp[130]; UU[Xp[20]] += Xp[3]) UU[Xp[2]] += String.fromCharCode(UU[Xp[1]][UU[Xp[20]] >> Xp[57]] >>> Xp[75] - UU[Xp[20]] % Xp[130] & Xp[11]);
+                 return UU[Xp[2]]
+               }
```

#### 737. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22133-L22148` → after: `L83557-L83559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83557-L83559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83557-L83559) · [Before (L22133-L22148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22133-L22148)

```diff
-           function km() {
-             var mm, xm, Qm;
-             const Xm = Om(),
-               gm = nm(),
-               Ym = (0, am.getOperatingSystem)(),
-               cm = (0, am.isBlink)(),
-               Km = Vm(Ym, cm) ? Dm(gm, Xm, Ym) : void 0;
-             let ym = tm;
-             void 0 !== Km && Km === um(Xm, gm, Ym, cm) ? ym = {
-               scale: Math.round(Xm.devicePixelRatio / Km * 1e4) / 1e4,
-               dpr: Xm.devicePixelRatio
-             } : (null === (mm = tm) || void 0 === mm ? void 0 : mm.dpr) !== Xm.devicePixelRatio && (ym = void 0);
-             const em = (null === (xm = ym) || void 0 === xm ? void 0 : xm.scale) !== (null === (Qm = tm) || void 0 === Qm ? void 0 : Qm.scale);
-             if (tm = ym, em)
-               for (const am of Jm) am()
-           }
+               function vU(...UU) {
+                 return UU[Xp[12]] = Xp[14], UU[Xp[1]] >>> UU[Xp[2]] | UU[Xp[1]] << Xp[130] - UU[Xp[2]]
+               }
```

#### 738. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22150-L22152` → after: `L83561-L83583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83561-L83583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83561-L83583) · [Before (L22150-L22152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22150-L22152)

```diff
-           function om() {
-             window.clearTimeout(Am), Am = window.setTimeout(km, Pm)
-           }
+               function AU(...UU) {
+                 return UU[Xp[12]] = Xp[14], UU[Xp[1]] >>> UU[Xp[2]]
+               }
+ 
+               function nU(...UU) {
+                 return UU[Xp[12]] = Xp[28], UU[Xp[1]] & UU[Xp[2]] ^ ~UU[Xp[1]] & UU[Xp[14]]
+               }
+ 
+               function MU(...UU) {
+                 return UU[Xp[12]] = Xp[28], UU[Xp[1]] & UU[Xp[2]] ^ UU[Xp[1]] & UU[Xp[14]] ^ UU[Xp[2]] & UU[Xp[14]]
+               }
+ 
+               function KU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[14]) ^ vU(UU[Xp[1]], Xp[32]) ^ vU(UU[Xp[1]], 22)
+               }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 739. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22154-L22160` → after: `L83585-L83587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83585-L83587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83585-L83587) · [Before (L22154-L22160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22154-L22160)

```diff
-           function Sm() {
-             "function" === typeof window.matchMedia && window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change", (() => {
-               om(), Sm()
-             }), {
-               once: !0
-             })
-           }
+               function rU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[112]) ^ vU(UU[Xp[1]], Xp[131]) ^ AU(UU[Xp[1]], Xp[88])
+               }
```

#### 740. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22162-L22164` → after: `L83589-L83596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83589-L83596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83589-L83596) · [Before (L22162-L22164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22162-L22164)

```diff
-           function Tm() {
-             Zm || (Zm = !0, km(), window.addEventListener("resize", om), Sm())
-           }
+               function TU(...pU) {
+                 var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, CU;
+                 for (np(pU[Xp[12]] = Xp[14], pU[Xp[134]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[-Xp[135]] = new Array(Xp[133])), np(pU[Xp[1]][pU[Xp[2]] >> Xp[57]] |= Xp[61] << Xp[75] - pU[Xp[2]] % Xp[130], … [truncated]
+                   for (np(aU = pU[Xp[134]][Xp[1]], EU = pU[Xp[134]][Xp[2]], cU = pU[Xp[134]][Xp[14]], XU = pU[Xp[134]][Xp[28]], dU = pU[Xp[134]][Xp[41]], HU = pU[Xp[134]][Xp[57]], sU = pU[Xp[134]][Xp[22]], hU = pU[Xp[134]][Xp[7]]), vU = Xp[1]; vU < Xp[133]; vU++) np(vU < Xp[114]  … [truncated]
+                   np(pU[Xp[134]][Xp[1]] = fU(aU, pU[Xp[134]][Xp[1]]), pU[Xp[134]][Xp[2]] = fU(EU, pU[Xp[134]][Xp[2]]), pU[Xp[134]][Xp[14]] = fU(cU, pU[Xp[134]][Xp[14]]), pU[Xp[134]][Xp[28]] = fU(XU, pU[Xp[134]][Xp[28]]), pU[Xp[134]][Xp[41]] = fU(dU, pU[Xp[134]][Xp[41]]), pU[Xp[13 … [truncated]
+                 }
+                 return pU[Xp[134]]
+               }
```

#### 741. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22166-L22169` → after: `L83598-L83632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83598-L83632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83598-L83632) · [Before (L22166-L22169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22166-L22169)

```diff
-           function rm(mm) {
-             return Tm(), Jm.add(mm), () => {
-               Jm.delete(mm)
-             }
+               function fU(...UU) {
+                 return np(UU[Xp[12]] = Xp[14], UU[Xp[14]] = (UU[Xp[1]] & Xp[127]) + (UU[Xp[2]] & Xp[127]), UU[Xp[28]] = (UU[Xp[1]] >> Xp[114]) + (UU[Xp[2]] >> Xp[114]) + (UU[Xp[14]] >> Xp[114])), UU[Xp[28]] << Xp[114] | UU[Xp[14]] & Xp[127]
+               }
+               return np(UU[Xp[12]] = Xp[1], UU[-Xp[113]] = Xp[1], UU[Xp[2]] = ""), UU[-Xp[132]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16 … [truncated]
+                 hex: function(...UU) {
+                   return UU[Xp[12]] = Xp[2], XU(EU(sU(UU[Xp[1]])))
+                 },
+                 b64: pU,
+                 any: aU,
+                 hex_hmac: function(...UU) {
+                   return UU[Xp[12]] = Xp[14], XU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])))
+                 },
+                 b64_hmac: pU,
+                 any_hmac: aU
+               }
+             }(), console.log(UU[Xp[5]]))
+ ... (19 more added lines; see GitHub link above)
```

#### 742. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22171-L22174` → after: `L83634-L83730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83634-L83730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83634-L83730) · [Before (L22171-L22174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22171-L22174)

```diff
- 
-           function dm() {
-             var mm;
-             return null === (mm = tm) || void 0 === mm ? void 0 : mm.scale
+           return dU > -Xp[2] && EU.push((cU | dU << XU) & Xp[11]), sp(EU)
+         }
+         UU[Xp[12]] = Xp[1],
+           function(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }(189) in Dp && function(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[-Xp[2]] = function(...pU) {
+               return np(pU[Xp[12]] = Xp[14], pU[-Xp[136]] = [], pU[-Xp[137]] = pU[Xp[1]].length, pU[Xp[1]].sort(((UU, pU) => UU - pU)), UU[Xp[2]](pU[-Xp[136]], [], Xp[1], pU[-Xp[137]], pU[Xp[1]], pU[Xp[2]])), pU[-Xp[136]]
+             }, UU[Xp[2]] = function(...pU) {
+               if (np(pU[Xp[12]] = Xp[22], pU[Xp[5]] = Xp[138]), !(pU[Xp[57]] < Xp[1])) {
+                 if (pU[Xp[57]] === Xp[1]) return pU[Xp[1]].push(pU[Xp[2]]);
+                 for (pU[Xp[20]] = pU[Xp[14]]; pU[Xp[20]] < pU[Xp[28]] && !(pU[Xp[41]][pU[Xp[20]]] > pU[Xp[57]]); pU[Xp[20]]++) pU[Xp[20]] > pU[Xp[14]] && pU[Xp[41]][pU[Xp[20]]] === pU[Xp[41]][pU[Xp[20]] - Xp[2]] || np(pU[Xp[5]] = Array.from(pU[Xp[2]]), pU[Xp[5]].push(pU[Xp[41]][p … [truncated]
+               }
+             }, console.log(UU[-Xp[2]]))
+           }()
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 743. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22177-L22181` → after: `L83733-L83742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83733-L83742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83733-L83742) · [Before (L22177-L22181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22177-L22181)

```diff
-           function sm() {
-             var mm;
-             const xm = Om();
-             return null !== (mm = dm()) && void 0 !== mm ? mm : xm.devicePixelRatio / um(xm, nm(), (0, am.getOperatingSystem)(), (0, am.isBlink)())
-           }
+           function cU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }
+           return aU === await UU() ? cU(Xp[100]) + "l)" : ""
+         })(), Xp[145]
+       }), np(Ep = Object[Hp(Xp[92])](Xp[138]), cp = void 0), (() => {
+         [][Xp[12]] = Xp[1];
+         const UU = Xp[98];
+         np(wU = function(...pU) {
+           var aU;
```

#### 744. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22183-L22186` → after: `L83744-L83754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83744-L83754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83744-L83754) · [Before (L22183-L22186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22183-L22186)

```diff
-           function Gm() {
-             const mm = Om(),
-               xm = dm();
-             return void 0 !== xm ? mm.devicePixelRatio / xm : um(mm, nm(), (0, am.getOperatingSystem)(), (0, am.isBlink)())
+           function EU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '%}#TPFbR8+HIlZYoG[Dg1L{:/;tc9Awj^|BJ0OQi*W`<dM~pS6]UvKuV?ah_2x"@X4E&N!7en$5(.rsyk=m,>q3zC)f', UU[Xp[139]] = "" + (UU[Xp[1]] || ""), UU[-Xp[141]] = UU[Xp[139]].length, UU[Xp[41]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1], UU[ … [truncated]
+               if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[139]][UU[Xp[140]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                 else {
+                   np(UU[Xp[7]] += UU[Xp[39]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[Xp[41]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                   } while (UU[Xp[22]] > Xp[7]);
+                   UU[Xp[7]] = -Xp[2]
+                 } return UU[Xp[7]] > -Xp[2] && UU[Xp[41]].push((UU[Xp[16]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[41]])
```

#### 745. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22189-L22213` → after: `L83757-L83802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83757-L83802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83757-L83802) · [Before (L22189-L22213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22189-L22213)

```diff
-           function fm() {
-             const mm = Om();
-             return Math.min(mm.screenWidth, mm.screenHeight) * sm()
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => am,
-             g: () => Om,
-             h: () => Xm,
-             j: () => nm
-           });
-           const am = {
-               iphone: [
-                 ["iphone_2_3gb", ["375x667@2", "375x667@3", "414x736@3", "320x568@2"]],
-                 ["iphone_3_4gb", ["375x812@3", "375x812@2", "320x693@3", "414x896@2", "414x896@3"]],
-                 ["iphone_4gb_up", ["390x844@3", "428x926@3", "393x852@3", "430x932@3", "402x874@3", "440x956@3", "420x912@3"]]
- ... (9 more removed lines; see GitHub link above)
+           function cU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }
+           return Hp(190) + Xp[27] in Dp && function(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[Xp[106]] = function(...UU) {
+               for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = UU[Xp[1]].length, UU[Xp[20]] = [], UU[Xp[28]] = Xp[1], UU[-Xp[142]] = Xp[1], UU[Xp[1]].sort(((UU, pU) => UU - pU))), UU[Xp[16]] = Xp[1]; UU[Xp[16]] < UU[Xp[5]]; UU[Xp[16]]++)
+                 if (!(UU[Xp[16]] > Xp[1] && UU[Xp[1]][UU[Xp[16]]] === UU[Xp[1]][UU[Xp[16]] - Xp[2]]))
+                   for (np(UU[Xp[28]] = UU[Xp[16]] + Xp[2], UU[-Xp[142]] = UU[Xp[5]] - Xp[2]); UU[Xp[28]] < UU[-Xp[142]];)
+                     if (UU[Xp[1]][UU[Xp[16]]] + UU[Xp[1]][UU[Xp[28]]] + UU[Xp[1]][UU[-Xp[142]]] < Xp[1]) UU[Xp[28]]++;
+                     else if (UU[Xp[1]][UU[Xp[16]]] + UU[Xp[1]][UU[Xp[28]]] + UU[Xp[1]][UU[-Xp[142]]] > Xp[1]) UU[-Xp[142]]--;
+               else {
+                 for (UU[Xp[20]].push([UU[Xp[1]][UU[Xp[16]]], UU[Xp[1]][UU[Xp[28]]], UU[Xp[1]][UU[-Xp[142]]]]); UU[Xp[28]] < UU[-Xp[142]] && UU[Xp[1]][UU[Xp[28]]] === UU[Xp[1]][UU[Xp[28]] + Xp[2]];) UU[Xp[28]]++;
+                 for (; UU[Xp[28]] < UU[-Xp[142]] && UU[Xp[1]][UU[-Xp[142]]] === UU[Xp[1]][UU[-Xp[142]] - Xp[2]];) UU[-Xp[142]]--;
+                 np(UU[Xp[28]]++, UU[-Xp[142]]--)
+               }
+               return UU[Xp[20]]
+ ... (30 more added lines; see GitHub link above)
```

#### 746. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22215-L22222` → after: `L83804-L83806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83804-L83806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83804-L83806) · [Before (L22215-L22222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22215-L22222)

```diff
-           function nm(mm, xm, Qm) {
-             return `${Math.min(mm,xm)}x${Math.max(mm,xm)}@${Qm}`
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm
-           });
-           var am = Qm(972);
+                 function aU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
```

#### 747. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22224-L22230` → after: `L83808-L83813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83808-L83813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83808-L83813) · [Before (L22224-L22230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22224-L22230)

```diff
-           function Xm() {
-             return 148 === (0, am.d)(navigator.userAgent)
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           function am(mm) {
-             return mm.includes("Firefox/")
-           }
+                 function EU(...UU) {
+                   UU[Xp[12]] = Xp[2];
+                   const pU = {};
+                   for (let aU of UU[Xp[1]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + Xp[2] || Xp[2];
+                   return pU
+                 }
```

#### 748. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22232-L22257` → after: `L83815-L83822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83815-L83822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83815-L83822) · [Before (L22232-L22257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22232-L22257)

```diff
-           function Xm(mm) {
-             const xm = /(?:^|[\s(;])Firefox\/(\d{1,4})(?!\d)/.exec(mm);
-             return null === xm ? null : Number(xm[1])
-           }
-           Qm.d(xm, {
-             d: () => Xm,
-             e: () => am
-           })
-         }, , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => um,
-             d: () => bm,
-             h: () => Vm,
-             k: () => Pm
-           });
-           var am = Qm(814),
- ... (10 more removed lines; see GitHub link above)
+                 function cU(...UU) {
+                   UU[Xp[12]] = Xp[14];
+                   const pU = buildCharMap(UU[Xp[1]]),
+                     aU = buildCharMap(UU[Xp[2]]);
+                   for (let EU in pU)
+                     if (pU[EU] !== aU[EU]) return Xp[42];
+                   return Object.keys(pU).length !== Object.keys(aU).length ? Xp[42] : Xp[145]
+                 }
```

#### 749. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22259-L22279` → after: `L83824-L83826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83824-L83826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83824-L83826) · [Before (L22259-L22279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22259-L22279)

```diff
-           function bm() {
-             Km ??= function() {
-               if ("chrome_os" !== (0, Xm.getOperatingSystem)() || "undefined" === typeof Worker || "undefined" === typeof WebAssembly) return Promise.resolve();
-               let mm, xm = null;
-               try {
-                 xm = URL.createObjectURL(new Blob([cm], {
-                   type: "text/javascript"
-                 })), mm = new Worker(xm)
-               } catch {
-                 return null !== xm && URL.revokeObjectURL(xm), Promise.resolve()
-               }
-               const Qm = xm;
-               return new Promise((xm => {
-                 ym = am => {
-                   ym = null, mm.terminate(), URL.revokeObjectURL(Qm), em = am, am > 0 && (Fm = Dm(), Om.f.setItem(Ym, [am, ...Fm].slice(0, 2))), xm()
-                 }, mm.onmessage = mm => {
- ... (5 more removed lines; see GitHub link above)
+                 function XU(...UU) {
+                   UU[Xp[12]] = Xp[2];
+                   return dU(UU[Xp[1]]) !== 1 / 0
```

#### 750. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22285-L22287` → after: `L83829-L83856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83829-L83856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83829-L83856) · [Before (L22285-L22287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22285-L22287)

```diff
-           function Vm() {
-             return em
-           }
+                 function dU(...UU) {
+                   if (UU[Xp[12]] = Xp[2], !UU[Xp[1]]) return -Xp[2];
+                   const pU = dU(UU[Xp[1]].left),
+                     aU = dU(UU[Xp[1]].right),
+                     EU = Math.abs(pU - aU);
+                   if (pU === 1 / 0 || aU === 1 / 0 || EU > Xp[2]) return 1 / 0;
+                   return Math.max(pU, aU) + Xp[2]
+                 }
+                 UU[Xp[12]] = Xp[1], window[aU(193) + aU(194) + aU(195) + "_"] = {
+                   buildCharacterMap: EU,
+                   isAnagrams: cU,
+                   isBalanced: XU,
+                   getHeightBalanced: dU
+                 }
+               }(), UU
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 751. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22289-L22291` → after: `L83858-L83868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83858-L83868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83858-L83868) · [Before (L22289-L22291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22289-L22291)

```diff
-           function Dm() {
-             const mm = Om.f.getItem(Ym);
-             return Array.isArray(mm) ? mm.filter((mm => "number" === typeof mm && mm > 0)).slice(0, 2) : []
+           function EU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[148]] = 's7JW<wgA:K(DPa|=5j6U]cfQ0?2ndZv9iEOotz1p*r_y^kLx/R{B`.%Y3Gm,uVHT+4e#8hbFI[CMS~NX}&)!>@"ql$;', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[14]].length, UU[Xp[10]] = [], UU[-Xp[150]] = Xp[1], UU[Xp[22]] = Xp[1], UU[ … [truncated]
+               if (UU[Xp[39]] = UU[Xp[148]].indexOf(UU[Xp[14]][UU[-Xp[147]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[-Xp[149]] < Xp[1]) UU[-Xp[149]] = UU[Xp[39]];
+                 else {
+                   np(UU[-Xp[149]] += UU[Xp[39]] * Xp[29], UU[-Xp[150]] |= UU[-Xp[149]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[149]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[Xp[10]].push(UU[-Xp[150]] & Xp[11]), UU[-Xp[150]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                   } while (UU[Xp[22]] > Xp[7]);
+                   UU[-Xp[149]] = -Xp[2]
+                 } return UU[-Xp[149]] > -Xp[2] && UU[Xp[10]].push((UU[-Xp[150]] | UU[-Xp[149]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
```

#### 752. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22294-L22297` → after: `L83899-L83918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83899-L83918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83899-L83918) · [Before (L22294-L22297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22294-L22297)

```diff
-           function um() {
-             const mm = em > 0 ? [em, ...Fm.slice(0, 1)] : Dm(),
-               xm = Math.max(0, ...mm);
-             return xm > 0 && xm <= gm
+         function fa() {
+           const UU = ["mtKXnJmZnu1crMPvra", "nfP0wMzVDa", "mtfhDNL6tLG", "ndLQyLnsAMG", "mZK1mJi2mZzzCMXLEw8", "mtbeCvbIsMO", "mJiZnJa1mNLKDuHrsq", "ntKWnJG1meftr3LbDq", "nZC4ntyWs2DUuxfJ", "ndq5nZrqCKfICem", "odu3nteXowzbEuHUwq", "oeznr1LPzW"];
+           return (fa = function() {
+             return UU
+           })()
+         }(function(UU) {
+           const pU = 289,
+             aU = 295,
+             EU = 293,
+             cU = 297,
+             XU = 296,
+             dU = 288,
+             HU = 290,
+             sU = Ta,
+             hU = UU();
+           for (;;) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 753. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22299` → after: `L83920-L83923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83920-L83923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83920-L83923) · [Before (L22299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22299)

```diff
-           async function Pm() {
+         })(fa), (() => {
+           let UU = navigator.productSub,
+             pU = !1;
+           setInterval((() => {
```

#### 754. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22301-L22312` → after: `L83925-L84139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R83925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L83925-L84139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L83925-L84139) · [Before (L22301-L22312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22301-L22312)

```diff
-             let xm;
-             Km ??= Promise.resolve(), await Promise.race([Km, new Promise((mm => {
-               xm = setTimeout(mm, nm)
-             }))]), clearTimeout(xm), null === (mm = ym) || void 0 === mm || mm(0)
-           }
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm,
-             e: () => Om
-           });
-           var am = Qm(32);
-           const Xm = "antiAliasing";
+             (null === (aU = window) || void 0 === aU ? void 0 : aU[(0, hU.caesarCipher)(":apju8e6m>h", -5)]) !== uU.o && !pU && (Mp(XU.Ib, {
+               wd: 0,
+               Od: !0,
+               UH: 7
+             }), pU = !0), navigator.productSub !== UU && !pU && (Mp(XU.Ib, {
+               wd: 0,
+               Od: !0,
+               UH: 12
+             }), pU = !0)
+           }), 13532)
+         })()
+       }
+       let Mp, Kp, Vp, bp = 0;
+       const Cp = new class {
+         constructor(UU) {
+           this.deps = UU, this.enabled = !1, this.sent = [], this.sentStart = 0, this.agedOutThrough = -1, this.held = [], this.holdingUntilMs = 0, this.awaitingReceivedCount = !1, this.historyLost = !1, this.abandonedBefore = -1, this.replay = null, this.replayEnded = !1, this.d … [truncated]
+ ... (199 more added lines; see GitHub link above)
```

#### 755. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22314-L22345` → after: `L84141-L84158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84141-L84158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84141-L84158) · [Before (L22314-L22345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22314-L22345)

```diff
-           function Om() {
-             return null === am.f.getItem(Xm) || null === am.f.getItem("pixelScale")
-           }
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             A: () => hm,
-             B: () => km,
-             E: () => rm,
-             I: () => Nm,
-             M: () => fm,
-             c: () => Tm,
-             f: () => em,
-             i: () => Vm,
-             k: () => Im,
-             l: () => om,
-             n: () => Gm,
- ... (16 more removed lines; see GitHub link above)
+               function aU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
+               return aU(xp[59]) + "U" in Lp && (module.exports = async (UU = () => {
+                 throw new Error(aU(xp[33]))
+               }) => {
+                 function pU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'u7_"*v%.y|><$ERlHc=}:NhnfKoWT@3wz`^)b5CxX1JM,d!]mQa&6sIpkPYegFtZBrD{2+(U4i~j0AG?/SL8;O[q9V#', UU[-xp[47]] = "" + (UU[xp[2]] || ""), UU[xp[48]] = UU[-xp[47]].length, UU[-xp[51]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], … [truncated]
+                     if (UU[-xp[49]] = UU[xp[0]].indexOf(UU[-xp[47]][UU[xp[10]]]), UU[-xp[49]] !== -xp[0])
+                       if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[-xp[49]];
+                       else {
+                         ip(UU[xp[32]] += UU[-xp[49]] * xp[33], UU[xp[7]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[-xp[51]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                         } while (UU[xp[50]] > xp[6]);
+                         UU[xp[32]] = -xp[0]
+ ... (2 more added lines; see GitHub link above)
```

#### 756. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22347-L22349` → after: `L84160-L84180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84160-L84180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84160-L84180) · [Before (L22347-L22349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22347-L22349)

```diff
-           function Vm() {
-             return `${(0,gm.getBrowserName)()} ${String((0,gm.getBrowserVersion)()).split(".")[0]}`
-           }
+                 function EU(UU) {
+                   return typeof rp[UU] === xp[17] ? rp[UU] = pU(Tp[UU]) : rp[UU]
+                 }
+                 const cU = new Set(process.argv.slice(xp[14]));
+                 if (!cU.has(EU(92))) {
+                   if (cU.size !== xp[0]) return xp[52];
+                   if (!cU.has(xp[104])) return xp[52]
+                 }
+                 return await (async (pU, aU) => {
+                   function EU(...UU) {
+                     for (ip(UU[xp[12]] = xp[0], UU[xp[54]] = 'rDgx}F,b]A^u$Ztyvj*9iYJ"d!M1z)/K{8`7;wf#&3W@5mE4P_:[?pB~U+>N<2I(s|%n6.=0CoHQaSkhXOVlTGLRcqe', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[53]] = UU[xp[14]].length, UU[xp[40]] = [], UU[xp[56]] = xp[2], UU[xp[57]] = xp[2] … [truncated]
+                       if (UU[xp[55]] = UU[xp[54]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[xp[55]] !== -xp[0])
+                         if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[55]];
+                         else {
+                           ip(UU[xp[6]] += UU[xp[55]] * xp[33], UU[xp[56]] |= UU[xp[6]] << UU[xp[57]], UU[xp[57]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                           do {
+ ... (5 more added lines; see GitHub link above)
```

#### 757. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22351-L22359` → after: `L84182-L84189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84182-L84189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84182-L84189) · [Before (L22351-L22359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22351-L22359)

```diff
-           function Dm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cm.f.getItem(Xm.Wc);
-             if (null === mm) return null;
-             if ("object" === typeof mm && mm.browser === Vm()) {
-               let xm = mm;
-               if (void 0 === xm.at && (xm = {
-                   ...xm,
-                   at: Date.now()
-                 }, cm.f.setItem(Xm.Wc, xm)), Date.now() - xm.at < Om.d) return xm
+                   function cU(...UU) {
+                     return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                   }
+                   return aU === await UU() ? cU(xp[105]) + xp[107] : ""
+                 })(), xp[64]
+               }), ip([
+                 [UU[xp[4]], UU[-xp[58]]], UU[xp[14]]
+               ] = Zp, UU[-xp[58]] = (xp[2], DU.Y)(UU[-xp[58]])), (xp[2], XU.C)(UU[xp[4]]) ? (xp[2], XU[xp[76]])(UU[xp[4]], UU[-xp[58]]) : UU[-xp[58]]
```

#### 758. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22361-L22378` → after: `L84191-L84202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84191-L84202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84191-L84202) · [Before (L22361-L22378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22361-L22378)

```diff
-             return cm.f.removeItem(Xm.Wc), Pm(["hidden", "visible"]), null
-           }
- 
-           function um(mm, xm) {
-             var Qm, am;
-             const Xm = null !== (Qm = cm.f.getItem(Fm)) && void 0 !== Qm ? Qm : {};
-             cm.f.setItem(Fm, {
-               ...Xm,
-               [mm]: (null !== (am = Xm[mm]) && void 0 !== am ? am : 0) + xm
-             })
-           }
- 
-           function Pm(mm) {
-             var xm;
-             const Qm = null !== (xm = cm.f.getItem(Fm)) && void 0 !== xm ? xm : {},
-               am = {};
- ... (2 more removed lines; see GitHub link above)
+           }), pU === dU(96) + dU(xp[21])) {
+           function vU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = 'q(fyCmDl|LFzO<}T,rNAu?ke!JK5hdP*g>ipo8H[&vtS=RQ%~]b2;ZY#cU:x1@^.$sX+GnjW`9M{VEI76/B3_4w")a0', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[60]] = UU[xp[28]].length, UU[xp[40]] = [], UU[xp[61]] = xp[2], UU[xp[50]] = xp[2], UU[xp … [truncated]
+               if (UU[xp[26]] = UU[xp[30]].indexOf(UU[xp[28]][UU[xp[59]]]), UU[xp[26]] !== -xp[0])
+                 if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                 else {
+                   ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[xp[61]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(UU[xp[40]].push(UU[xp[61]] & xp[11]), UU[xp[61]] >>= xp[10], UU[xp[50]] -= xp[10])
+                   } while (UU[xp[50]] > xp[6]);
+                   UU[xp[32]] = -xp[0]
+                 } return UU[xp[32]] > -xp[0] && UU[xp[40]].push((UU[xp[61]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
```

#### 759. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22381-L22383` → after: `L84205-L84206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84205-L84206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84205-L84206) · [Before (L22381-L22383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22381-L22383)

```diff
-           function tm(mm) {
-             var xm;
-             return null !== (xm = mm.holdStep) && void 0 !== xm ? xm : 1
+           function AU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = vU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 760. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22386-L22387` → after: `L84209-L84253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84209-L84253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84209-L84253) · [Before (L22386-L22387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22386-L22387)

```diff
-           function Jm(mm, xm) {
-             return "ios" === (0, gm.getOperatingSystem)() ? xm - mm.at < Om.d : xm - mm.at < Om.f[tm(mm) - 1]
+           function nU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[63]] = 'ePhxiJAK7&1@w*=a|zprj]W)6FIYovD$NQB^4+,t.u(:5s#U%dfCL9b!"[2ZH>;k~yc/8V?}E`q{G0_3lm<gSnRTOMX', UU[xp[57]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[57]].length, UU[xp[40]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], UU[xp[ … [truncated]
+                 if (UU[xp[44]] = UU[xp[63]].indexOf(UU[xp[57]][UU[xp[62]]]), UU[xp[44]] !== -xp[0])
+                   if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[44]];
+                   else {
+                     ip(UU[xp[6]] += UU[xp[44]] * xp[33], UU[xp[7]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[40]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[6]] = -xp[0]
+                   } return UU[xp[6]] > -xp[0] && UU[xp[40]].push((UU[xp[7]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
+             }
+             UU[xp[12]] = xp[2];
+             const aU = require("path"),
+               {
+ ... (29 more added lines; see GitHub link above)
```

#### 761. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22393-L22398` → after: `L84256-L84257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84256-L84257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84256-L84257) · [Before (L22393-L22398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22393-L22398)

```diff
-           function om() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-               xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-             const Qm = (0, Ym.g)(),
-               am = null !== Qm && (xm - Qm < bm || null !== mm && Qm > mm);
-             return document.hidden || am ? "hidden" : "visible"
+           function KU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = MU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 762. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22401-L22418` → after: `L84260-L84273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84260-L84273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84260-L84273) · [Before (L22401-L22418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22401-L22418)

```diff
-           function Sm(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const am = cm.f.setItem(Xm.Wc, function(mm, xm, Qm) {
-               var am, Xm;
-               let gm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-                 Ym = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-               const cm = null !== mm && Qm - mm.at < nm.e ? (null !== (am = mm.losses) && void 0 !== am ? am : 1) + 1 : 1,
-                 Km = null === mm ? 0 : tm(mm),
-                 ym = null !== mm && Jm(mm, Qm),
-                 em = gm ? Om.f.length : ym ? Km : Math.min(Km + 1, Om.f.length);
-               return {
-                 browser: Vm(),
-                 at: Qm,
-                 firstPage: null === mm ? xm : null !== (Xm = mm.firstPage) && void 0 !== Xm ? Xm : "visible",
-                 losses: cm,
- ... (2 more removed lines; see GitHub link above)
+           function VU(...UU) {
+             function pU(UU) {
+               var pU, aU, EU, cU, XU, dU, HU;
+               for (ip(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xp[2], XU = xp[2], dU = -xp[0]), HU = xp[2]; HU < aU; HU++) {
+                 var sU = '#4%<!KE>/}1V(.=Fu|$S*~Ukm285ZBiXeAD&3Gv0jT6czW+t:]{QLIo)f"C^,Pqgr9;bhY_aNlw[s@Jxd7H?RMnpyO`'.indexOf(pU[HU]);
+                 if (sU !== -xp[0])
+                   if (dU < xp[2]) dU = sU;
+                   else {
+                     ip(dU += sU * xp[33], cU |= dU << XU, XU += (dU & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(EU.push(cU & xp[11]), cU >>= xp[10], XU -= xp[10])
+                     } while (XU > xp[6]);
+                     dU = -xp[0]
+                   }
```

#### 763. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22420-L22436` → after: `L84275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84275) · [Before (L22420-L22436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22420-L22436)

```diff
-             }(Dm(), mm, Date.now(), xm, Qm));
-             return um(mm, 1), am
-           }
-           const Tm = 12e4;
-           const rm = new class {
-             constructor(mm) {
-               let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-               this.countRestored = mm, this.now = xm, this.pending = 0, this.counted = 0, this.firstLossAtMs = null, this.reloading = !1, this.inPageListener = () => {}
-             }
-             lost() {
-               this.pending++, this.firstLossAtMs ??= this.now(), this.inPageListener()
-             }
-             onInPageChange(mm) {
-               this.inPageListener = mm
-             }
-             inPage() {
- ... (1 more removed lines; see GitHub link above)
+               return dU > -xp[0] && EU.push((cU | dU << XU) & xp[11]), Yp(EU)
```

#### 764. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22438-L22445` → after: `L84277-L84279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84277-L84279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84277-L84279) · [Before (L22438-L22445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22438-L22445)

```diff
-             drew() {
-               this.count(this.pending)
-             }
-             reloaded(mm, xm) {
-               return this.reloading = !0, this.count(null === mm ? this.pending : Math.max(0, mm - (xm ? 1 : 0) - this.counted)), this.inPageListener(), xm && null !== mm && mm >= 2 && null !== this.firstLossAtMs && this.now() - this.firstLossAtMs <= Tm
-             }
-             count(mm) {
-               mm > 0 && (this.countRestored(mm), this.counted += mm), this.pending = 0
+ 
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 765. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22451-L22452` → after: `L84282-L84309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84282-L84309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84282-L84309) · [Before (L22451-L22452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22451-L22452)

```diff
-           function dm(mm) {
-             return `${mm.vendor}/${mm.architecture}`
+             function EU(...UU) {
+               if (UU[xp[12]] = xp[0], !UU[xp[2]]) return -xp[0];
+               const pU = EU(UU[xp[2]].left),
+                 aU = EU(UU[xp[2]].right),
+                 cU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || cU > xp[0]) return 1 / 0;
+               return Math.max(pU, aU) + xp[0]
+             }
+             UU[xp[12]] = xp[2], window[KU(104) + aU(105) + aU(106) + xp[103]] = {
+               buildCharacterMap: function(...UU) {
+                 UU[xp[12]] = xp[0];
+                 const pU = {};
+                 for (let aU of UU[xp[2]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + xp[0] || xp[0];
+                 return pU
+               },
+               isAnagrams: function(...UU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 766. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22455-L22457` → after: `L84312-L84371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84312-L84371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84312-L84371) · [Before (L22455-L22457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22455-L22457)

```diff
-           function sm() {
-             const mm = cm.f.getItem(ym.Y);
-             return null !== mm && mm.browser === Vm() && Array.isArray(mm.adapters) ? mm.adapters : []
+           function bU(...pU) {
+             var aU;
+             if (pU[xp[12]] = xp[2], KU(xp[137]) + "4" in Lp && function(...UU) {
+                 var pU;
+                 ip(UU[xp[12]] = xp[2], pU = function(...UU) {
+                   ip(UU[xp[12]] = xp[0], this.capacity = UU[xp[2]], this.length = xp[2], this.map = {}, this.head = xp[42], this.tail = xp[42])
+                 }, pU.prototype.get = function(...UU) {
+                   var pU;
+                   return ip(UU[xp[12]] = xp[0], pU = this.map[UU[xp[2]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -xp[0]
+                 }, pU.prototype.put = function(...UU) {
+                   ip(UU[xp[12]] = xp[14], this.map[UU[xp[2]]] ? (this.remove(this.map[UU[xp[2]]]), this.insert(UU[xp[2]], UU[xp[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[xp[2]], UU[xp[0]])) : (this.insert(UU[xp[2]], UU[xp[0]]), this.length++) … [truncated]
+                 }, pU.prototype.remove = function(...UU) {
+                   ip(UU[xp[12]] = xp[0], UU[xp[30]] = UU[xp[2]].prev, UU[xp[14]] = UU[xp[2]].next), UU[xp[14]] && (UU[xp[14]].prev = UU[xp[30]]), UU[xp[30]] && (UU[xp[30]].next = UU[xp[14]]), this.head === UU[xp[2]] && (this.head = UU[xp[14]]), this.tail === UU[xp[2]] && (this.ta … [truncated]
+                 }, pU.prototype.insert = function(...UU) {
+                   ip(UU[xp[12]] = xp[14], UU[xp[14]] = new List(UU[xp[2]], UU[xp[0]]), this.tail ? (this.tail.next = UU[xp[14]], UU[xp[14]].prev = this.tail, this.tail = UU[xp[14]]) : (this.tail = UU[xp[14]], this.head = UU[xp[14]]), this.map[UU[xp[2]]] = UU[xp[14]])
+                 }, console.log(pU))
+ ... (44 more added lines; see GitHub link above)
```

#### 767. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22460-L22469` → after: `L84374-L84375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84374-L84375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84374-L84375) · [Before (L22460-L22469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22460-L22469)

```diff
-           function Gm(mm, xm, Qm, am) {
-             const Xm = rm.reloaded(xm, Qm) && "visible" === om((0, Ym.h)());
-             return !(null === mm || !Xm && !am) && (function(mm) {
-               const xm = sm(),
-                 Qm = dm(mm);
-               xm.includes(Qm) || cm.f.setItem(ym.Y, {
-                 browser: Vm(),
-                 adapters: [...xm, Qm]
-               })
-             }(mm), !0)
+           function rU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = CU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 768. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22472-L22474` → after: `L84378-L84390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84378-L84390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84378-L84390) · [Before (L22472-L22474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22472-L22474)

```diff
-           function fm(mm) {
-             return sm().includes(dm(mm))
-           }
+           function TU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[-xp[69]] = '"ld/:)4{wXxWgi_m}J9Y`Rh7b=L$>|BfAz&j1%,D*cnQ([M!yq@;6N.IpVPvuKG5F+UsZ3e<0r^8T#O]ES?2t~HkaoC', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[14]].length, UU[xp[70]] = [], UU[-xp[29]] = xp[2], UU[xp[8]] = xp[2], UU[x … [truncated]
+                 if (UU[xp[26]] = UU[-xp[69]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[-xp[29]] |= UU[xp[32]] << UU[xp[8]], UU[xp[8]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[70]].push(UU[-xp[29]] & xp[11]), UU[-xp[29]] >>= xp[10], UU[xp[8]] -= xp[10])
+                     } while (UU[xp[8]] > xp[6]);
+                     UU[xp[32]] = -xp[0]
+                   } return UU[xp[32]] > -xp[0] && UU[xp[70]].push((UU[-xp[29]] | UU[xp[32]] << UU[xp[8]]) & xp[11]), Yp(UU[xp[70]])
+             }
```

#### 769. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22476-L22477` → after: `L84392-L84395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84392-L84395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84392-L84395) · [Before (L22476-L22477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22476-L22477)

```diff
-           function hm() {
-             return null !== Um() || "loss" === (0, Km.p)()
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+             UU[xp[12]] = xp[2], ip(UU[xp[71]] = aU(110) + aU(111) + aU(112), UU[xp[0]] = aU(xp[80]) + aU(xp[57]) + aU(xp[81]) + aU(xp[94]) + aU(117) + "?", UU[xp[14]] = aU(118) + aU(119) + aU(xp[98]) + aU(xp[87]) + aU(122), UU[xp[71]].match(UU[xp[0]] + UU[xp[14]]))
```

#### 770. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22479-L22482` → after: `L84397-L84407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84397-L84407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84397-L84407) · [Before (L22479-L22482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22479-L22482)

```diff
- 
-           function Um() {
-             const mm = Dm();
-             return null === mm ? null : Jm(mm, Date.now()) ? mm : null
+           rU(109) + "1" in Lp && TU(), sU = hU[UU]()
+         }
+         if (aU === dU(123) + dU(xp[132])) {
+           function fU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[-xp[73]] = xp[2], UU[xp[14]] = {}, UU[xp[4]] = xp[2], UU[-xp[33]] = xp[2], UU[xp[7]] = xp[2], UU[-xp[72]] = UU[xp[2]].length), UU[xp[32]] = xp[2]; UU[xp[32]] < UU[-xp[72]]; UU[xp[32]]++) {
+                 for (ip(UU[xp[14]] = {}, UU[xp[4]] = xp[2], UU[-xp[33]] = xp[0]), UU[xp[10]] = UU[xp[32]] + xp[0]; UU[xp[10]] < UU[-xp[72]]; UU[xp[10]]++) UU[xp[2]][UU[xp[32]]].x !== UU[xp[2]][UU[xp[10]]].x || UU[xp[2]][UU[xp[32]]].y !== UU[xp[2]][UU[xp[10]]].y ? (UU[xp[2]][UU[xp … [truncated]
+                 ip(UU[xp[4]] += UU[-xp[33]], UU[-xp[73]] = Math.max(UU[-xp[73]], UU[xp[4]]))
+               }
+               return UU[-xp[73]]
+             }, console.log(UU[xp[30]]))
```

#### 771. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22484-L22489` → after: `L84409-L84410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84409-L84410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84409-L84410) · [Before (L22484-L22489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22484-L22489)

```diff
- 
-           function Nm() {
-             var mm;
-             if ("loss" === (0, Km.p)()) return !0;
-             const xm = Um();
-             return null !== xm && ("ios" !== (0, gm.getOperatingSystem)() || (null !== (mm = xm.losses) && void 0 !== mm ? mm : 1) > 1)
+           return dU(125) + "O" in Lp && fU(), {
+             [dU(126) + dU(xp[74])]: sU
```

#### 772. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22491-L22497` → after: `L84412-L84423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84412-L84423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84412-L84423) · [Before (L22491-L22497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22491-L22497)

```diff
- 
-           function wm() {
-             const mm = Pm("none" === km ? ["restored"] : em);
-             return Object.fromEntries(em.map((xm => {
-               var Qm;
-               return [xm, null !== (Qm = mm[xm]) && void 0 !== Qm ? Qm : null]
-             })))
+         } {
+           function WU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = 'GOoETS6AgPLfBXhWFM(Quw;{)%32|krIVsbcZt:d`45~m&@Di1]^alK+$YnU!0J=eHpzNRy?8jq<vC97["x_./#,}*>', UU[-xp[75]] = "" + (UU[xp[2]] || ""), UU[xp[77]] = UU[-xp[75]].length, UU[xp[9]] = [], UU[xp[43]] = xp[2], UU[xp[50]] = xp[2], UU[xp … [truncated]
+               if (UU[-xp[78]] = UU[xp[30]].indexOf(UU[-xp[75]][UU[xp[76]]]), UU[-xp[78]] !== -xp[0])
+                 if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[-xp[78]];
+                 else {
+                   ip(UU[xp[32]] += UU[-xp[78]] * xp[33], UU[xp[43]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(UU[xp[9]].push(UU[xp[43]] & xp[11]), UU[xp[43]] >>= xp[10], UU[xp[50]] -= xp[10])
+                   } while (UU[xp[50]] > xp[6]);
+                   UU[xp[32]] = -xp[0]
+                 } return UU[xp[32]] > -xp[0] && UU[xp[9]].push((UU[xp[43]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[9]])
```

#### 773. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22500-L22501` → after: `L84426-L84427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84426-L84427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84426-L84427) · [Before (L22500-L22501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22500-L22501)

```diff
-           function Im() {
-             return null !== Dm()
+           function qU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = WU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 774. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22504-L22508` → after: `L84430-L84511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84430-L84511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84430-L84511) · [Before (L22504-L22508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22504-L22508)

```diff
-           function Em() {
-             return {
-               atLoad: Am,
-               now: cm.f.getItem(Xm.Wc),
-               unreported: cm.f.getItem(Fm)
+           function lU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...pU) {
+               return pU[xp[12]] = xp[14], UU[xp[28]]({}, pU[xp[2]], pU[xp[0]])
+             }, UU[xp[28]] = function(...pU) {
+               if (ip(pU[xp[12]] = xp[4], pU[xp[30]] = {}), pU[xp[2]][pU[xp[0]] + pU[xp[14]]] !== xp[18]) return pU[xp[2]][pU[xp[0]] + pU[xp[14]]];
+               if (pU[xp[0]] === pU[xp[14]]) return xp[64];
+               for (pU[xp[80]] = xp[2]; pU[xp[80]] < pU[xp[0]].length; pU[xp[80]]++) pU[xp[30]][pU[xp[0]][pU[xp[80]]]] === xp[18] && (pU[xp[30]][pU[xp[0]][pU[xp[80]]]] = xp[2]), pU[xp[30]][pU[xp[14]][pU[xp[80]]]] === xp[18] && (pU[xp[30]][pU[xp[14]][pU[xp[80]]]] = xp[2]), ip(pU[xp … [truncated]
+               for (pU[xp[77]] in pU[xp[30]])
+                 if (pU[xp[30]][pU[xp[77]]] !== xp[2]) return pU[xp[2]][pU[xp[0]] + pU[xp[14]]] = xp[52], xp[52];
+               for (pU[xp[81]] = xp[0]; pU[xp[81]] < pU[xp[0]].length; pU[xp[81]]++)
+                 if (UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(xp[2], pU[xp[81]]), pU[xp[14]].substr(xp[2], pU[xp[81]])) && UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(pU[xp[81]]), pU[xp[14]].substr(pU[xp[81]])) || UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(xp[2], pU[xp[81]]), pU[xp[14]].subs … [truncated]
+               return pU[xp[2]][pU[xp[0]] + pU[xp[14]]] = xp[52], xp[52]
+             }, console.log(UU[xp[30]]))
+           }
+           return qU(xp[79]) in Lp && lU(), sU
+         }
+ ... (66 more added lines; see GitHub link above)
```

#### 775. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22522-L22525` → after: `L84514-L84554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84514-L84554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84514-L84554) · [Before (L22522-L22525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22522-L22525)

```diff
-           function nm() {
-             Om || (Om = !0, document.addEventListener("visibilitychange", (() => {
-               am = performance.now()
-             })))
+             function EU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = aU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+ 
+             function cU(...UU) {
+               function pU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'CmrlFWKwdOXTBbGcLIjgofUZQvh9PA[E_2xyt&n.D#Jsu<"0=}1,>YV]i{4~N6k/q7@S^aRe(+p?5)H3$Mz!*`;%8:|', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[9]] = UU[xp[28]].length, UU[xp[40]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], UU[x … [truncated]
+                   if (UU[xp[26]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[76]]]), UU[xp[26]] !== -xp[0])
+                     if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[26]];
+                     else {
+                       ip(UU[xp[6]] += UU[xp[26]] * xp[33], UU[xp[7]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                       do {
+                         ip(UU[xp[40]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                       } while (UU[xp[50]] > xp[6]);
+                       UU[xp[6]] = -xp[0]
+                     } return UU[xp[6]] > -xp[0] && UU[xp[40]].push((UU[xp[7]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
+ ... (25 more added lines; see GitHub link above)
```

#### 776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22528-L22529` → after: `L84595-L84605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84595-L84605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84595-L84605) · [Before (L22528-L22529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22528-L22529)

```diff
-           function gm() {
-             return am
+           function hU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[5]] = '[e<X?3Cb:I~xUN#/4HSVp,t$&ZBmja7;=YFTEdG@oJ6`"QziLD^c9nwh%sAR8v>!gMfy.K(P5*]kuq{Or2_l0+|)1}W', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[74]] = UU[xp[28]].length, UU[xp[40]] = [], UU[-xp[8]] = xp[2], UU[xp[50]] = xp[2], UU[xp[ … [truncated]
+               if (UU[xp[26]] = UU[xp[5]].indexOf(UU[xp[28]][UU[-xp[89]]]), UU[xp[26]] !== -xp[0])
+                 if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                 else {
+                   ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[-xp[8]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(UU[xp[40]].push(UU[-xp[8]] & xp[11]), UU[-xp[8]] >>= xp[10], UU[xp[50]] -= xp[10])
+                   } while (UU[xp[50]] > xp[6]);
+                   UU[xp[32]] = -xp[0]
+                 } return UU[xp[32]] > -xp[0] && UU[xp[40]].push((UU[-xp[8]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
```

#### 777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22532-L22533` → after: `L84608-L84609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84608-L84609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84608-L84609) · [Before (L22532-L22533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22532-L22533)

```diff
-           function Ym(mm) {
-             Xm = mm
+           function DU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = hU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22536-L22537` → after: `L84612-L84619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84612-L84619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84612-L84619) · [Before (L22536-L22537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22536-L22537)

```diff
-           function cm() {
-             return Xm
+           function vU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = xp[2], UU[xp[14]] = {}, UU[-xp[16]] = xp[2], UU[xp[9]] = xp[2], UU[xp[7]] = xp[2], UU[xp[50]] = UU[xp[2]].length), UU[xp[32]] = xp[2]; UU[xp[32]] < UU[xp[50]]; UU[xp[32]]++) {
+                 for (ip(UU[xp[14]] = {}, UU[-xp[16]] = xp[2], UU[xp[9]] = xp[0]), UU[xp[76]] = UU[xp[32]] + xp[0]; UU[xp[76]] < UU[xp[50]]; UU[xp[76]]++) UU[xp[2]][UU[xp[32]]].x !== UU[xp[2]][UU[xp[76]]].x || UU[xp[2]][UU[xp[32]]].y !== UU[xp[2]][UU[xp[76]]].y ? (UU[xp[2]][UU[xp[ … [truncated]
+                 ip(UU[-xp[16]] += UU[xp[9]], UU[xp[30]] = Math.max(UU[xp[30]], UU[-xp[16]]))
+               }
+               return UU[xp[30]]
+             }, console.log(UU[xp[30]]))
```

#### 779. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22539-L22552` → after: `L84621-L84633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84621-L84633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84621-L84633) · [Before (L22539-L22552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22539-L22552)

```diff
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Xm,
-             i: () => Ym,
-             m: () => gm,
-             p: () => Km
-           });
-           var am = Qm(1004);
-           const Xm = {
-               setting: "webgl2-unsaved",
-               loss: "webgl2-lost"
-             },
-             Om = "bloxd-storageProbe",
-             nm = "0".repeat(2048);
+           if (DU(140) in Lp && vU(), HU = void 0, Cp[xp[108]](UU)) {
+             function AU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = 's,ZSNlFBVT:/`@mKxreA6}0X<#obJ8RLWw[pf2kqU+HOh]vj{9i(;c^g1u>!aDM|En"G*4C)_$~tQYP.73yz&?dI5%=', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[77]] = UU[xp[14]].length, UU[-xp[90]] = [], UU[-xp[91]] = xp[2], UU[xp[50]] = xp[2], UU … [truncated]
+                 if (UU[xp[44]] = UU[xp[30]].indexOf(UU[xp[14]][UU[xp[92]]]), UU[xp[44]] !== -xp[0])
+                   if (UU[-xp[93]] < xp[2]) UU[-xp[93]] = UU[xp[44]];
+                   else {
+                     ip(UU[-xp[93]] += UU[xp[44]] * xp[33], UU[-xp[91]] |= UU[-xp[93]] << UU[xp[50]], UU[xp[50]] += (UU[-xp[93]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[-xp[90]].push(UU[-xp[91]] & xp[11]), UU[-xp[91]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[-xp[93]] = -xp[0]
+                   } return UU[-xp[93]] > -xp[0] && UU[-xp[90]].push((UU[-xp[91]] | UU[-xp[93]] << UU[xp[50]]) & xp[11]), Yp(UU[-xp[90]])
+             }
```

#### 780. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22554-L22558` → after: `L84635-L84650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84635-L84650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84635-L84650) · [Before (L22554-L22558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22554-L22558)

```diff
-           function gm() {
-             try {
-               return new URLSearchParams(window.location.search).get(am.e)
-             } catch {
-               return null
+             function nU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = AU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+             Cp[nU(xp[27])](UU, Sp(UU, pU))
+           } else if (typeof((HU = pU) === xp[42] || HU === void xp[2] ? void xp[2] : HU[xp[97]]) === DU(142)) {
+             function MU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = '`&;091)?+D5xNu8OLnQdo%WqYGv.:4$Fr3Hj*VSEI}mwCR6y<t{B=#lT~7"g2a@/Pb[,(ehiM^JzAZU|fs>K_X]ck!p', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[xp[95]] = UU[xp[28]].length, UU[xp[94]] = [], UU[xp[43]] = xp[2], UU[xp[50]] = xp[2], UU[xp … [truncated]
+                 if (UU[xp[26]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[76]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[85]] < xp[2]) UU[xp[85]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[85]] += UU[xp[26]] * xp[33], UU[xp[43]] |= UU[xp[85]] << UU[xp[50]], UU[xp[50]] += (UU[xp[85]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[94]].push(UU[xp[43]] & xp[11]), UU[xp[43]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[85]] = -xp[0]
+                   } return UU[xp[85]] > -xp[0] && UU[xp[94]].push((UU[xp[43]] | UU[xp[85]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[94]])
```

#### 781. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22562-L22566` → after: `L84653-L84655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84653-L84655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84653-L84655) · [Before (L22562-L22566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22562-L22566)

```diff
-           function Ym() {
-             const mm = gm();
-             return mm === Xm.setting ? "setting" : mm === Xm.loss ? "loss" : null
-           }
-           let cm = null;
+             function KU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = MU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
```

#### 782. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22568-L22574` → after: `L84657-L84700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84657-L84700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84657-L84700) · [Before (L22568-L22574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22568-L22574)

```diff
-           function Km() {
-             const mm = Ym();
-             return null === mm ? null : (cm ??= function() {
-               try {
-                 return localStorage.setItem(Om, nm), localStorage.removeItem(Om), !0
-               } catch {
-                 return !1
+             function VU(...UU) {
+               var pU;
+               ip(UU[xp[12]] = xp[2], pU = function(...UU) {
+                 ip(UU[xp[12]] = xp[0], this.capacity = UU[xp[2]], this.length = xp[2], this.map = {}, this.head = xp[42], this.tail = xp[42])
+               }, pU.prototype.get = function(...UU) {
+                 var pU;
+                 return ip(UU[xp[12]] = xp[0], pU = this.map[UU[xp[2]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -xp[0]
+               }, pU.prototype.put = function(...UU) {
+                 ip(UU[xp[12]] = xp[14], this.map[UU[xp[2]]] ? (this.remove(this.map[UU[xp[2]]]), this.insert(UU[xp[2]], UU[xp[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[xp[2]], UU[xp[0]])) : (this.insert(UU[xp[2]], UU[xp[0]]), this.length++))
+               }, pU.prototype.remove = function(...UU) {
+                 ip(UU[xp[12]] = xp[0], UU[xp[0]] = UU[xp[2]].prev, UU[-xp[96]] = UU[xp[2]].next), UU[-xp[96]] && (UU[-xp[96]].prev = UU[xp[0]]), UU[xp[0]] && (UU[xp[0]].next = UU[-xp[96]]), this.head === UU[xp[2]] && (this.head = UU[-xp[96]]), this.tail === UU[xp[2]] && (this.tai … [truncated]
+               }, pU.prototype.insert = function(...UU) {
+                 ip(UU[xp[12]] = xp[14], UU[xp[30]] = new List(UU[xp[2]], UU[xp[0]]), this.tail ? (this.tail.next = UU[xp[30]], UU[xp[30]].prev = this.tail, this.tail = UU[xp[30]]) : (this.tail = UU[xp[30]], this.head = UU[xp[30]]), this.map[UU[xp[2]]] = UU[xp[30]])
+               }, console.log(pU))
+             }
+             KU(143) in Lp && VU(), Cp[KU(144) + KU(xp[93]) + KU(146)](pU[xp[97]])
+ ... (28 more added lines; see GitHub link above)
```

#### 783. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22599-L22609` → after: `L84703-L84705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84703-L84705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84703-L84705) · [Before (L22599-L22609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22599-L22609)

```diff
-           function gm(mm, xm) {
-             const Qm = {};
-             return "string" === typeof mm && (Qm.reason = mm.slice(0, nm)), "string" === typeof xm && (Qm.message = Array.from(xm).slice(0, Om).join("")), Qm
-           }
-           const Ym = 28 * Xm.e,
-             cm = [Xm.e, 7 * Xm.e, Ym];
-           am.q.filter((mm => "not_ios" !== mm && "_unloaded" !== mm));
-           const Km = {
-             crazygames: "crazyGamesAuthUid",
-             discord: "discordAuthUid"
-           };
+               function fU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = TU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
```

#### 784. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22611-L22612` → after: `L84707-L84730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84707-L84730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84707-L84730) · [Before (L22611-L22612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22611-L22612)

```diff
-           function ym(mm, xm) {
-             return `${mm} ${xm}`
+               function WU(...UU) {
+                 ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+                   if (ip(UU[xp[12]] = xp[0], UU[xp[30]] = UU[xp[2]].length), UU[xp[30]] < xp[14]) return xp[2];
+                   if (ip(UU[xp[28]] = Math.max(...UU[xp[2]]), UU[-xp[116]] = Math.min(...UU[xp[2]])), UU[xp[28]] === UU[-xp[116]]) return xp[2];
+                   for (ip(UU[xp[9]] = Array(UU[xp[30]] - xp[0]).fill(Number.MAX_SAFE_INTEGER), UU[xp[7]] = Array(UU[xp[30]] - xp[0]).fill(Number.MIN_SAFE_INTEGER), UU[xp[8]] = Math.ceil((UU[xp[28]] - UU[-xp[116]]) / (UU[xp[30]] - xp[0])), UU[xp[109]] = xp[2]), UU[xp[10]] = xp[2]; … [truncated]
+                   for (ip(UU[xp[44]] = Number.MIN_SAFE_INTEGER, UU[xp[118]] = UU[-xp[116]]), UU[xp[117]] = xp[2]; UU[xp[117]] < UU[xp[30]] - xp[0]; UU[xp[117]]++) UU[xp[9]][UU[xp[117]]] === Number.MAX_SAFE_INTEGER && UU[xp[7]][UU[xp[117]]] === Number.MIN_SAFE_INTEGER || ip(UU[xp[ … [truncated]
+                   return UU[xp[44]] = Math.max(UU[xp[44]], UU[xp[28]] - UU[xp[118]]), UU[xp[44]]
+                 }, console.log(UU[xp[30]]))
+               }
+               EU(xp[88]) + "B" in Lp && WU(), Cp[fU(xp[3]) + fU(163)](CU, UU, pU)
+             }
+           } else Vp(UU, pU, bU)
+         } else {
+           function qU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = '6GHXQjWYRsNqBKLCAOrhpdo<4P/3MkJ=[Tgi!x.wcta9{`vUfy_l+FV1ZI:;7(>&E"n8^%be5muSD$z|})@~]2,?*0#', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[28]].length, UU[xp[9]] = [], UU[xp[7]] = xp[2], UU[xp[99]] = xp[2], UU[xp[32]] … [truncated]
+               if (UU[xp[98]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[10]]]), UU[xp[98]] !== -xp[0])
+ ... (8 more added lines; see GitHub link above)
```

#### 785. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22627-L22629` → after: `L84733-L84734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84733-L84734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84733-L84734) · [Before (L22627-L22629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22627-L22629)

```diff
-           function Km() {
-             const mm = (0, nm.c)();
-             return "not_ios" === mm ? null : mm
+           function lU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = qU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 786. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22632-L22645` → after: `L84737-L84748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84737-L84748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84737-L84748) · [Before (L22632-L22645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22632-L22645)

```diff
-           function ym() {
-             const mm = Km();
-             if (null === mm) return null;
-             const xm = (0, Ym.r)();
-             if (null === xm) return null;
-             const {
-               reason: Qm,
-               message: am,
-               causeSent: Xm,
-               ...Om
-             } = xm;
-             return {
-               device: mm,
-               loss: Om
+           function RU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[100]] = 'feyEpHxI_g!JUA56w:/q{t]znbvrh<FMZ1)W&,u70#*kLBOS$cD>"|4V.K298j?=Rd~GolCN[`Q^3+TY(;@P%s}mXai', UU[-xp[101]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[-xp[101]].length, UU[-xp[102]] = [], UU[xp[43]] = xp[2], UU[xp[50]] = xp[2] … [truncated]
+                 if (UU[xp[26]] = UU[xp[100]].indexOf(UU[-xp[101]][UU[xp[10]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[6]] += UU[xp[26]] * xp[33], UU[xp[43]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[-xp[102]].push(UU[xp[43]] & xp[11]), UU[xp[43]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[6]] = -xp[0]
+                   } return UU[xp[6]] > -xp[0] && UU[-xp[102]].push((UU[xp[43]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[-xp[102]])
```

#### 787. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22649-L22672` → after: `L84751-L84753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84751-L84753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84751-L84753) · [Before (L22649-L22672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22649-L22672)

```diff
-           function em(mm) {
-             const xm = Km();
-             if (null === xm) return !1;
-             const Qm = (0, am.b)(mm, (0, Xm.j)(xm, (0, Ym.i)())),
-               nm = (0, Ym.r)();
-             return !(void 0 === Qm || null !== nm && nm.at >= Qm.at) && (null === nm || !0 === nm.causeSent || void 0 === nm.reason && void 0 === nm.message || (0, cm.c)({
-               reason: nm.reason,
-               message: nm.message,
-               browser: nm.browser,
-               at: nm.at
-             }), gm.f.setItem(Om.Wc, Qm), !0)
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Ym,
-             d: () => cm,
- ... (8 more removed lines; see GitHub link above)
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
```

#### 788. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22674-L22676` → after: `L84755-L84782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84755-L84782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84755-L84782) · [Before (L22674-L22676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22674-L22676)

```diff
-           function Ym(mm) {
-             const xm = Om.f.getItem(gm);
-             ("number" !== typeof(null === xm || void 0 === xm ? void 0 : xm.at) || xm.browser !== mm.browser || xm.at <= mm.at) && Om.f.setItem(gm, mm)
+             function cU(...UU) {
+               if (UU[xp[12]] = xp[0], !UU[xp[2]]) return -xp[0];
+               const pU = cU(UU[xp[2]].left),
+                 aU = cU(UU[xp[2]].right),
+                 EU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || EU > xp[0]) return 1 / 0;
+               return Math.max(pU, aU) + xp[0]
+             }
+             UU[xp[12]] = xp[2], window[EU(xp[96]) + aU(149) + aU(150) + xp[103]] = {
+               buildCharacterMap: function(...UU) {
+                 UU[xp[12]] = xp[0];
+                 const pU = {};
+                 for (let aU of UU[xp[2]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + xp[0] || xp[0];
+                 return pU
+               },
+               isAnagrams: function(...UU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 789. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22679-L22684` → after: `L84807-L84812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84807-L84812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84807-L84812) · [Before (L22679-L22684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22679-L22684)

```diff
-           function cm(mm) {
-             void 0 === mm.reason && void 0 === mm.message || Ym({
-               ...mm,
-               browser: (0, nm.i)(),
-               at: Date.now()
-             })
+                 function aU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 return void 0 === await UU() ? aU(156) + xp[107] : ""
+               })(), xp[64]
+             }))
```

#### 790. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22686-L22692` → after: `L84814-L84825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84814-L84825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84814-L84825) · [Before (L22686-L22692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22686-L22692)

```diff
-           const Km = (() => {
-             try {
-               return Om.f.getItem(gm)
-             } catch {
-               return null
-             }
-           })();
+           yU[EU(157)]({
+             [EU(158) + xp[7]]: UU,
+             [lU(xp[54])]: pU
+           })
+         }
+       }), Vp = (...UU) => {
+         if (UU[xp[12]] = xp[4], (xp[2], DU[xp[121]])(UU[xp[0]])) {
+           function pU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[-xp[133]] = function(...UU) {
+               function pU(...UU) {
+                 return UU[xp[12]] = xp[14], dU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])))
+               }
```

#### 791. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22694-L22696` → after: `L84827-L84829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84827-L84829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84827-L84829) · [Before (L22694-L22696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22694-L22696)

```diff
-           function ym() {
-             return Km
-           }
+               function aU(...UU) {
+                 return UU[xp[12]] = xp[4], HU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])), UU[xp[14]])
+               }
```

#### 792. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22698-L22737` → after: `L84831-L84833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84831-L84833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84831-L84833) · [Before (L22698-L22737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22698-L22737)

```diff
-           function em() {
-             const mm = (0, nm.r)(),
-               xm = null === mm || !0 === mm.causeSent || void 0 === mm.reason && void 0 === mm.message ? null : mm;
-             null !== xm && Om.f.setItem(am.Wc, {
-               ...xm,
-               causeSent: !0
-             });
-             const Qm = function() {
-               const mm = Om.f.getItem(gm);
-               if (null === mm) return null;
-               Om.f.removeItem(gm);
-               const xm = mm;
-               if ("object" !== typeof mm || xm.browser !== (0, nm.i)() || "number" !== typeof xm.at) return null;
-               return Date.now() - xm.at < Xm.d ? xm : null
-             }();
-             return null !== Qm && (null === xm || Qm.at > xm.at) ? {
- ... (24 more removed lines; see GitHub link above)
+               function EU(...UU) {
+                 return UU[xp[12]] = xp[0], DU(rU(hU(UU[xp[2]]), UU[xp[2]].length * xp[10]))
+               }
```

#### 793. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22739-L22747` → after: `L84835-L84855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84835-L84855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84835-L84855) · [Before (L22739-L22747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22739-L22747)

```diff
-           function Ym(mm) {
-             if ("loss" === mm && nm || null !== (0, Om.m)() && null === (0, Om.i)()) return !1;
-             try {
-               am.currentUrl.replaceSearchParams({
-                 [Xm.e]: Om.e[mm]
-               })
-             } catch {}
-             return (0, Om.i)() === mm && (gm = mm, !0)
-           }
+               function cU(...UU) {
+                 function pU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = '$4]1{3@zu|:D"QCfcne*.kKo%BjE_d`ihH!MG6b(9pVL5/vJPyS~^w;RFAIx#U,rla<&>WXNstT?)2O+7}gZYq0[=m8', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[77]] = UU[xp[14]].length, UU[xp[123]] = [], UU[-xp[74]] = xp[2], UU[xp[50]] = xp[2] … [truncated]
+                     if (UU[-xp[67]] = UU[xp[30]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[-xp[67]] !== -xp[0])
+                       if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[-xp[67]];
+                       else {
+                         ip(UU[xp[6]] += UU[-xp[67]] * xp[33], UU[-xp[74]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[xp[123]].push(UU[-xp[74]] & xp[11]), UU[-xp[74]] >>= xp[10], UU[xp[50]] -= xp[10])
+                         } while (UU[xp[50]] > xp[6]);
+                         UU[xp[6]] = -xp[0]
+                       } return UU[xp[6]] > -xp[0] && UU[xp[123]].push((UU[-xp[74]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[123]])
+                 }
+                 UU[xp[12]] = xp[14], UU[xp[55]] = hU(UU[xp[2]]), UU[xp[55]].length > xp[124] && (UU[xp[55]] = rU(UU[xp[55]], UU[xp[2]].length * xp[10]));
+                 var aU = Array(xp[124]),
+                   EU = Array(xp[124]);
+ ... (5 more added lines; see GitHub link above)
```

#### 794. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22749-L22753` → after: `L84857-L84869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84857-L84869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84857-L84869) · [Before (L22749-L22753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22749-L22753)

```diff
-           function cm() {
-             if (gm = null, null !== (0, Om.i)()) try {
-               am.currentUrl.removeSearchParam(Xm.e)
-             } catch {}
-           }
+               function XU(...pU) {
+                 function EU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[114]] = 'UTMJSdyCw5Lf6k*|B%t2Rzbcme^3;<Y!IA(qg,aE4?&Dh{}`9V1+)OGv:FPN[xQ~ju#0ZKHslpioWrn>7=/$_.@]"8X', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[14]].length, UU[xp[40]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], U … [truncated]
+                     if (UU[xp[112]] = UU[xp[114]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[xp[112]] !== -xp[0])
+                       if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[112]];
+                       else {
+                         ip(UU[xp[32]] += UU[xp[112]] * xp[33], UU[xp[7]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[xp[40]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                         } while (UU[xp[50]] > xp[6]);
+                         UU[xp[32]] = -xp[0]
+                       } return UU[xp[32]] > -xp[0] && UU[xp[40]].push((UU[xp[7]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
+                 }
```

#### 795. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22755-L22780` → after: `L84871-L84882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84871-L84882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84871-L84882) · [Before (L22755-L22780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22755-L22780)

```diff
-           function Km(mm) {
-             const xm = new URL(mm, window.location.origin),
-               Qm = xm.searchParams.get(Xm.e),
-               am = gm && Om.e[gm];
-             return Qm === am || null !== Qm && Qm !== Om.e.setting && Qm !== Om.e.loss ? mm : (null === am ? xm.searchParams.delete(Xm.e) : xm.searchParams.set(Xm.e, am), xm.pathname + xm.search + xm.hash)
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => ym,
-             d: () => Km,
-             g: () => em,
-             i: () => Fm
-           });
-           var am = Qm(32);
-           const Xm = "useWebGpuV2Stamp",
-             Om = 36e5,
- ... (10 more removed lines; see GitHub link above)
+                 function cU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 pU[xp[12]] = xp[0];
+                 try {
+                   UU[-xp[127]]
+                 } catch (aU) {
+                   UU[-xp[127]] = xp[2]
+                 }
+                 for (ip(pU[-xp[129]] = UU[-xp[127]] ? cU(xp[128]) + cU(179) + cU(180) : cU(xp[128]) + cU(181) + cU(xp[55]), pU[xp[14]] = "", pU[xp[77]] = xp[18]), pU[xp[40]] = xp[2]; pU[xp[40]] < pU[xp[2]].length; pU[xp[40]]++) ip(pU[xp[77]] = pU[xp[2]].charCodeAt(pU[xp[40]]), pU … [truncated]
+                 return pU[xp[14]]
+               }
```

#### 796. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22782-L22790` → after: `L84884-L84896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84884-L84896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84884-L84896) · [Before (L22782-L22790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22782-L22790)

```diff
-           function Km(mm, xm, Qm) {
-             const Om = {
-               value: mm,
-               at: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now(),
-               by: xm,
-               offReason: null !== Qm && void 0 !== Qm ? Qm : "none"
-             };
-             am.f.setItem(Xm, Om)
-           }
+               function dU(...pU) {
+                 function EU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'F6erAlUoLK<0g%:VTy#Jb$B>nh|sQS=5RM&duc(DZ]Xat7H")CE[Yk.;83+Nz/v*ji2GIw{1xq,`Op^f@PW4!m?_~9}', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[72]] = UU[xp[14]].length, UU[xp[9]] = [], UU[-xp[130]] = xp[2], UU[xp[8]] = xp[2], U … [truncated]
+                     if (UU[xp[132]] = UU[xp[0]].indexOf(UU[xp[14]][UU[-xp[131]]]), UU[xp[132]] !== -xp[0])
+                       if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[132]];
+                       else {
+                         ip(UU[xp[6]] += UU[xp[132]] * xp[33], UU[-xp[130]] |= UU[xp[6]] << UU[xp[8]], UU[xp[8]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[xp[9]].push(UU[-xp[130]] & xp[11]), UU[-xp[130]] >>= xp[10], UU[xp[8]] -= xp[10])
+                         } while (UU[xp[8]] > xp[6]);
+                         UU[xp[6]] = -xp[0]
+                       } return UU[xp[6]] > -xp[0] && UU[xp[9]].push((UU[-xp[130]] | UU[xp[6]] << UU[xp[8]]) & xp[11]), Yp(UU[xp[9]])
+                 }
```

#### 797. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22792-L22794` → after: `L84898-L84910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84898-L84910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84898-L84910) · [Before (L22792-L22794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22792-L22794)

```diff
-           function ym() {
-             am.f.removeItem(Xm)
-           }
+                 function cU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 pU[xp[12]] = xp[0];
+                 try {
+                   UU[xp[0]]
+                 } catch (aU) {
+                   UU[xp[0]] = ""
+                 }
+                 for (ip(pU[-xp[134]] = cU(183) + cU(xp[133]) + cU(185) + cU(186) + cU(187) + cU(188) + cU(xp[71]) + "/", pU[xp[28]] = "", pU[xp[80]] = pU[xp[2]].length), pU[xp[40]] = xp[2]; pU[xp[40]] < pU[xp[80]]; pU[xp[40]] += xp[4])
+                   for (pU[xp[7]] = pU[xp[2]].charCodeAt(pU[xp[40]]) << xp[124] | (pU[xp[40]] + xp[0] < pU[xp[80]] ? pU[xp[2]].charCodeAt(pU[xp[40]] + xp[0]) << xp[10] : xp[2]) | (pU[xp[40]] + xp[14] < pU[xp[80]] ? pU[xp[2]].charCodeAt(pU[xp[40]] + xp[14]) : xp[2]), pU[xp[50]] = x … [truncated]
+                 return pU[xp[28]]
+               }
```

#### 798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22796-L22801` → after: `L84912-L84922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84912-L84922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84912-L84922) · [Before (L22796-L22801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22796-L22801)

```diff
-           function em(mm) {
-             if (mm < -Ym) return "skew";
-             for (const [xm, Qm] of gm)
-               if (mm < xm) return Qm;
-             return "ge90d"
-           }
+               function HU(...UU) {
+                 var pU, aU, EU, cU;
+                 for (ip(UU[xp[12]] = xp[14], UU[xp[30]] = UU[xp[0]].length, UU[xp[135]] = Array()), UU[xp[77]] = Array(Math.ceil(UU[xp[2]].length / xp[14])), pU = xp[2]; pU < UU[xp[77]].length; pU++) UU[xp[77]][pU] = UU[xp[2]].charCodeAt(pU * xp[14]) << xp[10] | UU[xp[2]].charCod … [truncated]
+                 for (; UU[xp[77]].length > xp[2];) {
+                   for (ip(cU = Array(), EU = xp[2]), pU = xp[2]; pU < UU[xp[77]].length; pU++) ip(EU = (EU << xp[124]) + UU[xp[77]][pU], aU = Math.floor(EU / UU[xp[30]]), EU -= aU * UU[xp[30]]), (cU.length > xp[2] || aU > xp[2]) && (cU[cU.length] = aU);
+                   ip(UU[xp[135]][UU[xp[135]].length] = EU, UU[xp[77]] = cU)
+                 }
+                 for (UU[xp[48]] = "", pU = UU[xp[135]].length - xp[0]; pU >= xp[2]; pU--) UU[xp[48]] += UU[xp[0]].charAt(UU[xp[135]][pU]);
+                 for (UU[xp[7]] = Math.ceil(UU[xp[2]].length * xp[10] / (Math.log(UU[xp[0]].length) / Math.log(xp[14]))), pU = UU[xp[48]].length; pU < UU[xp[7]]; pU++) UU[xp[48]] = UU[xp[0]][xp[2]] + UU[xp[48]];
+                 return UU[xp[48]]
+               }
```

#### 799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22803-L22840` → after: `L84924-L84928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84924-L84928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84924-L84928) · [Before (L22803-L22840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22803-L22840)

```diff
-           function Fm(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             const Qm = am.f.getItem(Xm);
-             if ("object" !== typeof Qm || null === Qm) return "nostamp";
-             const {
-               value: Om,
-               at: nm,
-               by: gm,
-               offReason: Ym
-             } = Qm;
-             if (Om !== mm || "number" !== typeof nm || !Number.isFinite(nm) || "toggle" !== gm && "code" !== gm) return "nostamp";
-             const Km = "string" === typeof Ym && cm.test(Ym) ? Ym : "other";
-             return `${em(xm-nm)}:${gm}:${Km}`
-           }
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
- ... (22 more removed lines; see GitHub link above)
+               function sU(...UU) {
+                 var pU, aU;
+                 for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = "", UU[xp[28]] = -xp[0]); ++UU[xp[28]] < UU[xp[2]].length;) ip(pU = UU[xp[2]].charCodeAt(UU[xp[28]]), aU = UU[xp[28]] + xp[0] < UU[xp[2]].length ? UU[xp[2]].charCodeAt(UU[xp[28]] + xp[0]) : xp[2]), 55296 <= pU && pU <= 56319 … [truncated]
+                 return UU[xp[0]]
+               }
```

#### 800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22842-L22850` → after: `L84930-L84934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84930-L84934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84930-L84934) · [Before (L22842-L22850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22842-L22850)

```diff
-           function Pm(mm, xm) {
-             return mm === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "webgl_default") && !xm
-           }
-           const tm = !bm.e && Pm(nm.e.webgl_holdback_v1, um) && !0 !== em.f.getItem(Fm.Q),
-             Jm = am.Rc && !tm,
-             Am = am.Rc && !Jm,
-             Zm = Pm(nm.e.intel_gen9_lite_v1, um),
-             km = Pm(nm.e.win_old_chromium_webgl_v1, um, "old_chromium_webgl2") && (0, Dm.e)(),
-             om = 26;
+               function hU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[-xp[137]] = Array(UU[xp[2]].length >> xp[14])), UU[xp[28]] = xp[2]; UU[xp[28]] < UU[-xp[137]].length; UU[xp[28]]++) UU[-xp[137]][UU[xp[28]]] = xp[2];
+                 for (UU[xp[28]] = xp[2]; UU[xp[28]] < UU[xp[2]].length * xp[10]; UU[xp[28]] += xp[10]) UU[-xp[137]][UU[xp[28]] >> xp[43]] |= (UU[xp[2]].charCodeAt(UU[xp[28]] / xp[10]) & xp[11]) << xp[141] - UU[xp[28]] % xp[139];
+                 return UU[-xp[137]]
+               }
```

#### 801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22852-L22865` → after: `L84936-L84939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84936-L84939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84936-L84939) · [Before (L22852-L22865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22852-L22865)

```diff
-           function Sm() {
-             try {
-               return "undefined" !== typeof navigator && function(mm, xm, Qm, am) {
-                 if ("ios" !== mm) return !1;
-                 if ((0, cm.c)(mm, xm, Qm, am)) return !0;
-                 if (Qm) return !0;
-                 const Xm = (0, Om.j)(xm);
-                 return !(null !== Xm && Xm >= Ym.d) || Xm >= om
-               }((0, gm.getOperatingSystem)(), navigator.userAgent, (0, cm.r)(), ym.n)
-             } catch {
-               return !1
-             }
-           }
-           const Tm = ["gpu_class_webgl_v2_bifrost", "gpu_class_webgl_v3_adreno6_app", "gpu_class_webgl_v4_gen11_low", "gpu_class_webgl_v5_n100", "gpu_class_webgl_v6_cros_intel"];
+               function DU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[-xp[140]] = ""), UU[-xp[138]] = xp[2]; UU[-xp[138]] < UU[xp[2]].length * xp[139]; UU[-xp[138]] += xp[10]) UU[-xp[140]] += String.fromCharCode(UU[xp[2]][UU[-xp[138]] >> xp[43]] >>> xp[141] - UU[-xp[138]] % xp[139] & xp[11]);
+                 return UU[-xp[140]]
+               }
```

#### 802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22867-L22891` → after: `L84941-L84943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84941-L84943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84941-L84943) · [Before (L22867-L22891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22867-L22891)

```diff
-           function rm(mm) {
-             const xm = !0 === mm ? "webgl_default" : mm;
-             return "string" === typeof xm && (Pm(function(mm) {
-               const xm = Tm.find((xm => Object.hasOwn(Xm.Gb[xm].bucketWeights, mm)));
-               return nm.e[null !== xm && void 0 !== xm ? xm : "gpu_class_webgl_v1"]
-             }(xm), um, xm) || !um && Sm())
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => ym,
-             i: () => Fm,
-             j: () => bm
-           });
-           const am = ["amazon_silk", "android", "bada", "blackberry", "chromium", "electron", "epiphany", "focus", "generic", "googlebot", "google_search", "ie", "k_meleon", "maxthon", "mz", "naver", "opera", "opera_coast", "phantomjs", "puffin", "qupzilla", "qq", "qqlite", "sail … [truncated]
-             Xm = "[1-9][0-9]{0,3}",
-             Om = new RegExp(`^${Xm}$`);
- ... (9 more removed lines; see GitHub link above)
+               function vU(...UU) {
+                 return UU[xp[12]] = xp[14], UU[xp[2]] >>> UU[xp[0]] | UU[xp[2]] << xp[139] - UU[xp[0]]
+               }
```

#### 803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22893-L22911` → after: `L84945-L84947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84945-L84947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84945-L84947) · [Before (L22893-L22911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22893-L22911)

```diff
-           function ym(mm, xm, Qm) {
-             if (null !== Qm) {
-               const mm = String(parseInt(Qm, 10));
-               if (Om.test(mm)) return `ios_app_${mm}`;
-               console.warn("The iOS app passed an iOS version with no major browser_major takes", Qm)
-             }
-             const am = Km.get(mm);
-             if (void 0 === am) return null;
-             if (!Ym.has(am)) return function(mm, xm) {
-               var Qm;
-               if (!cm.has(mm)) return null;
-               const am = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.split(".")[0]) && void 0 !== Qm ? Qm : "";
-               return Om.test(am) ? `${mm}_${am}` : mm
-             }(am, xm);
-             if (!xm) return "safari" === am ? "webview" : null;
-             const Xm = xm.split(".")[0];
- ... (3 more removed lines; see GitHub link above)
+               function AU(...UU) {
+                 return UU[xp[12]] = xp[14], UU[xp[2]] >>> UU[xp[0]]
+               }
```

#### 804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22913-L22915` → after: `L84949-L84951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84949-L84951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84949-L84951) · [Before (L22913-L22915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22913-L22915)

```diff
-           function Fm() {
-             return em.test(navigator.userAgent) && !("brave" in navigator)
-           }
+               function nU(...UU) {
+                 return UU[xp[12]] = xp[4], UU[xp[2]] & UU[xp[0]] ^ ~UU[xp[2]] & UU[xp[14]]
+               }
```

#### 805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22917-L22933` → after: `L84953-L84955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84953-L84955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84953-L84955) · [Before (L22917-L22933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22917-L22933)

```diff
-           function bm(mm) {
-             const xm = gm().getParser(mm);
-             if ("Safari" !== xm.getBrowserName()) return null;
-             const Qm = ym("Safari", xm.getBrowserVersion(), null);
-             return null === Qm || "webview" === Qm ? null : parseInt(Qm, 10)
-           }
-         }, , , , (mm, xm, Qm) => {
-           function am(mm) {
-             const xm = /\b(?:iOS |iPadOS |FBSV\/)(\d+(?:[_.]\d+)*)/.exec(mm);
-             return null === xm ? null : xm[1].replaceAll("_", ".")
-           }
-           Qm.d(xm, {
-             d: () => Xm,
-             f: () => am,
-             i: () => Om
-           });
- ... (1 more removed lines; see GitHub link above)
+               function MU(...UU) {
+                 return UU[xp[12]] = xp[4], UU[xp[2]] & UU[xp[0]] ^ UU[xp[2]] & UU[xp[14]] ^ UU[xp[0]] & UU[xp[14]]
+               }
```

#### 806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22935-L22955` → after: `L84957-L84959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84957-L84959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84957-L84959) · [Before (L22935-L22955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22935-L22955)

```diff
-           function Om(mm) {
-             var xm, Qm, Om;
-             const nm = null !== (xm = null !== (Qm = am(mm)) && void 0 !== Qm ? Qm : null === (Om = /\bVersion\/(\d+)/.exec(mm)) || void 0 === Om ? void 0 : Om[1]) && void 0 !== xm ? xm : null,
-               gm = null === nm ? NaN : parseInt(nm, 10);
-             return Number.isNaN(gm) || gm < Xm ? null : gm
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => cm,
-             g: () => em,
-             h: () => Fm,
-             j: () => Vm,
-             n: () => bm,
-             r: () => ym
-           });
-           var am = Qm(798),
- ... (5 more removed lines; see GitHub link above)
+               function KU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[14]) ^ vU(UU[xp[2]], xp[38]) ^ vU(UU[xp[2]], 22)
+               }
```

#### 807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22957-L22965` → after: `L84961-L84963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84961-L84963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84961-L84963) · [Before (L22957-L22965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22957-L22965)

```diff
-           function cm(mm, xm, Qm, am) {
-             if ("ios" !== mm) return !1;
-             if (Qm) return function(mm) {
-               const xm = (0, nm.b)(mm);
-               return null === xm || xm >= gm
-             }(am);
-             const Xm = (0, Om.i)(xm);
-             return null === Xm || Xm >= gm
-           }
+               function VU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[8]) ^ vU(UU[xp[2]], 11) ^ vU(UU[xp[2]], 25)
+               }
```

#### 808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22967-L22969` → after: `L84965-L84967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84965-L84967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84965-L84967) · [Before (L22967-L22969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22967-L22969)

```diff
-           function Km(mm, xm, Qm) {
-             return "ios" === mm && xm && (0, nm.b)(Qm) === Ym
-           }
+               function bU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[6]) ^ vU(UU[xp[2]], xp[119]) ^ AU(UU[xp[2]], xp[4])
+               }
```

#### 809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22971-L22973` → after: `L84969-L84971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84969-L84971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84969-L84971) · [Before (L22971-L22973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22971-L22973)

```diff
-           function ym() {
-             return (0, Xm.isMobileApp)() || void 0 !== window.ReactNativeWebView
-           }
+               function CU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], 17) ^ vU(UU[xp[2]], xp[143]) ^ AU(UU[xp[2]], xp[142])
+               }
```

#### 810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22975-L22977` → after: `L84973-L84980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84973-L84980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84973-L84980) · [Before (L22975-L22977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22975-L22977)

```diff
-           function em() {
-             return "undefined" !== typeof navigator && "gpu" in navigator
-           }
+               function rU(...pU) {
+                 var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, rU;
+                 for (ip(pU[xp[12]] = xp[14], pU[xp[145]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[xp[4]] = new Array(xp[144])), ip(pU[xp[2]][pU[xp[0]] >> xp[43]] |= xp[79] << xp[141] - pU[xp[0]] % xp[139], p … [truncated]
+                   for (ip(aU = pU[xp[145]][xp[2]], EU = pU[xp[145]][xp[0]], cU = pU[xp[145]][xp[14]], XU = pU[xp[145]][xp[4]], dU = pU[xp[145]][xp[9]], HU = pU[xp[145]][xp[43]], sU = pU[xp[145]][xp[8]], hU = pU[xp[145]][xp[6]]), vU = xp[2]; vU < xp[144]; vU++) ip(vU < xp[124] ? p … [truncated]
+                   ip(pU[xp[145]][xp[2]] = TU(aU, pU[xp[145]][xp[2]]), pU[xp[145]][xp[0]] = TU(EU, pU[xp[145]][xp[0]]), pU[xp[145]][xp[14]] = TU(cU, pU[xp[145]][xp[14]]), pU[xp[145]][xp[4]] = TU(XU, pU[xp[145]][xp[4]]), pU[xp[145]][xp[9]] = TU(dU, pU[xp[145]][xp[9]]), pU[xp[145]][ … [truncated]
+                 }
+                 return pU[xp[145]]
+               }
```

#### 811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22979-L22983` → after: `L84982-L85128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R84982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L84982-L85128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L84982-L85128) · [Before (L22979-L22983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22979-L22983)

```diff
-           function Fm() {
-             try {
-               return em() && (mm = (0, Xm.getOperatingSystem)(), xm = navigator.userAgent, Qm = ym(), Om = nm.n, gm = am.e.ios26_app_webgpu_hold_v1, cm(mm, xm, Qm, Om) || "webgl_hold" === gm && Km(mm, Qm, Om))
-             } catch {
-               return !1
+               function TU(...UU) {
+                 return ip(UU[xp[12]] = xp[14], UU[xp[127]] = (UU[xp[2]] & xp[147]) + (UU[xp[0]] & xp[147]), UU[xp[28]] = (UU[xp[2]] >> xp[124]) + (UU[xp[0]] >> xp[124]) + (UU[xp[127]] >> xp[124])), UU[xp[28]] << xp[124] | UU[xp[127]] & xp[147]
+               }
+               return ip(UU[xp[12]] = xp[2], UU[-xp[127]] = xp[2], UU[xp[0]] = ""), UU[xp[146]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168 … [truncated]
+                 hex: function(...UU) {
+                   return UU[xp[12]] = xp[0], XU(EU(sU(UU[xp[2]])))
+                 },
+                 b64: pU,
+                 any: aU,
+                 hex_hmac: function(...UU) {
+                   return UU[xp[12]] = xp[14], XU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])))
+                 },
+                 b64_hmac: pU,
+                 any_hmac: aU
+               }
+             }(), console.log(UU[-xp[133]]))
+ ... (131 more added lines; see GitHub link above)
```

#### 812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22985` → after: `L85130-L85618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R85130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L85130-L85618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L85130-L85618) · [Before (L22985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22985)

```diff
-             var mm, xm, Qm, Om, gm
+             aU(UU)
+           } else "rewardedAd" === VU.type ? (jp.gameBridge.send("chooseRewardedAd", {
+             id: pU,
+             accepted: UU
+           }), UU ? (0, Ha.i)(KU, (() => {
+             aU(!0)
+           })) : aU(!1)) : aU(UU)
+         };
+         return (0, ep.useEffect)((() => {
+           if (VU.autoDismissAfterMs && !XU && !AU.current) return AU.current = setTimeout((() => {
+             fU(!1)
+           }), VU.autoDismissAfterMs), () => {
+             AU.current && (clearTimeout(AU.current), AU.current = null)
+           }
+         }), [VU.autoDismissAfterMs, XU]), (0, wp.c)("YKeyPressed", (() => {
+           !XU && TU && fU(!0)
+ ... (473 more added lines; see GitHub link above)
```

#### 813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22987-L22992` → after: `L85620-L85628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R85620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L85620-L85628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L85620-L85628) · [Before (L22987-L22992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22987-L22992)

```diff
- 
-           function bm() {
-             try {
-               return em() && Km((0, Xm.getOperatingSystem)(), ym(), nm.n)
-             } catch {
-               return !1
+           try {
+             HU = void 0 === aU ? {
+               module_or_path: dU.module
+             } : {
+               module_or_path: dU.module,
+               memory: new WebAssembly.Memory({
+                 initial: cU.e,
+                 maximum: aU / cU.f
+               })
```

#### 814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22995-L23034` → after: `L85633-L86287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R85633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L85633-L86287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L85633-L86287) · [Before (L22995-L23034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L22995-L23034)

```diff
- 
-           function Vm() {
-             return "webgpu_packs_paused" === am.e.ios26_app_webgpu_hold_v1 && bm()
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Pm,
-             f: () => Am,
-             i: () => Zm,
-             j: () => Vm,
-             n: () => um,
-             r: () => dm,
-             t: () => sm
-           });
-           var am = Qm(896),
-             Xm = Qm(814),
- ... (24 more removed lines; see GitHub link above)
+           try {
+             iU(pU, pU.bindings, dU.workerModule, await pU.init(HU))
+           } catch (XU) {
+             eU(XU, "instantiate")
+           }
+         }
+         return rU()
+       }
+ 
+       function zU(UU) {
+         "failed" !== XU && eU(UU, "call")
+       }
+ 
+       function BU() {
+         return (0, EU.V)(HU)
+       }
+ ... (639 more added lines; see GitHub link above)
```

#### 815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23040-L23043` → after: `L86290-L86302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R86290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L86290-L86302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L86290-L86302) · [Before (L23040-L23043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23040-L23043)

```diff
-           function Dm(mm, xm, Qm, am, Xm) {
-             if (!Ym.currentUrl.hasSearchParam(mm)) {
-               const mm = cm.i.getItem(xm);
-               return gm.siteUsed === Qm && "string" === typeof mm && am.test(mm) ? mm : null
+               function EU(...pU) {
+                 switch (pU[UU[0]] = UU[4], ((pU[UU[2]] & UU[6]) !== UU[2]) * UU[4] + (pU[UU[2]] < UU[2]) * UU[1]) {
+                   case UU[2]:
+                     return [pU[UU[2]] % UU[6], Math.trunc(pU[UU[2]] / UU[7])];
+                   case UU[4]:
+                     return [pU[UU[2]] % UU[6] - UU[6], Math.trunc(pU[UU[2]] / UU[7]) + UU[4]];
+                   case UU[1]:
+                     return [((pU[UU[2]] + UU[6]) % UU[6] + UU[6]) % UU[6], Math.round(pU[UU[2]] / UU[7])];
+                   case UU[8]:
+                     return [pU[UU[2]] % UU[6], Math.trunc(pU[UU[2]] / UU[7])]
+                 }
+               }
+               pU[UU[0]] = UU[2], cU(pU[UU[9]] = aU([UU[1], 4]), pU[UU[4]] = aU([UU[4], UU[1]]), pU[UU[1]] = pU[UU[9]] + pU[UU[4]], pU[UU[10]] = pU[UU[1]] - pU[UU[4]], pU[UU[11]] = pU[UU[10]] * UU[1], pU[UU[12]] = pU[UU[11]] / UU[1], console.log(EU(pU[UU[1]])), console.log(EU(pU[U … [truncated]
```

#### 816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23045-L23046` → after: `L86304-L86309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R86304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L86304-L86309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L86304-L86309) · [Before (L23045-L23046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23045-L23046)

```diff
-             const Om = Ym.currentUrl.getSearchParam(mm);
-             return Ym.currentUrl.removeSearchParam(mm), gm.siteUsed === Qm && am.test(Om) ? (cm.i.setItem(xm, Om), Om) : (cm.i.removeItem(xm), console.warn(`Ignoring ${Xm} that analytics would refuse, or passed outside ${Qm}`, Om), null)
+             "QdZwdS" in pU && HU(), EU[UU[9]] = dU[EU[UU[2]]]
+           } catch {
+             function sU(...pU) {
+               pU[UU[0]] = UU[2]
+             }
+             "FSo5rv" in pU && sU()
```

#### 817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23048-L23052` → after: `L86311-L86631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R86311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L86311-L86631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L86311-L86631) · [Before (L23048-L23052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23048-L23052)

```diff
-           const um = bm ? Dm("iosVersion", "mobileAppIosVersion", "mobileIos", /^\d+(\.\d+){0,2}$/, "an iOS version") : null;
- 
-           function Pm(mm) {
-             const xm = null === mm ? NaN : parseInt(mm, 10);
-             return Number.isNaN(xm) ? null : xm
+           cU(dU[EU[UU[2]]] = XU, aU = {
+             [UU[25]]: EU[UU[2]],
+             [UU[26] + UU[27]]: EU[UU[9]]
+           })
+         }, HU = (...XU) => (XU[UU[0]] = UU[4], "cWl3p6" in pU && function(...pU) {
+           cU(pU[UU[0]] = UU[2], pU[-UU[24]] = function(...pU) {
+             if (cU(pU[UU[0]] = UU[4], pU[UU[9]] = pU[UU[2]].length), pU[UU[9]] < UU[1]) return UU[2];
+             if (cU(pU[-UU[14]] = Math.max(...pU[UU[2]]), pU[UU[15]] = Math.min(...pU[UU[2]])), pU[-UU[14]] === pU[UU[15]]) return UU[2];
+             for (cU(pU[-UU[19]] = Array(pU[UU[9]] - UU[4]).fill(Number.MAX_SAFE_INTEGER), pU[UU[20]] = Array(pU[UU[9]] - UU[4]).fill(Number.MIN_SAFE_INTEGER), pU[UU[18]] = Math.ceil((pU[-UU[14]] - pU[UU[15]]) / (pU[UU[9]] - UU[4])), pU[UU[17]] = UU[2]), pU[UU[16]] = UU[2]; pU[UU[ … [truncated]
+             for (cU(pU[UU[22]] = Number.MIN_SAFE_INTEGER, pU[UU[23]] = pU[UU[15]]), pU[UU[21]] = UU[2]; pU[UU[21]] < pU[UU[9]] - UU[4]; pU[UU[21]]++) pU[-UU[19]][pU[UU[21]]] === Number.MAX_SAFE_INTEGER && pU[UU[20]][pU[UU[21]]] === Number.MIN_SAFE_INTEGER || cU(pU[UU[22]] = Math. … [truncated]
+             return pU[UU[22]] = Math.max(pU[UU[22]], pU[-UU[14]] - pU[UU[23]]), pU[UU[22]]
+           }, console.log(pU[-UU[24]]))
+         }(), aU && aU[UU[25]] === XU[UU[2]] ? {
+           [UU[26] + UU[27]]: aU[UU[26] + UU[27]],
+           reports: EU
+         } : UU[13])
+ ... (305 more added lines; see GitHub link above)
```

#### 818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23054-L23063` → after: `L86633-L86643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R86633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L86633-L86643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L86633-L86643) · [Before (L23054-L23063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23054-L23063)

```diff
-           const tm = "mobileAppDevice";
- 
-           function Jm(mm) {
-             const {
-               maker: xm,
-               model: Qm,
-               playServices: nm
-             } = null !== mm && void 0 !== mm ? mm : {}, gm = mm => "string" === typeof mm && Xm.j.test(mm) ? mm : "", Ym = {
-               maker: gm(xm),
-               model: gm(Qm)
+           null === XU ? (XU = 65533, dU = 1) : XU > 65535 && (XU -= 65536, EU.push(XU >>> 10 & 1023 | 55296), XU = 56320 | 1023 & XU), EU.push(XU), cU += dU
+         }
+         return BU(EU)
+       }
+       pU.kMaxLength = dU, sU.TYPED_ARRAY_SUPPORT = function() {
+         try {
+           const UU = new Uint8Array(1),
+             pU = {
+               foo: function() {
+                 return 42
+               }
```

#### 819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23065-L23109` → after: `L86645-L87086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R86645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L86645-L87086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L86645-L87086) · [Before (L23065-L23109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23065-L23109)

```diff
-             return "string" === typeof nm && (0, Om.g)(am.Y, nm) && (Ym.playServices = nm), "" === Ym.maker && "" === Ym.model && void 0 === Ym.playServices ? null : Ym
-           }
-           const Am = bm ? function() {
-               const mm = ["deviceMaker", "deviceModel", "playServices"],
-                 [xm, Qm, am] = mm.map((mm => Ym.currentUrl.getSearchParam(mm)));
-               if (null === xm && null === Qm && null === am) return "mobileAndroid" === gm.siteUsed ? Jm(cm.i.getItem(tm)) : null;
-               for (const Om of mm) Ym.currentUrl.removeSearchParam(Om);
-               const Xm = "mobileAndroid" === gm.siteUsed ? Jm({
-                 maker: xm,
-                 model: Qm,
-                 playServices: am
-               }) : null;
-               return null === Xm ? (cm.i.removeItem(tm), console.warn("Ignoring a device passed outside the Android app, or none analytics would take", {
-                 maker: xm,
-                 model: Qm,
-                 playServices: am
- ... (29 more removed lines; see GitHub link above)
+           return Object.setPrototypeOf(pU, Uint8Array.prototype), Object.setPrototypeOf(UU, pU), 42 === UU.foo()
+         } catch (UU) {
+           return !1
+         }
+       }(), sU.TYPED_ARRAY_SUPPORT || "undefined" === typeof console || "function" !== typeof console.error || console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."), Object.def … [truncated]
+         enumerable: !0,
+         get: function() {
+           if (sU.isBuffer(this)) return this.buffer
+         }
+       }), Object.defineProperty(sU.prototype, "offset", {
+         enumerable: !0,
+         get: function() {
+           if (sU.isBuffer(this)) return this.byteOffset
+         }
+       }), sU.poolSize = 8192, sU.from = function(UU, pU, aU) {
+         return hU(UU, pU, aU)
+ ... (426 more added lines; see GitHub link above)
```

#### 820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23111-L23126` → after: `L87088-L87089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87088-L87089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87088-L87089) · [Before (L23111-L23126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23111-L23126)

```diff
- 
-           function sm() {
-             const mm = Tm;
-             return Tm = null, mm
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => gm,
-             e: () => Xm,
-             g: () => Om,
-             i: () => nm
-           });
-           var am = Qm(892);
- 
-           function Xm(mm) {
-             return "object" === typeof mm && null !== mm && !Array.isArray(mm)
+           get code() {
+             return UU
```

#### 821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23128-L23130` → after: `L87091-L87097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87091-L87097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87091-L87097) · [Before (L23128-L23130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23128-L23130)

```diff
- 
-           function Om(mm, xm) {
-             return mm.includes(xm)
+           set code(UU) {
+             Object.defineProperty(this, "code", {
+               configurable: !0,
+               enumerable: !0,
+               value: UU,
+               writable: !0
+             })
```

#### 822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23132-L23134` → after: `L87099-L87100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87099-L87100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87099-L87100) · [Before (L23132-L23134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23132-L23134)

```diff
- 
-           function nm(mm) {
-             return mm.filter((mm => mm !== am.g))
+           toString() {
+             return `${this.name} [${UU}]: ${this.message}`
```

#### 823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23136-L23209` → after: `L87102-L87466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87102-L87466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87102-L87466) · [Before (L23136-L23209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23136-L23209)

```diff
-           class gm {
-             constructor(mm, xm, Qm) {
-               this.fields = mm, this.where = xm, this.errors = Qm
-             }
-             fail(mm) {
-               this.errors.push(`${this.where}${mm}`)
-             }
-             onlyKnown(mm) {
-               for (const xm of Object.keys(this.fields)) mm.includes(xm) || this.fail(`unknown field ${JSON.stringify(xm)}`)
-             }
-             has(mm) {
-               return void 0 !== this.fields[mm]
-             }
-             string(mm, xm, Qm) {
-               var am;
-               const Xm = null !== (am = this.fields[mm]) && void 0 !== am ? am : Qm;
- ... (58 more removed lines; see GitHub link above)
+         }
+       }
+ 
+       function kU(UU) {
+         let pU = "",
+           aU = UU.length;
+         const EU = "-" === UU[0] ? 1 : 0;
+         for (; aU >= EU + 4; aU -= 3) pU = `_${UU.slice(aU-3,aU)}${pU}`;
+         return `${UU.slice(0,aU)}${pU}`
+       }
+ 
+       function oU(UU, pU, aU) {
+         mU(pU, "offset"), void 0 !== UU[pU] && void 0 !== UU[pU + aU] || wU(pU, UU.length - (aU + 1))
+       }
+ 
+       function gU(UU, pU, aU, EU, cU, XU) {
+ ... (349 more added lines; see GitHub link above)
```

#### 824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23211-L23227` → after: `L87468-L87609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87468-L87609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87468-L87609) · [Before (L23211-L23227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23211-L23227)

```diff
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => um,
-             f: () => Pm,
-             h: () => tm,
-             l: () => Dm
-           });
-           var am = Qm(454),
-             Xm = Qm(1067),
-             Om = Qm(32),
-             nm = Qm(1070),
-             gm = Qm(1027);
-           const Ym = "ios27WebGpuPause",
-             cm = "ios26AppPackPause",
-             Km = "shaderPackPauseNoticed",
- ... (1 more removed lines; see GitHub link above)
+           }), (EU => {
+             if (aU(), this.timers.delete(cU), clearTimeout(cU), UU === this.generation)
+               if (pU === this.attemptId) {
+                 if (TU(EU)) return this.lastError = EU, this.unsettled > 0 ? (console.warn("Can't reconnect with this attempt, waiting for an earlier one still under way", EU), this.refusalParked = !0, this.attemptId++, void(this.attemptInFlight = !1)) : (console.warn("Can't reco … [truncated]
+                 console.warn("Reconnect attempt failed, retrying", EU), this.onAttemptFailed(pU, EU)
+               } else this.giveUpIfRefused()
+           }))
+         }
+         endIfSessionOver() {
+           return !this.listener.isSessionLive() && (console.warn("The game session ended while reconnecting"), this.stop(), !0)
+         }
+         onAttemptFailed(UU, pU) {
+           UU === this.attemptId && (this.lastError = pU, this.attemptId++, this.attemptInFlight = !1, this.failures++, this.retryTimer = this.schedule((() => {
+             this.retryTimer = null, this.attempt()
+           }), qU(this.failures, this.random)))
+         }
+ ... (126 more added lines; see GitHub link above)
```

#### 825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23229-L23234` → after: `L87611-L87613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87611-L87613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87611-L87613) · [Before (L23229-L23234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23229-L23234)

```diff
-           function em(mm, xm, Qm, am) {
-             return mm ? (Xm = xm, ym.includes(Xm) ? xm : Qm ? am ? "bothNoticeDue" : "packNoticeDue" : am ? "webGpuNoticeDue" : null) : null;
-             var Xm
-           }
-           let Fm = null,
-             bm = null;
+       function WU(...UU) {
+         return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = fU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+       }
```

#### 826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23236-L23238` → after: `L87615-L87617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87615-L87617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87615-L87617) · [Before (L23236-L23238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23236-L23238)

```diff
-           function Vm(mm) {
-             return "packsOnly" === mm ? cm : Ym
-           }
+       function qU(...UU) {
+         return UU[TU[13]] = TU[2], typeof nc !== TU[18] && nc ? (new nc).decode(new Mc(UU[TU[1]])) : typeof Kc !== TU[18] && Kc ? Kc.from(UU[TU[1]]).toString("utf-8") : Cc(UU[TU[1]])
+       }
```

#### 827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23240-L23249` → after: `L87619-L87633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87619-L87633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87619-L87633) · [Before (L23240-L23249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23240-L23249)

```diff
-           function Dm(mm) {
-             bm = mm;
-             try {
-               const xm = Vm(mm),
-                 Qm = Om.f.getItem(xm),
-                 Ym = "guard" === mm && (!0 === Om.f.getItem(am.Uc) || !0 === Om.f.getItem(nm.e)),
-                 cm = !(!0 === Om.f.getItem(Km)) && !0 === Om.f.getItem(Xm.c);
-               Fm = em(null !== mm, Qm, cm, Ym), null !== Fm && Fm !== Qm && ("guard" === mm && (Om.f.removeItem(am.Uc), (0, gm.b)(), Om.f.removeItem(nm.e)), Om.f.setItem(xm, Fm))
-             } catch (xm) {
-               console.error("Failed to read the iOS 27 WebGPU pause", xm)
+       function lU() {}
+ 
+       function RU(UU, pU, aU, EU = {}, cU, XU, dU, HU, sU) {
+         if (dU || (dU = function(...UU) {
+             function pU(...UU) {
+               for (PU(UU[TU[13]] = TU[2], UU[TU[2]] = 'Y`,HF<z+C}ud/So53%R&"g;i(ePIkUvW~)aVJrwL?>!c^E*71b[B4GN=:xT2y0D9.68|nM_ps$qX{h@]jt#fAmlQOKZ', UU[TU[49]] = "" + (UU[TU[1]] || ""), UU[TU[50]] = UU[TU[49]].length, UU[TU[51]] = [], UU[TU[17]] = TU[1], UU[TU[24]] = TU[1], UU[TU … [truncated]
+                 if (UU[TU[6]] = UU[TU[2]].indexOf(UU[TU[49]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+                   if (UU[TU[33]] < TU[1]) UU[TU[33]] = UU[TU[6]];
+                   else {
+                     PU(UU[TU[33]] += UU[TU[6]] * TU[34], UU[TU[17]] |= UU[TU[33]] << UU[TU[24]], UU[TU[24]] += (UU[TU[33]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                     do {
+                       PU(UU[TU[51]].push(UU[TU[17]] & TU[12]), UU[TU[17]] >>= TU[11], UU[TU[24]] -= TU[11])
+                     } while (UU[TU[24]] > TU[7]);
+                     UU[TU[33]] = -TU[2]
+                   } return UU[TU[33]] > -TU[2] && UU[TU[51]].push((UU[TU[17]] | UU[TU[33]] << UU[TU[24]]) & TU[12]), qU(UU[TU[51]])
```

#### 828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23251` → after: `L87635-L87678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87635-L87678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87635-L87678) · [Before (L23251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23251)

```diff
-           }
+             UU[TU[13]] = TU[1];
+             const aU = require("path"),
+               {
+                 version: EU
+               } = require("../../package"),
+               {
+                 version: cU
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: XU
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: dU
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), aU.resolve(__dirname, WU(89) + function(...UU) {
+               return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+ ... (28 more added lines; see GitHub link above)
```

#### 829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23253-L23255` → after: `L87680-L87715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87680-L87715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87680-L87715) · [Before (L23253-L23255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23253-L23255)

```diff
-           function um() {
-             return null !== bm
-           }
+               function aU(...UU) {
+                 return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+               }
+               aU(92) in lU && function(...UU) {
+                 PU(UU[TU[13]] = TU[1], UU[TU[54]] = function(...pU) {
+                   return pU[TU[13]] = TU[20], UU[TU[2]]({}, pU[TU[1]], pU[TU[2]])
+                 }, UU[TU[2]] = function(...pU) {
+                   if (PU(pU[TU[13]] = TU[22], pU[TU[22]] = {}), pU[TU[1]][pU[TU[2]] + pU[TU[20]]] !== TU[19]) return pU[TU[1]][pU[TU[2]] + pU[TU[20]]];
+                   if (pU[TU[2]] === pU[TU[20]]) return TU[52];
+                   for (pU[TU[0]] = TU[1]; pU[TU[0]] < pU[TU[2]].length; pU[TU[0]]++) pU[TU[22]][pU[TU[2]][pU[TU[0]]]] === TU[19] && (pU[TU[22]][pU[TU[2]][pU[TU[0]]]] = TU[1]), pU[TU[22]][pU[TU[20]][pU[TU[0]]]] === TU[19] && (pU[TU[22]][pU[TU[20]][pU[TU[0]]]] = TU[1]), PU(pU[TU[22 … [truncated]
+                   for (pU[TU[14]] in pU[TU[22]])
+                     if (pU[TU[22]][pU[TU[14]]] !== TU[1]) return pU[TU[1]][pU[TU[2]] + pU[TU[20]]] = TU[42], TU[42];
+                   for (pU[-TU[53]] = TU[2]; pU[-TU[53]] < pU[TU[2]].length; pU[-TU[53]]++)
+                     if (UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(TU[1], pU[-TU[53]]), pU[TU[20]].substr(TU[1], pU[-TU[53]])) && UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(pU[-TU[53]]), pU[TU[20]].substr(pU[-TU[53]])) || UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(TU[1], pU[-TU[53]]), pU[TU[20] … [truncated]
+                   return pU[TU[1]][pU[TU[2]] + pU[TU[20]]] = TU[42], TU[42]
+                 }, console.log(UU[TU[54]]))
+ ... (20 more added lines; see GitHub link above)
```

#### 830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23257-L23258` → after: `L87717-L87736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87717-L87736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87717-L87736) · [Before (L23257-L23258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23257-L23258)

```diff
-           function Pm() {
-             return "packNoticeDue" === Fm ? "pack" : "webGpuNoticeDue" === Fm ? "webGpu" : "bothNoticeDue" === Fm ? "both" : null
+                 function XU(...UU) {
+                   return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+                 }
+                 const dU = EU + Math[XU(94)](UU[TU[2]][XU(95)]() * (UU[-TU[55]][XU(96)] - EU));
+                 [UU[-TU[55]][EU], UU[-TU[55]][dU]] = [UU[-TU[55]][dU], UU[-TU[55]][EU]]
+               }
+               return UU[-TU[55]]
+             }
+           }), pU === XU(97) + XU(98) && (rU = []), pU === XU(99) + XU(100)) {
+           function hU(...UU) {
+             for (PU(UU[TU[13]] = TU[2], UU[TU[2]] = 'JrdyqH+NgRv<Yku,"nx4lfZ16XzwmK*Cs0=o|#U_[~.W5:?G%pB&/c>@b2]`!398}Q{;E7^(a$htA)jFTLOPIDVeSMi', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[TU[56]] = UU[TU[20]].length, UU[-TU[57]] = [], UU[-TU[31]] = TU[1], UU[TU[24]] = TU[1], UU[TU … [truncated]
+               if (UU[TU[6]] = UU[TU[2]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+                 if (UU[TU[33]] < TU[1]) UU[TU[33]] = UU[TU[6]];
+                 else {
+                   PU(UU[TU[33]] += UU[TU[6]] * TU[34], UU[-TU[31]] |= UU[TU[33]] << UU[TU[24]], UU[TU[24]] += (UU[TU[33]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                   do {
+ ... (4 more added lines; see GitHub link above)
```

#### 831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23261-L23263` → after: `L87739-L87740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87739-L87740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87739-L87740) · [Before (L23261-L23263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23261-L23263)

```diff
-           function tm() {
-             const mm = Pm();
-             null !== mm && ("webGpu" !== mm && Om.f.setItem(Km, !0), Fm = "paused", Om.f.setItem(Vm(bm), Fm))
+           function DU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = hU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23275-L23276` → after: `L87743-L87750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87743-L87750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87743-L87750) · [Before (L23275-L23276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23275-L23276)

```diff
-           function nm(mm) {
-             null === mm ? am.f.removeItem(Xm) : am.f.setItem(Xm, "none" !== mm), "builtIn" === mm ? am.f.setItem(Om, !0) : am.f.removeItem(Om)
+           function vU(...UU) {
+             PU(UU[TU[13]] = TU[1], UU[TU[10]] = function(...UU) {
+               for (PU(UU[TU[13]] = TU[2], UU[-TU[58]] = TU[1], UU[-TU[61]] = {}, UU[TU[22]] = TU[1], UU[TU[21]] = TU[1], UU[TU[8]] = TU[1], UU[-TU[60]] = UU[TU[1]].length), UU[TU[59]] = TU[1]; UU[TU[59]] < UU[-TU[60]]; UU[TU[59]]++) {
+                 for (PU(UU[-TU[61]] = {}, UU[TU[22]] = TU[1], UU[TU[21]] = TU[2]), UU[TU[11]] = UU[TU[59]] + TU[2]; UU[TU[11]] < UU[-TU[60]]; UU[TU[11]]++) UU[TU[1]][UU[TU[59]]].x !== UU[TU[1]][UU[TU[11]]].x || UU[TU[1]][UU[TU[59]]].y !== UU[TU[1]][UU[TU[11]]].y ? (UU[TU[1]][UU[T … [truncated]
+                 PU(UU[TU[22]] += UU[TU[21]], UU[-TU[58]] = Math.max(UU[-TU[58]], UU[TU[22]]))
+               }
+               return UU[-TU[58]]
+             }, console.log(UU[TU[10]]))
```

#### 833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23279-L23299` → after: `L87753-L87754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87753-L87754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87753-L87754) · [Before (L23279-L23299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23279-L23299)

```diff
-           function gm() {
-             return !0 === am.f.getItem(Om)
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am
-           });
-           const am = "useWebGpu"
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Xm
-           });
-           var am = Qm(972);
-           const Xm = "undefined" !== typeof navigator && (Om = navigator.userAgent, (0, am.e)(Om));
-           var Om
-         }, , , , , (mm, xm, Qm) => {
- ... (5 more removed lines; see GitHub link above)
+           function AU(...pU) {
+             var aU;
```

#### 834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23301-L23314` → after: `L87756-L87771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87756-L87771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87756-L87771) · [Before (L23301-L23314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23301-L23314)

```diff
-           function Om(mm, xm, Qm) {
-             if ("windows" !== mm && "Windows" !== (null === Qm || void 0 === Qm ? void 0 : Qm.platform)) return !1;
-             const am = function(mm, xm) {
-               var Qm;
-               const am = null === xm || void 0 === xm || null === (Qm = xm.brands) || void 0 === Qm ? void 0 : Qm.find((mm => "Chromium" === mm.brand)),
-                 Xm = void 0 === am ? NaN : Number(am.version);
-               if (Number.isInteger(Xm) && Xm > 0) return Xm;
-               if (/(?:^|[\s(;])Edge\/\d/.test(mm)) return null;
-               const Om = /(?:^|[\s(;])(?:Headless)?Chrome\/(\d{1,4})(?![\d])/.exec(mm);
-               return null === Om ? null : Number(Om[1])
-             }(xm, Qm);
-             return null !== am && am <= Xm
-           }
-           let nm = null;
+             function cU(UU) {
+               var pU, aU, EU, cU, XU, dU, HU;
+               for (PU(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = TU[1], XU = TU[1], dU = -TU[2]), HU = TU[1]; HU < aU; HU++) {
+                 var sU = 'ERWMTs!fj+0]$Xeplv@o|%Y6kh*LDU(aJ_tQC2u"wdSyBGAIqPnb1K^F`Om#r;ZV3?g}75>NH=c/x&89,~[{4<z:).i'.indexOf(pU[HU]);
+                 if (sU !== -TU[2])
+                   if (dU < TU[1]) dU = sU;
+                   else {
+                     PU(dU += sU * TU[34], cU |= dU << XU, XU += (dU & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                     do {
+                       PU(EU.push(cU & TU[12]), cU >>= TU[11], XU -= TU[11])
+                     } while (XU > TU[7]);
+                     dU = -TU[2]
+                   }
+               }
+               return dU > -TU[2] && EU.push((cU | dU << XU) & TU[12]), qU(EU)
+             }
```

#### 835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23316-L23324` → after: `L87773-L87787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87773-L87787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87773-L87787) · [Before (L23316-L23324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23316-L23324)

```diff
-           function gm() {
-             return nm ??= function() {
-               try {
-                 var mm, xm;
-                 if ("undefined" === typeof navigator) return !1;
-                 const Qm = null !== (mm = navigator.userAgentData) && void 0 !== mm ? mm : null;
-                 return Om((0, am.pageOperatingSystem)(), null !== (xm = navigator.userAgent) && void 0 !== xm ? xm : "", Qm)
-               } catch {
-                 return !1
+             function XU(...UU) {
+               return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+             }
+             return pU[TU[13]] = TU[1], XU(102) in lU && function(...UU) {
+               function pU(...UU) {
+                 for (PU(UU[TU[13]] = TU[2], UU[-TU[62]] = 'klSV?Yqu$D^T<c4vAL:Xs`gn_W>KhBM1Zbexa|5NRGfjJ;!73HUQp&]ydwF@zP/rO)i,2E.t6moI{"0[+=#89%}*(~C', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[-TU[63]] = UU[TU[20]].length, UU[TU[65]] = [], UU[TU[8]] = TU[1], UU[-TU[64]] = TU[1],  … [truncated]
+                   if (UU[TU[6]] = UU[-TU[62]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+                     if (UU[TU[7]] < TU[1]) UU[TU[7]] = UU[TU[6]];
+                     else {
+                       PU(UU[TU[7]] += UU[TU[6]] * TU[34], UU[TU[8]] |= UU[TU[7]] << UU[-TU[64]], UU[-TU[64]] += (UU[TU[7]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                       do {
+                         PU(UU[TU[65]].push(UU[TU[8]] & TU[12]), UU[TU[8]] >>= TU[11], UU[-TU[64]] -= TU[11])
+                       } while (UU[-TU[64]] > TU[7]);
+                       UU[TU[7]] = -TU[2]
+                     } return UU[TU[7]] > -TU[2] && UU[TU[65]].push((UU[TU[8]] | UU[TU[7]] << UU[-TU[64]]) & TU[12]), qU(UU[TU[65]])
```

#### 836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23326-L23363` → after: `L87789-L87791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87789-L87791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87789-L87791) · [Before (L23326-L23363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23326-L23363)

```diff
-             }(), nm
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
-           });
-           const am = Object.keys({
-             toastAndTray: !0,
-             trayOnly: !0,
-             off: !0
-           })
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => nm,
-             d: () => am,
-             e: () => Om,
- ... (22 more removed lines; see GitHub link above)
+ 
+               function aU(...UU) {
+                 return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23418-L23427` → after: `L87794-L87799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87794-L87799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87794-L87799) · [Before (L23418-L23427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23418-L23427)

```diff
-           function Pm(mm) {
-             um = mm
-           }
-           const tm = "recoveredGuestId",
-             Jm = "recoveredGuestIdPT",
-             Am = {
-               partitioned: !0
-             },
-             Zm = "guestTokenStore",
-             km = "guestTokenStorePT";
+               function EU(...UU) {
+                 UU[TU[13]] = TU[2];
+                 const pU = {};
+                 for (let aU of UU[TU[1]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + TU[2] || TU[2];
+                 return pU
+               }
```

#### 838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23429-L23432` → after: `L87801-L87808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87801-L87808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87801-L87808) · [Before (L23429-L23432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23429-L23432)

```diff
-           function om(mm) {
-             const xm = Ym.b.getItem(mm);
-             return (0, Ym.m)(xm) ? xm : null
-           }
+               function cU(...UU) {
+                 UU[TU[13]] = TU[20];
+                 const pU = buildCharMap(UU[TU[1]]),
+                   aU = buildCharMap(UU[TU[2]]);
+                 for (let EU in pU)
+                   if (pU[EU] !== aU[EU]) return TU[42];
+                 return Object.keys(pU).length !== Object.keys(aU).length ? TU[42] : TU[52]
+               }
```

#### 839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23434-L23436` → after: `L87810-L87847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87810-L87847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87810-L87847) · [Before (L23434-L23436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23434-L23436)

```diff
-           function Sm() {
-             const mm = Ym.f.getItem(Dm);
-             return "string" === typeof mm ? mm : null
+               function XU(...UU) {
+                 UU[TU[13]] = TU[2];
+                 return dU(UU[TU[1]]) !== 1 / 0
+               }
+ 
+               function dU(...UU) {
+                 if (UU[TU[13]] = TU[2], !UU[TU[1]]) return -TU[2];
+                 const pU = dU(UU[TU[1]].left),
+                   aU = dU(UU[TU[1]].right),
+                   EU = Math.abs(pU - aU);
+                 if (pU === 1 / 0 || aU === 1 / 0 || EU > TU[2]) return 1 / 0;
+                 return Math.max(pU, aU) + TU[2]
+               }
+               UU[TU[13]] = TU[1], window[aU(103) + aU(104) + aU(105) + TU[83]] = {
+                 buildCharacterMap: EU,
+                 isAnagrams: cU,
+ ... (22 more added lines; see GitHub link above)
```

#### 840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23439-L23444` → after: `L87850-L87851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87850-L87851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87850-L87851) · [Before (L23439-L23444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23439-L23444)

```diff
-           function Tm(mm, xm) {
-             const Qm = om(mm);
-             return null === Qm ? null : {
-               token: Qm,
-               recoveredGuestId: om(xm)
-             }
+           function MU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = nU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23447-L23452` → after: `L87854-L87876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87854-L87876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87854-L87876) · [Before (L23447-L23452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23447-L23452)

```diff
-           function rm() {
-             const mm = Sm(),
-               xm = Ym.f.getItem(tm);
-             return null === mm ? null : {
-               token: mm,
-               recoveredGuestId: "string" === typeof xm ? xm : null
+           function KU(...UU) {
+             function pU() {}
+             UU[TU[13]] = TU[1], PU(UU[-TU[82]] = function(...UU) {
+               for (PU(UU[TU[13]] = TU[20], UU[-TU[80]] = TU[1], UU[TU[22]] = TU[1], UU[TU[10]] = new pU(TU[1]), UU[TU[15]] = UU[TU[10]], UU[TU[79]] = UU[TU[1]], UU[TU[9]] = UU[TU[2]]); UU[TU[79]] !== TU[72] || UU[TU[9]] !== TU[72];) PU(UU[TU[22]] = (UU[TU[79]] ? UU[TU[79]].val :  … [truncated]
+               return UU[-TU[80]] && (UU[TU[15]].next = new pU(UU[-TU[80]])), UU[TU[10]].next
+             }, console.log(UU[-TU[82]]))
+           }
+           MU(116) + "5" in lU && KU(), HU = sU[UU]()
+         }
+         if (aU === XU(117) + XU(118)) {
+           function fU(UU) {
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (PU(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = TU[1], XU = TU[1], dU = -TU[2]), HU = TU[1]; HU < aU; HU++) {
+               var sU = 'EwGAYgTBIikoFDbLWVJhlenax]H2(j[$P9O8zpqXc.y6M%#01f+dK|N>^tvCS5<uQm=rR3;U~`}Z*s&:@/,"!4)7{?_'.indexOf(pU[HU]);
+               if (sU !== -TU[2])
+                 if (dU < TU[1]) dU = sU;
+ ... (7 more added lines; see GitHub link above)
```

#### 842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23456-L23457` → after: `L87881-L87882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87881-L87882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87881-L87882) · [Before (L23456-L23457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23456-L23457)

```diff
-           function dm() {
-             return Tm(Vm, Jm)
+           function RU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = fU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23460-L23461` → after: `L87891-L87951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87891-L87951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87891-L87951) · [Before (L23460-L23461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23460-L23461)

```diff
-           function sm() {
-             return (0, Fm.h)() && "crazygames" === em.siteUsed && (0, nm.h)(navigator.userAgent)
+       function FU(...UU) {
+         function pU(...UU) {
+           for (PU(UU[TU[13]] = TU[2], UU[TU[28]] = 'Faij}4A9>#w6oT+^<|;BOEMX?)*z@.3!ymUPtsxG~(]`5kcNRCL8:7,J$Qq/bIY%r12=df{Hen_g&v"uhWSlZ0KpDV[', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[TU[22]] = UU[TU[20]].length, UU[TU[21]] = [], UU[TU[74]] = TU[1], UU[TU[9]] = TU[1], UU[TU[33] … [truncated]
+             if (UU[TU[6]] = UU[TU[28]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+               if (UU[TU[33]] < TU[1]) UU[TU[33]] = UU[TU[6]];
+               else {
+                 PU(UU[TU[33]] += UU[TU[6]] * TU[34], UU[TU[74]] |= UU[TU[33]] << UU[TU[9]], UU[TU[9]] += (UU[TU[33]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                 do {
+                   PU(UU[TU[21]].push(UU[TU[74]] & TU[12]), UU[TU[74]] >>= TU[11], UU[TU[9]] -= TU[11])
+                 } while (UU[TU[9]] > TU[7]);
+                 UU[TU[33]] = -TU[2]
+               } return UU[TU[33]] > -TU[2] && UU[TU[21]].push((UU[TU[74]] | UU[TU[33]] << UU[TU[9]]) & TU[12]), qU(UU[TU[21]])
+         }
+         UU[TU[13]] = TU[1],
+           function(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+ ... (45 more added lines; see GitHub link above)
```

#### 844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23464-L23472` → after: `L87954-L87969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87954-L87969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87954-L87969) · [Before (L23464-L23472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23464-L23472)

```diff
-           function Gm() {
-             var mm, xm, Qm;
-             return null !== (mm = null !== (xm = null !== (Qm = sm() ? function() {
-               const mm = fm(dm()),
-                 xm = fm(rm());
-               if (null === mm || null === xm) return null !== mm && void 0 !== mm ? mm : xm;
-               const Qm = wm(mm, Um());
-               return Qm > 0 && wm(xm, Nm()) > Qm ? xm : mm
-             }() : null) && void 0 !== Qm ? Qm : Tm(bm, tm)) && void 0 !== xm ? xm : dm()) && void 0 !== mm ? mm : rm()
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+           }
+           throw UU[TU[13]] = TU[1], new Error(aU(TU[49]))
+         }) => {
+           function pU(...UU) {
+             for (PU(UU[TU[13]] = TU[2], UU[TU[28]] = '3UJaijAdnHflDtbXmk%>Q)se#=4!qv"x2c5/0r[6^,+~TPL|y&R*91ES(8pM}@KG$B:._{o]YOwFu;<WIC`?7zgNVhZ', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[TU[22]] = UU[TU[20]].length, UU[TU[10]] = [], UU[TU[8]] = TU[1], UU[TU[9]] = TU[1], UU[TU[7] … [truncated]
+               if (UU[-TU[41]] = UU[TU[28]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[-TU[41]] !== -TU[2])
+                 if (UU[TU[7]] < TU[1]) UU[TU[7]] = UU[-TU[41]];
+                 else {
+                   PU(UU[TU[7]] += UU[-TU[41]] * TU[34], UU[TU[8]] |= UU[TU[7]] << UU[TU[9]], UU[TU[9]] += (UU[TU[7]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                   do {
+                     PU(UU[TU[10]].push(UU[TU[8]] & TU[12]), UU[TU[8]] >>= TU[11], UU[TU[9]] -= TU[11])
+                   } while (UU[TU[9]] > TU[7]);
+                   UU[TU[7]] = -TU[2]
+                 } return UU[TU[7]] > -TU[2] && UU[TU[10]].push((UU[TU[8]] | UU[TU[7]] << UU[TU[9]]) & TU[12]), qU(UU[TU[10]])
```

#### 845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23475-L23476` → after: `L87972-L87978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87972-L87978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87972-L87978) · [Before (L23475-L23476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23475-L23476)

```diff
-           function fm(mm) {
-             return null === mm || null === lm(mm.token) ? null : mm
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+           }
+           const EU = new Set(process.argv.slice(TU[20]));
+           if (!EU.has(aU(83))) {
+             if (EU.size !== TU[2]) return TU[42];
+             if (!EU.has("-v")) return TU[42]
```

#### 846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23479-L23483` → after: `L87994-L87995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R87994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L87994-L87995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L87994-L87995) · [Before (L23479-L23483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23479-L23483)

```diff
-           function hm(mm) {
-             const [xm, Qm = ""] = "string" === typeof mm ? mm.split(".") : [""];
-             return {
-               number: Number.parseInt(xm) || 0,
-               guestId: Qm
+             function cU(UU) {
+               return typeof VU[UU] === TU[18] ? VU[UU] = EU(bU[UU]) : VU[UU]
```

#### 847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23487-L23488` → after: `L88013-L88014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88013-L88014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88013-L88014) · [Before (L23487-L23488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23487-L23488)

```diff
-           function Um() {
-             return hm(om(km))
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23491-L23492` → after: `L88052-L88373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88052-L88373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88052-L88373) · [Before (L23491-L23492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23491-L23492)

```diff
-           function Nm() {
-             return hm(Ym.f.getItem(Zm))
+             function aU(UU) {
+               return typeof VU[UU] === TU[18] ? VU[UU] = pU(bU[UU]) : VU[UU]
+             }
+             return aU(TU[85]) in lU && function(...UU) {
+               var pU;
+               PU(UU[TU[13]] = TU[1], pU = function(UU) {
+                 PU(this.capacity = UU, this.length = TU[1], this.map = {}, this.head = TU[72], this.tail = TU[72])
+               }, pU.prototype.get = function(...UU) {
+                 var pU;
+                 return PU(UU[TU[13]] = TU[2], pU = this.map[UU[TU[1]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -TU[2]
+               }, pU.prototype.put = function(UU, pU) {
+                 this.map[UU] ? (this.remove(this.map[UU]), this.insert(UU, pU)) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU, pU)) : (this.insert(UU, pU), this.length++)
+               }, pU.prototype.remove = function(...UU) {
+                 PU(UU[TU[13]] = TU[2], UU[TU[2]] = UU[TU[1]].prev, UU[TU[20]] = UU[TU[1]].next), UU[TU[20]] && (UU[TU[20]].prev = UU[TU[2]]), UU[TU[2]] && (UU[TU[2]].next = UU[TU[20]]), this.head === UU[TU[1]] && (this.head = UU[TU[20]]), this.tail === UU[TU[1]] && (this.tail = U … [truncated]
+               }, pU.prototype.insert = function(...UU) {
+                 PU(UU[TU[13]] = TU[20], UU[-TU[92]] = new List(UU[TU[1]], UU[TU[2]]), this.tail ? (this.tail.next = UU[-TU[92]], UU[-TU[92]].prev = this.tail, this.tail = UU[-TU[92]]) : (this.tail = UU[-TU[92]], this.head = UU[-TU[92]]), this.map[UU[TU[1]]] = UU[-TU[92]])
+ ... (306 more added lines; see GitHub link above)
```

#### 849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23495-L23500` → after: `L88376-L88397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88376-L88397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88376-L88397) · [Before (L23495-L23500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23495-L23500)

```diff
-           function wm(mm, xm) {
-             let {
-               number: Qm,
-               guestId: am
-             } = xm;
-             return am === lm(mm.token) ? Qm : 0
+           function cU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = EU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+           }
+           return cU(112), rc[54]
+         }
+         const aU = [];
+         for (const XU of UU) {
+           function dU(UU) {
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+               var sU = 'YxohUAtEFTZWlgHejLJbR~im9K)sNIP(X&42@>Vu|:3}5v;w$y6#?[zB7!/=+%_QM.18"qnCr<k,f`*d]DGSac^0Op{'.indexOf(pU[HU]);
+               if (sU !== -rc[0])
+                 if (dU < rc[2]) dU = sU;
+                 else {
+                   ic(dU += sU * rc[34], cU |= dU << XU, XU += (dU & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                   do {
+ ... (6 more added lines; see GitHub link above)
```

#### 850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23503-L23504` → after: `L88400-L88401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88400-L88401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88400-L88401) · [Before (L23503-L23504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23503-L23504)

```diff
-           function Im() {
-             return Math.max(Um().number, Nm().number)
+           function HU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = dU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
```

#### 851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23508-L23511` → after: `L88405-L88407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88405-L88407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88405-L88407) · [Before (L23508-L23511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23508-L23511)

```diff
-             const mm = sm() ? fm(Tm(bm, tm)) : null,
-               xm = Gm();
-             return null === mm || null === xm || lm(mm.token) === lm(xm.token) ? null : mm
-           }
+             function UU(...UU) {
+               return UU[rc[12]] = rc[0], UU[rc[2]][rc[0]] * rc[56] + (UU[rc[2]][rc[2]] < rc[2] ? rc[55] | UU[rc[2]][rc[2]] : UU[rc[2]][rc[2]])
+             }
```

#### 852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23513-L23516` → after: `L88409-L88443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88409-L88443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88409-L88443) · [Before (L23513-L23516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23513-L23516)

```diff
-           function Bm() {
-             var mm, xm;
-             return null !== (mm = null === (xm = Gm()) || void 0 === xm ? void 0 : xm.token) && void 0 !== mm ? mm : null
-           }
+             function pU(...UU) {
+               switch (UU[rc[12]] = rc[0], ((UU[rc[2]] & rc[55]) !== rc[2]) * rc[0] + (UU[rc[2]] < rc[2]) * rc[13]) {
+                 case rc[2]:
+                   return [UU[rc[2]] % rc[55], Math.trunc(UU[rc[2]] / rc[56])];
+                 case rc[0]:
+                   return [UU[rc[2]] % rc[55] - rc[55], Math.trunc(UU[rc[2]] / rc[56]) + rc[0]];
+                 case rc[13]:
+                   return [((UU[rc[2]] + rc[55]) % rc[55] + rc[55]) % rc[55], Math.round(UU[rc[2]] / rc[56])];
+                 case rc[31]:
+                   return [UU[rc[2]] % rc[55], Math.trunc(UU[rc[2]] / rc[56])]
+               }
+             }
+             let aU = UU([rc[13], rc[16]]),
+               EU = UU([rc[0], rc[13]]),
+               cU = aU + EU,
+               XU = cU - EU,
+ ... (19 more added lines; see GitHub link above)
```

#### 853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23518-L23520` → after: `L88445-L88462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88445-L88462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88445-L88462) · [Before (L23518-L23520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23518-L23520)

```diff
-           function pm() {
-             return (0, am.f)((0, Xm.g)(), (0, Xm.g)(), (0, Xm.g)())
-           }
+             function vU(...UU) {
+               return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = DU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+             }
+             const AU = XU[rc[60]][vU(rc[66])],
+               nU = Object[rc[61]](AU)[rc[2]];
+             if (nU === vU(rc[59])) {
+               function MU(...UU) {
+                 for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = 'vYCrmHDWhoBdncANj}L|y5_9</(X%tR.eV2>OsG&I[*gT30])6uz?:M+1KF7ika~fb^"=wQPq,x#;l!4UJ`{@SEpZ$8', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[rc[19]] = UU[rc[1]].length, UU[rc[14]] = [], UU[rc[45]] = rc[2], UU[rc[8]] = rc[2], UU[rc[ … [truncated]
+                   if (UU[rc[33]] = UU[rc[0]].indexOf(UU[rc[1]][UU[rc[62]]]), UU[rc[33]] !== -rc[0])
+                     if (UU[rc[26]] < rc[2]) UU[rc[26]] = UU[rc[33]];
+                     else {
+                       ic(UU[rc[26]] += UU[rc[33]] * rc[34], UU[rc[45]] |= UU[rc[26]] << UU[rc[8]], UU[rc[8]] += (UU[rc[26]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                       do {
+                         ic(UU[rc[14]].push(UU[rc[45]] & rc[11]), UU[rc[45]] >>= rc[10], UU[rc[8]] -= rc[10])
+                       } while (UU[rc[8]] > rc[26]);
+                       UU[rc[26]] = -rc[0]
+ ... (2 more added lines; see GitHub link above)
```

#### 854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23522-L23525` → after: `L88464-L88466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88464-L88466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88464-L88466) · [Before (L23522-L23525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23522-L23525)

```diff
-           function lm(mm) {
-             var xm, Qm;
-             return null !== (xm = null === (Qm = (0, am.b)(mm)) || void 0 === Qm ? void 0 : Qm.x) && void 0 !== xm ? xm : null
-           }
+               function KU(UU) {
+                 return typeof Dc[UU] === rc[17] ? Dc[UU] = MU(vc[UU]) : Dc[UU]
+               }
```

#### 855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23527-L23533` → after: `L88468-L88574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88468-L88574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88468-L88574) · [Before (L23527-L23533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23527-L23533)

```diff
-           function Mm() {
-             var mm;
-             const xm = Bm();
-             if (null !== xm) return xm;
-             const Qm = null !== (mm = um) && void 0 !== mm ? mm : pm();
-             return Pm(Qm), Qm
-           }
+               function VU(...UU) {
+                 function pU(...UU) {
+                   for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = '@JBySAVK1rw&^}dLD{Ih%`(*2cE+/4#C$]O6P;oMWpvqtFUf"u8X~G3e>lZsiYR|H[.7N9a_?5gnk=:xb!z0mQ),<jT', UU[rc[63]] = "" + (UU[rc[2]] || ""), UU[rc[64]] = UU[rc[63]].length, UU[rc[14]] = [], UU[rc[35]] = rc[2], UU[rc[24]] = rc[2], U … [truncated]
+                     if (UU[rc[5]] = UU[rc[0]].indexOf(UU[rc[63]][UU[rc[10]]]), UU[rc[5]] !== -rc[0])
+                       if (UU[rc[65]] < rc[2]) UU[rc[65]] = UU[rc[5]];
+                       else {
+                         ic(UU[rc[65]] += UU[rc[5]] * rc[34], UU[rc[35]] |= UU[rc[65]] << UU[rc[24]], UU[rc[24]] += (UU[rc[65]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                         do {
+                           ic(UU[rc[14]].push(UU[rc[35]] & rc[11]), UU[rc[35]] >>= rc[10], UU[rc[24]] -= rc[10])
+                         } while (UU[rc[24]] > rc[26]);
+                         UU[rc[65]] = -rc[0]
+                       } return UU[rc[65]] > -rc[0] && UU[rc[14]].push((UU[rc[35]] | UU[rc[65]] << UU[rc[24]]) & rc[11]), Wc(UU[rc[14]])
+                 }
+                 UU[rc[12]] = rc[2];
+                 const aU = require("path"),
+                   {
+ ... (91 more added lines; see GitHub link above)
```

#### 856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23535-L23538` → after: `L88576-L88578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88576-L88578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88576-L88578) · [Before (L23535-L23538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23535-L23538)

```diff
-           function im(mm, xm, Qm) {
-             let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-             Ym.b.setItem(mm, Qm.token, am), null !== Qm.recoveredGuestId ? Ym.b.setItem(xm, Qm.recoveredGuestId, am) : null !== om(xm) && Ym.b.removeItem(xm, am)
-           }
+                 function qU(UU) {
+                   return typeof Dc[UU] === rc[17] ? Dc[UU] = WU(vc[UU]) : Dc[UU]
+                 }
```

#### 857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23540-L23542` → after: `L88580-L88605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88580-L88605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88580-L88605) · [Before (L23540-L23542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23540-L23542)

```diff
-           function Wm(mm) {
-             Ym.f.setItem(Dm, mm.token), null !== mm.recoveredGuestId ? Ym.f.setItem(tm, mm.recoveredGuestId) : Ym.f.removeItem(tm)
-           }
+                 function lU(...UU) {
+                   ic(UU[rc[12]] = rc[2], UU[rc[77]] = function(...UU) {
+                     for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = rc[2], UU[rc[1]] = {}, UU[rc[19]] = rc[2], UU[-rc[75]] = rc[2], UU[-rc[76]] = rc[2], UU[rc[24]] = UU[rc[2]].length), UU[-rc[26]] = rc[2]; UU[-rc[26]] < UU[rc[24]]; UU[-rc[26]]++) {
+                       for (ic(UU[rc[1]] = {}, UU[rc[19]] = rc[2], UU[-rc[75]] = rc[0]), UU[rc[10]] = UU[-rc[26]] + rc[0]; UU[rc[10]] < UU[rc[24]]; UU[rc[10]]++) UU[rc[2]][UU[-rc[26]]].x !== UU[rc[2]][UU[rc[10]]].x || UU[rc[2]][UU[-rc[26]]].y !== UU[rc[2]][UU[rc[10]]].y ? (UU[rc[2 … [truncated]
+                       ic(UU[rc[19]] += UU[-rc[75]], UU[rc[0]] = Math.max(UU[rc[0]], UU[rc[19]]))
+                     }
+                     return UU[rc[0]]
+                   }, console.log(UU[rc[77]]))
+                 }
+                 if (qU(138) in lc && lU(), nU === qU(139) + qU(140) + qU(141) + rc[78]) {
+                   function RU(UU) {
+                     var pU, aU, EU, cU, XU, dU, HU;
+                     for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+                       var sU = 'PIqFBOgu=vA}3_H,%8?#kZN"$Xw[sGC(V!xDyU)j~Q;t`@>62cez0.b1|W/+h9E4p*lJi:&mK^5r7do{T]nYLSMfRa<'.indexOf(pU[HU]);
+                       if (sU !== -rc[0])
+                         if (dU < rc[2]) dU = sU;
+ ... (10 more added lines; see GitHub link above)
```

#### 858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23544-L23546` → after: `L88607-L88609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88607-L88609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88607-L88609) · [Before (L23544-L23546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23544-L23546)

```diff
-           function jm() {
-             Ym.b.removeItem(Vm), Ym.b.removeItem(Jm), Ym.b.removeItem(km)
-           }
+                   function FU(...UU) {
+                     return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = RU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                   }
```

#### 859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23548-L23561` → after: `L88611-L90201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R88611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L88611-L90201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L88611-L90201) · [Before (L23548-L23561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23548-L23561)

```diff
-           function qm(mm, xm) {
-             const Qm = Gm(),
-               am = {
-                 token: mm,
-                 recoveredGuestId: xm ? lm(mm) : mm === (null === Qm || void 0 === Qm ? void 0 : Qm.token) ? Qm.recoveredGuestId : null
-               },
-               Xm = Em(),
-               Om = null === Xm || lm(Xm.token) === lm(mm);
-             if (im(bm, tm, Om ? am : Xm), (0, Fm.h)()) {
-               const xm = sm();
-               if (om(bm) !== mm || xm) {
-                 if (xm) {
-                   const xm = `${Im()+1}.${lm(mm)}`;
-                   jm(), Ym.b.setItem(km, xm, Am), Ym.f.setItem(Zm, xm)
+                   function PU(...UU) {
+                     ic(UU[rc[12]] = rc[2], UU[rc[29]] = function(UU) {
+                       var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU = UU.length;
+                       if (vU < rc[13]) return rc[2];
+                       if (ic(pU = Math.max(...UU), aU = Math.min(...UU)), pU === aU) return rc[2];
+                       for (ic(EU = Array(vU - rc[0]).fill(Number.MAX_SAFE_INTEGER), cU = Array(vU - rc[0]).fill(Number.MIN_SAFE_INTEGER), XU = Math.ceil((pU - aU) / (vU - rc[0])), dU = rc[2]), HU = rc[2]; HU < vU; HU++) UU[HU] !== aU && UU[HU] !== pU && ic(dU = Math.floor((UU[HU] … [truncated]
+                       for (ic(sU = Number.MIN_SAFE_INTEGER, hU = aU), DU = rc[2]; DU < vU - rc[0]; DU++) EU[DU] === Number.MAX_SAFE_INTEGER && cU[DU] === Number.MIN_SAFE_INTEGER || ic(sU = Math.max(sU, EU[DU] - hU), hU = cU[DU]);
+                       return sU = Math.max(sU, pU - hU)
+                     }, console.log(UU[rc[29]]))
+                   }
+                   qU(rc[36]) + rc[109] in lc && PU(), aU[qU(143)]({
+                     [FU(144)]: AU[FU(145) + FU(rc[64]) + FU(147) + rc[78]],
+                     [FU(rc[79])]: XU[rc[60]][FU(rc[79])],
+                     [FU(rc[80]) + FU(rc[81])]: XU[rc[60]][FU(rc[80]) + FU(rc[81])]
+                   })
+                 }
+ ... (1575 more added lines; see GitHub link above)
```

#### 860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23563-L23573` → after: `L90203-L90339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90203-L90339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90203-L90339) · [Before (L23563-L23573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23563-L23573)

```diff
-                 im(Vm, Jm, am, Am), Wm(am)
-               } else ! function() {
-                 null !== om(Vm) && Ym.b.removeItem(Vm, Am);
-                 null !== om(Jm) && Ym.b.removeItem(Jm, Am);
-                 null !== Sm() && (Ym.f.removeItem(Dm), Ym.f.removeItem(tm))
-               }()
-             } else(0, ym.isMobileApp)() && Wm(am)
-           }
- 
-           function zm(mm, xm) {
-             Pm(null), qm(mm, xm.fromRecovery), ax.keep(Lm(mm))
+               }, {
+                 [fc(rc[87])]: "DX",
+                 [fc(rc[82])]: [fc(rc[90]), {
+                   [fc(rc[82])]: fc(rc[85]),
+                   [fc(rc[87])]: "vX",
+                   [fc(rc[86])]: [{
+                     [fc(rc[87])]: fc(214) + rc[104],
+                     [fc(rc[82])]: [fc(rc[90]), {
+                       [fc(rc[82])]: fc(rc[85]),
+                       [fc(rc[87])]: "AX",
+                       [fc(rc[86])]: [{
+                         [fc(rc[87])]: fc(rc[87]),
+                         [fc(rc[82])]: fc(rc[84])
+                       }, {
+                         [fc(rc[87])]: "nX",
+                         [fc(rc[82])]: [fc(rc[90]), fc(rc[84])]
+ ... (121 more added lines; see GitHub link above)
```

#### 861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23575-L23581` → after: `L90341-L90447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R90341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L90341-L90447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L90341-L90447) · [Before (L23575-L23581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L23575-L23581)

```diff
- 
-           function Lm(mm) {
-             var xm;
-             return {
-               token: mm,
-               fromRecovery: null !== Cm(mm),
-               accountId: null !== (xm = lm(mm)) && void 0 !== xm ? xm : void 0
+         },
+         [ZE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "tp",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "Jp",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "yp",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "kp",
+             [fc(rc[82])]: fc(rc[108])
+           }]
+ ... (91 more added lines; see GitHub link above)
```
