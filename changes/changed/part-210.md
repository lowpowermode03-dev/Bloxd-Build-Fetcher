# Changed — Bundle Modifications Report (Part 210 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `210 / 210` (**36** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 209](part-209.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1384 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32403-L32434` → after: `L149776-L149953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149776-L149953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149776-L149953) · [Before (L32403-L32434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32403-L32434)

```diff
-               }), "Failed to log client error")
-             } catch (Qm) {
-               console.warn("Failed to log client error", Qm)
-             }
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => tm,
-             d: () => um,
-             e: () => Dm,
-             g: () => Pm,
-             h: () => ym,
-             l: () => Km,
-             m: () => Vm,
-             p: () => bm,
-             r: () => Fm
- ... (16 more removed lines; see GitHub link above)
+               }), (0, fU.jsxs)("div", {
+                 className: "CustomLobbyBody",
+                 children: [(0, fU.jsxs)("div", {
+                   className: "CustomLobbyHeader",
+                   children: [(0, fU.jsx)("div", {
+                     className: "CustomLobbyTitle",
+                     children: RU ? YU("homePage:myWorld") : HU.name
+                   }), (0, fU.jsxs)("div", {
+                     className: "CustomLobbyChipList",
+                     children: [HU.locked && (0, fU.jsx)("div", {
+                       className: "CustomLobbyChip CustomLobbyChipLocked",
+                       children: (0, fU.jsx)(VU.d, {
+                         name: HU.whitelisted ? "user-check" : "lock"
+                       })
+                     }), (0, fU.jsxs)("div", {
+                       className: "CustomLobbyChip",
+ ... (162 more added lines; see GitHub link above)
```

#### 1350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32436-L32443` → after: `L149955-L150360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149955-L150360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149955-L150360) · [Before (L32436-L32443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32436-L32443)

```diff
-               claim: am,
-               accountId: nm,
-               badOutcome: gm
-             } = Qm, Ym = (0, Xm.e)(am);
-             return null === Ym || xm >= Ym.expMs || null !== nm && "string" !== typeof nm || null !== gm && !Om.d.includes(gm) ? null : {
-               claim: Ym,
-               accountId: nm,
-               badOutcome: gm
+               result: hU
+             } = await dU.e.reportContent(UU, pU, aU, sU, XU.WH);
+             KU.add(rU), fU(!0), (0, nU.b)({
+               translationKey: VU[hU]
+             }, (0, cU.e)(sU))
+           };
+           return (0, MU.jsx)(DU.g, {
+             tooltipInner: (0, MU.jsx)("div", {
+               children: CU(AU.d[pU].reportButtonTooltip)
+             }),
+             hoverOnly: !0,
+             children: (0, MU.jsx)("div", {
+               children: (0, MU.jsx)(vU.S, {
+                 className: bU,
+                 isLoading: WU,
+                 onClick: () => {
+ ... (390 more added lines; see GitHub link above)
```

#### 1351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32445-L32455` → after: `L150362-L150501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150362-L150501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150362-L150501) · [Before (L32445-L32455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32445-L32455)

```diff
-           }
-           const Km = cm((0, gm.o)((0, gm.k)(), Ym), Date.now()),
-             ym = null !== (am = null === Km || void 0 === Km ? void 0 : Km.claim) && void 0 !== am ? am : null,
-             em = null === (null === Km || void 0 === Km ? void 0 : Km.badOutcome) ? Km.claim : null;
- 
-           function Fm(mm) {
-             const xm = (0, gm.k)();
-             try {
-               null === mm ? null === xm || void 0 === xm || xm.removeItem(Ym) : null === xm || void 0 === xm || xm.setItem(Ym, JSON.stringify(mm))
-             } catch (Qm) {
-               console.warn("Couldn't keep the diag claim", Qm)
+           }, DU = () => {
+             "visible" === document.visibilityState && hU()
+           };
+           return hU(), pU && document.addEventListener("visibilitychange", DU), () => {
+             XU = !0, clearTimeout(EU), document.removeEventListener("visibilitychange", DU)
+           }
+         }), [UU, pU, aU, cU, hU]);
+         return {
+           state: XU,
+           retry: (0, EU.useCallback)((() => {
+             sU({
+               status: "loading"
+             }), DU((UU => UU + 1))
+           }), [])
+         }
+       }
+ ... (124 more added lines; see GitHub link above)
```

#### 1352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32457-L32467` → after: `L150503-L150676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150503-L150676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150503-L150676) · [Before (L32457-L32467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32457-L32467)

```diff
-           }
- 
-           function bm() {
-             return cm((0, gm.o)((0, gm.k)(), Ym), Date.now())
-           }
- 
-           function Vm(mm) {
-             const xm = bm();
-             null !== xm && null === xm.badOutcome && xm.claim.claimId === (null === ym || void 0 === ym ? void 0 : ym.claimId) && Fm({
-               ...xm,
-               badOutcome: mm
+           }, KU = () => {
+             "visible" === document.visibilityState && (UU || AU) && nU()
+           };
+           nU(), document.addEventListener("visibilitychange", KU);
+           const bU = (0, sU.q)((() => {
+             AU = !0, KU()
+           }));
+           return () => {
+             hU = !0, clearTimeout(dU), document.removeEventListener("visibilitychange", KU), bU()
+           }
+         }), [UU, pU, aU, XU, cU]), dU.accountKey === XU ? dU.state : MU(aU, pU)
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => DU,
+         f: () => vU,
+ ... (158 more added lines; see GitHub link above)
```

#### 1353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32470-L32474` → after: `L150681-L150962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150681-L150962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150681-L150962) · [Before (L32470-L32474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32470-L32474)

```diff
- 
-           function Dm() {
-             var mm;
-             let xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : em;
-             return null !== (mm = null === xm || void 0 === xm ? void 0 : xm.arm.renderer) && void 0 !== mm ? mm : null
+         }), [sU, null === AU]);
+         const nU = null !== AU && void 0 !== AU ? AU : (null === DU || void 0 === DU ? void 0 : DU.key) === sU ? DU.image : void 0;
+         return (0, CU.jsxs)("div", {
+           className: "PartyStripTag",
+           children: [dU && (0, CU.jsx)(hU.d, {
+             name: "crown"
+           }), nU && (0, CU.jsx)("img", {
+             className: "PartyStripTagImage",
+             src: nU.src,
+             alt: cU
+           }), null === nU && (0, CU.jsx)("span", {
+             className: "PartyStripTagText SmallTextBold",
+             children: cU
+           })]
+         })
+       }
+ ... (266 more added lines; see GitHub link above)
```

#### 1354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32476-L32477` → after: `L150964-L151239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R150964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L150964-L151239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L150964-L151239) · [Before (L32476-L32477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32476-L32477)

```diff
- 
-           function um(mm) {
+         }), []), UU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => VU
+       });
+       var EU = aU(31),
+         cU = aU(2791),
+         XU = aU(951),
+         dU = aU(1577),
+         HU = aU(455),
+         sU = aU(28),
+         hU = aU(1320),
+         DU = aU(1618);
+       const vU = {
+         volume: () => {},
+ ... (260 more added lines; see GitHub link above)
```

#### 1355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32479-L32485` → after: `L151241-L152049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R151241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L151241-L152049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L151241-L152049) · [Before (L32479-L32485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32479-L32485)

```diff
-             let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em;
-             return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.arm.clientOptions[mm]) && void 0 !== xm ? xm : null
-           }
- 
-           function Pm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ym;
-             return !0 === (null === mm || void 0 === mm ? void 0 : mm.arm.faro)
+             this.mustRestart() && (null === (UU = this.output) || void 0 === UU || UU.wake(), this.tryPlay())
+           }, this.restartAfterPaint = UU => {
+             this.mustRestart() ? (0, cU.b)(UU.timeStamp, this.restart) : this.wantsPlay && !this.started && hU.includes(UU.type) && VU(this.pooled)
+           }, this.followVisibility = () => {
+             if ("hidden" !== document.visibilityState) this.restart();
+             else if (!this.hiddenPaused) {
+               var UU;
+               this.hiddenPaused = !0, this.element.pause(), this.hold(!1), null === (UU = this.output) || void 0 === UU || UU.sleep()
+             }
+           }, this.url = UU, this.output = aU, this.pooled = rU();
+           const XU = this.pooled.element,
+             {
+               signal: dU
+             } = this.listening;
+           if (XU.addEventListener("canplay", (() => {
+               this.canPlay = !0
+ ... (793 more added lines; see GitHub link above)
```

#### 1356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32487-L32498` → after: `L152051-L152119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152051-L152119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152051-L152119) · [Before (L32487-L32498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32487-L32498)

```diff
- 
-           function tm(mm) {
-             return null === mm ? [] : [{
-               abTestName: nm.xc.diagRule,
-               bucket: mm.ruleId.replace(/[.@]/g, "_")
-             }, {
-               abTestName: nm.xc.diagArm,
-               bucket: mm.arm.armId
-             }, {
-               abTestName: nm.xc.diagClaim,
-               bucket: mm.claimId
-             }]
+           this.creatorRecordingEnabled = aU.creatorRecordingEnabled, (0, NU.l)(aU.studioReplaysEnabled), (0, NU.j)(aU.studioReplaysEnabled ? "on" : "off"), !0 === aU.record ? this.startRecorder(aU) : !0 === aU.recordingNoticeNeeded ? (0, qU.e)() : (0, qU.i)(), this.checkCreatorSe … [truncated]
+         }
+         onRecordingAgreementChanged() {
+           var UU;
+           if (this.dryRun) return;
+           const pU = null !== this.recording || !0 === (null === (UU = this.startRequest) || void 0 === UU ? void 0 : UU.recordingNoticeAgreed);
+           (0, qU.f)() ? pU || this.firstStartWaiting || this.restartSession(): pU && this.stopRecordingHere("the player's agreement was withdrawn", {
+             forget: !0
+           })
+         }
+         async continueAfterLogin(UU, pU) {
+           const aU = ZU(pU);
+           this.startedFor = aU, this.startedAsGuest = !1;
+           const EU = await this.isRecorderLive() && await YU(UU.uploadToken, pU);
+           this.recording === UU && (EU ? (0, SU.c)(aU) : (this.stopRecordingHere("the account the player logged in to isn't recorded", {
+             forget: !1
+ ... (53 more added lines; see GitHub link above)
```

#### 1357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32500-L32510` → after: `L152121-L152128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152121-L152128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152121-L152128) · [Before (L32500-L32510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32500-L32510)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => Ym,
-             f: () => em,
-             j: () => Om,
-             k: () => gm,
-             m: () => Xm,
-             o: () => nm,
-             r: () => ym,
-             s: () => Km,
-             u: () => cm
+           dU.allowed && (null !== dU.newRecording && null === this.recording && this.startRecorder(dU.newRecording), this.withRecorder((UU => {
+             UU.addCreatorGrant(pU, dU.creatorGrant)
+           })))
+         }
+         startRecorder(UU) {
+           if (!this.dryRun && null === this.startRequest) return;
+           this.recording = UU, XU.e.set({
+             sessionReplayRecording: !0
```

#### 1358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32512-L32519` → after: `L152130-L152296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152130-L152296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152130-L152296) · [Before (L32512-L32519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32512-L32519)

```diff
-           var am = Qm(451);
- 
-           function Xm(mm) {
-             var xm, Qm;
-             let Xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm();
-             const [Om, Ym] = null !== (xm = null === (Qm = nm(Xm, mm)) || void 0 === Qm ? void 0 : Qm.split(":")) && void 0 !== xm ? xm : [];
-             return Om === String(am.c) && void 0 !== Ym ? Ym : null
-           }
+           const pU = {
+             platformType: IU(),
+             currentGame: this.currentGame,
+             dryRun: this.dryRun
+           };
+           null !== UU.posthog && (0, vU.g)(), this.recorder = Promise.all([aU.e(338), aU.e(175), aU.e(74)]).then((() => aU(43724))).then((aU => {
+             let {
+               SessionReplayRecorder: EU
+             } = aU;
+             return this.recording !== UU ? null : new EU(UU, pU)
+           })).catch((UU => (console.error("Failed to start the session replay recorder.", UU), null)))
+         }
+         withRecorder(UU) {
+           var pU;
+           null === (pU = this.recorder) || void 0 === pU || pU.then((pU => {
+             null !== pU && UU(pU)
+ ... (151 more added lines; see GitHub link above)
```

#### 1359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32521-L32525` → after: `L152298-L152537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152298-L152537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152298-L152537) · [Before (L32521-L32525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32521-L32525)

```diff
-           function Om(mm, xm) {
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gm();
-             try {
-               null === Qm || void 0 === Qm || Qm.setItem(mm, `${String(am.c)}:${xm}`)
-             } catch {}
+       function sU(UU) {
+         if (!0 === UU.getItem(cU.b)) {
+           UU.removeItem(cU.b);
+           try {
+             var pU;
+             null === (pU = navigator.serviceWorker) || void 0 === pU || pU.getRegistration(cU.f).then((UU => null === UU || void 0 === UU ? void 0 : UU.unregister())).catch((() => {}))
+           } catch {}
+         }
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => sU,
+         f: () => dU,
+         h: () => XU,
+         j: () => cU,
+         l: () => EU,
+ ... (224 more added lines; see GitHub link above)
```

#### 1360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32527-L32529` → after: `L152539-L152688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152539-L152688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152539-L152688) · [Before (L32527-L32529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32527-L32529)

```diff
- 
-           function nm(mm, xm) {
-             try {
+         }
+       }
+ 
+       function KU() {
+         var UU;
+         nU();
+         const pU = (0, sU.e)();
+         return null !== (UU = MU()) && void 0 !== UU ? UU : pU
+       }
+ 
+       function VU() {
+         var UU;
+         const {
+           t: pU
+         } = (0, dU.J)();
+         nU();
+ ... (134 more added lines; see GitHub link above)
```

#### 1361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32531-L32534` → after: `L152690-L152756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152690-L152756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152690-L152756) · [Before (L32531-L32534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32531-L32534)

```diff
-               return null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.getItem(xm)) && void 0 !== Qm ? Qm : null
-             } catch {
-               return null
-             }
+               UU === this.userContext && (this.fetching.delete(pU), dU === this.generations.get(pU) && ("loaded" !== aU.kind && "loaded" === (null === (EU = this.states.get(pU)) || void 0 === EU ? void 0 : EU.kind) || this.set(pU, aU)))
+             };
+           cU.e.makeSocialApiRequest("/social/creator-monetisation/status", UU, XU, {
+             retries: 2
+           }).then((UU => {
+             hU("ok" === UU.outcome ? {
+               kind: "loaded",
+               status: UU.status
+             } : {
+               kind: "error"
+             })
+           })).catch((UU => {
+             console.error("Failed to load creator monetisation status", UU), hU({
+               kind: "error"
+             })
+           }))
+ ... (51 more added lines; see GitHub link above)
```

#### 1362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32536-L32542` → after: `L152758-L152760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152758-L152760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152758-L152760) · [Before (L32536-L32542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32536-L32542)

```diff
- 
-           function gm() {
-             try {
-               return window.localStorage
-             } catch {
-               return null
-             }
+           load(UU) {
+             const pU = this.prefetched;
+             return this.prefetched = null, (null === pU || void 0 === pU ? void 0 : pU.userContext) === UU ? pU.response : this.fetch(UU)
```

#### 1363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32544-L32551` → after: `L152762-L152768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152762-L152768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152762-L152768) · [Before (L32544-L32551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32544-L32551)

```diff
-           const Ym = 18e5;
- 
-           function cm() {
-             try {
-               return window.sessionStorage
-             } catch {
-               return null
-             }
+           fetch(UU) {
+             const pU = cU.e.makeSocialApiRequest("/social/creator-monetisation/agreement", UU, {}, {
+               retries: 2
+             });
+             return pU.catch((UU => {
+               console.error("Failed to load the creator agreement", UU)
+             })), pU
```

#### 1364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32553-L32557` → after: `L152770-L154294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R152770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L152770-L154294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L152770-L154294) · [Before (L32553-L32557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32553-L32557)

```diff
- 
-           function Km(mm, xm, Qm, am) {
-             var Xm;
-             const Om = Number(null !== (Xm = nm(mm, xm)) && void 0 !== Xm ? Xm : NaN);
-             return Number.isFinite(Om) && Math.abs(Qm - Om) < am
+         },
+         nU = ["accountLogin", "creatorRank"];
+ 
+       function MU(UU, pU) {
+         const {
+           userContext: aU
+         } = (0, dU.d)(), cU = null !== UU.agreement ? 0 : nU.filter((pU => !UU.requirements[pU])).length, XU = pU && 0 === cU;
+         return (0, EU.useEffect)((() => {
+           if (XU) return AU.prefetch(aU)
+         }), [XU, aU]), {
+           unmetCount: cU,
+           canAccept: XU
+         }
+       }
+       async function KU(UU, pU) {
+         var aU;
+ ... (1509 more added lines; see GitHub link above)
```

#### 1365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32559-L32565` → after: `L154296-L154866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R154296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L154296-L154866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L154296-L154866) · [Before (L32559-L32565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32559-L32565)

```diff
- 
-           function ym(mm, xm, Qm) {
-             const am = cm();
-             try {
-               null === am || void 0 === am || am.setItem(mm, String(xm))
-             } catch {
-               return !1
+           return new Promise((function(UU) {
+             var pU = 4 - HU + 1;
+             setTimeout((function() {
+               var pU = nU();
+               EU[dU] = pU, cU[dU] = HU - 1, UU(aU.e(dU))
+             }), XU(pU))
+           }))
+         }))
+       }
+     }
+   })(), (() => {
+     var UU = (UU, pU, aU, EU) => {
+         var cU = document.createElement("link");
+         cU.rel = "stylesheet", cU.type = "text/css";
+         return cU.onerror = cU.onload = XU => {
+           if (cU.onerror = cU.onload = null, "load" === XU.type) aU();
+ ... (555 more added lines; see GitHub link above)
```

#### 1366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32567-L32575` → after: `L154868-L156178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R154868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L154868-L156178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L154868-L156178) · [Before (L32567-L32575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32567-L32575)

```diff
-             return Km(am, mm, xm, Qm)
-           }
- 
-           function em(mm, xm, Qm) {
-             return !Km(cm(), mm, xm, Qm) && ym(mm, xm, Qm)
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => ym
+           },
+           confirmText: "general:continue",
+           cancelText: "auth:keepPlayingAsGuest",
+           padStartsOn: "cancel",
+           disablePressBackgroundToClose: !0
+         });
+       return XU.getResult().then((pU => {
+         !0 === pU ? UU.confirm().catch((pU => {
+           console.error(`Failed to switch to the ${UU.userContextType} account:`, pU), (0, Tp.f)(UU.userContextType, pU)
+         })) : !1 === pU && UU.decline()
+       })), () => {
+         XU.tearDownNotification()
+       }
+     }), [UU, EU, pU])
+   }
+   var Wp = aU(5813),
+ ... (1295 more added lines; see GitHub link above)
```

#### 1367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32577-L32604` → after: `L156180-L157044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R156180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L156180-L157044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L156180-L157044) · [Before (L32577-L32604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32577-L32604)

```diff
-           var am = Qm(882),
-             Xm = Qm(1059);
-           const Om = ["js", "wasm"];
-           (0, Xm.i)(am.n);
-           var nm = Qm(1620);
-           const gm = /^[a-z0-9][a-z0-9._@-]{0,63}$/,
-             Ym = /^[a-z0-9_-]{1,16}$/;
- 
-           function cm(mm) {
-             const xm = Object.keys(nm.e);
-             mm.onlyKnown(xm);
-             const Qm = {};
-             for (const am of xm) {
-               const xm = mm.oneOf(am, nm.e[am].values);
-               null !== xm && (Qm[am] = xm)
-             }
- ... (12 more removed lines; see GitHub link above)
+           const UU = (0, KE.m)(bU.d.stack(), ZU.t.WORLD_CODE) || (0, zE.j)(bU.d.stack());
+           UU && (YU.current ??= (0, zE.c)());
+           return !(0, ME.c)() && !UU && (qU || null === bU.d.topDialog()) && (console.log("ForceRotateMobileScreen: Closing menus"), bU.d.close(), zU()), qU && (0, VE.A)(BE.c, {
+             overridesPause: !0
+           }), () => {
+             (0, CE.m)() && (VU.e.set({
+               isKeydownEnabled: !0
+             }), qU && (0, VE.w)(BE.c))
+           }
+         }
+       }
+     }), [FU, cU, qU, zU]), (0, BE.i)(qU, FU, cU, xU), (0, yU.jsxs)("div", {
+       className: "windowedLandscape" !== FU || TU ? "" : "ForceRotateWrapper",
+       children: [SU && (0, yU.jsx)(fE, {
+         entering: nU
+       }), function() {
+ ... (849 more added lines; see GitHub link above)
```

#### 1368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32747-L32796` → after: `L157047-L157808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R157047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L157047-L157808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L157047-L157808) · [Before (L32747-L32796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32747-L32796)

```diff
-           var am = Qm(1643);
-           const Xm = 100,
-             Om = 100,
-             nm = 8,
-             gm = 1,
-             Ym = [];
-           let cm = !1;
- 
-           function Km(mm, xm) {
-             const Qm = mm.getAttribute(xm);
-             return Qm ? `[${xm}=${Qm}]` : ""
-           }
- 
-           function ym(mm) {
-             let xm = "",
-               Qm = mm;
- ... (34 more removed lines; see GitHub link above)
+           NU.current = aU
+         }
+       });
+       return () => {
+         var pU;
+         UU(), null === (pU = NU.current) || void 0 === pU || pU.call(NU)
+       }
+     }), []);
+     const LU = (0, AU.useRef)(null),
+       GU = aU + pU.x * EU - MU / 2,
+       SU = (0, AU.useRef)(null);
+     (0, AU.useLayoutEffect)((() => {
+       const UU = LU.current,
+         pU = SU.current,
+         aU = GU + MU / 2;
+       if (SU.current = {
+ ... (746 more added lines; see GitHub link above)
```

#### 1369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32798-L32808` → after: `L157810-L157812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R157810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L157810-L157812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L157810-L157812) · [Before (L32798-L32808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32798-L32808)

```diff
- 
-           function Vm() {
-             const mm = {
-               capture: !0,
-               passive: !0
-             };
-             window.addEventListener("pointerdown", Fm, mm), window.addEventListener("pointerup", (mm => {
-               bm(mm, "pointerup")
-             }), mm), window.addEventListener("click", (mm => {
-               bm(mm, "click")
-             }), mm), cm = !0
+           const pU = document.documentElement;
+           return pU.addEventListener("keydown", UU), () => {
+             pU.removeEventListener("keydown", UU)
```

#### 1370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32810-L32819` → after: `L157814-L158587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R157814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L157814-L158587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L157814-L158587) · [Before (L32810-L32819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32810-L32819)

```diff
- 
-           function Dm(mm) {
-             const xm = [];
-             for (const am of Ym)
-               for (const [Qm, Xm] of Object.entries(am.atMs)) {
-                 const Om = Math.abs(Xm - mm);
-                 Om <= gm && xm.push({
-                   tap: am,
-                   event: Qm,
-                   offMs: Om
+         }), []), (0, AU.useEffect)((() => {
+           var UU;
+           pU ? null === (UU = HU.current) || void 0 === UU || UU.focus() : (MU(""), bU(""), rU([]), fU(!1))
+         }), [pU]), (0, AU.useEffect)((() => {
+           VU.e.get("searchOpen") && VU.e.set({
+             searchOpen: !1
+           })
+         }), [dU.pathname]), !pU || qU) return null;
+       const xU = KU ? [...(0, vU.z)(KU, UU).map((UU => {
+         var pU;
+         return {
+           type: "bloxdGame",
+           gameNameWithVariation: UU,
+           ccu: null !== (pU = (0, bp.e)(UU, EU)) && void 0 !== pU ? pU : 0
+         }
+       })), ...CU.map((UU => {
+ ... (758 more added lines; see GitHub link above)
```

#### 1371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32821-L32835` → after: `L158589-L158969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R158589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L158589-L158969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L158589-L158969) · [Before (L32821-L32835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32821-L32835)

```diff
-               }
-             const Qm = xm.reduce(((mm, xm) => void 0 === mm || xm.offMs <= mm.offMs ? xm : mm), void 0);
-             if (void 0 === Qm) return {
-               tap_target: "unmatched"
-             };
-             return xm.some((mm => {
-               let {
-                 tap: xm
-               } = mm;
-               return xm.target !== Qm.tap.target
-             })) ? {
-               tap_target: "ambiguous"
-             } : {
-               tap_target: Qm.tap.target,
-               tap_target_event: Qm.event
+               },
+               children: [(0, yU.jsx)(sp.h, {}), " ", hU(hp)]
+             }), Dp.includes("giftCosmetics") && (0, yU.jsxs)(pp.J, {
+               onClick: () => {
+                 sU(), (0, Up.v)({
+                   mode: "gift",
+                   source: "profileCard",
+                   giftRecipientName: xU.name
+                 })
+               },
+               children: [(0, yU.jsx)(PU.d, {
+                 name: "store"
+               }), " ", hU("profileCard:giftCosmetics")]
+             }), NU.map((UU => (0, yU.jsxs)(pp.V, {
+               className: "SmallTextLight",
+               analyticsClick: UU.analyticsClick,
+ ... (365 more added lines; see GitHub link above)
```

#### 1372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32837-L32847` → after: `L158971-L159034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R158971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L158971-L159034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L158971-L159034) · [Before (L32837-L32847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32837-L32847)

```diff
-           }
- 
-           function um(mm) {
-             const {
-               tap_target: xm,
-               tap_target_event: Qm
-             } = Dm(mm);
-             return void 0 === Qm ? null : xm
-           }
- 
-           function Pm(mm, xm) {
+           })]
+         }), (0, yU.jsx)(WH, {}), !(0, sU.isMobileApp)() && (0, yU.jsx)(IH, {}), (0, yU.jsx)(jH, {
+           section: UU
+         }), (0, yU.jsx)(jH, {
+           section: pU
+         }), XU && (0, yU.jsx)(LH, {}), (0, yU.jsx)(jH, {
+           section: aU
+         }), (0, yU.jsx)(jH, {
+           section: cU
+         }), (0, yU.jsx)(eH, {
+           table: EU
+         }), (0, yU.jsx)(FH, {}), null]
+       })
+     }));
+ 
+   function FH() {
+ ... (48 more added lines; see GitHub link above)
```

#### 1373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32849-L32883` → after: `L159036-L159222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159036-L159222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159036-L159222) · [Before (L32849-L32883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32849-L32883)

```diff
-               inp: Qm,
-               interaction_time: am
-             } = mm;
-             return cm && "number" === typeof Qm && "number" === typeof am && "pointer" === xm.interaction_type ? Dm(am) : {}
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => am
-           });
-           const am = "data-analytics-id"
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am,
-             h: () => cm,
-             j: () => Ym,
-             m: () => gm
- ... (19 more removed lines; see GitHub link above)
+               mouseSensitivity: UU,
+               touchscreenSensitivity: EU
+             } = VU.e.get("clientEscMenuOptions");
+             aU.e(126).then((() => aU(43107))).then((pU => {
+               let {
+                 saveLookCapture: aU
+               } = pU;
+               return aU({
+                 mouseSensitivity: UU,
+                 touchscreenSensitivity: EU
+               })
+             })).then((() => {
+               pU("idle")
+             }), (UU => {
+               console.error("The mouse look capture didn't save", UU), pU("failed")
+             }))
+ ... (171 more added lines; see GitHub link above)
```

#### 1374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32885-L32892` → after: `L159224-L159243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159224-L159243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159224-L159243) · [Before (L32885-L32892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32885-L32892)

```diff
-               stripArtShownAtMs: Om,
-               workStartedAtMs: nm
-             }
-           }
-         }, , , , , , , , , (mm, xm, Qm) => {
-           function am() {
-             var mm, xm;
-             return null !== (mm = null === (xm = performance.getEntriesByType("navigation")[0]) || void 0 === xm ? void 0 : xm.activationStart) && void 0 !== mm ? mm : 0
+               key: UU,
+               cells: [{
+                 text: UU
+               }, ZH(!1), pU, pU, pU, pU, pU]
+             }
+           }
+           return {
+             key: UU,
+             cells: [{
+               text: UU
+             }, ZH(!0), ZH(aU.visible), {
+               text: aU.content,
+               tone: SH[aU.content]
+             }, {
+               text: null !== (pU = aU.dims) && void 0 !== pU ? pU : "-"
+             }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 1375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32894-L32895` → after: `L159245-L159281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159245-L159281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159245-L159281) · [Before (L32894-L32895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32894-L32895)

```diff
-           Qm.d(xm, {
-             c: () => am
+         }))
+       }
+     }))
+   }
+ 
+   function jH(UU) {
+     let {
+       section: pU
+     } = UU;
+     return (0, yU.jsx)(rH, {
+       title: pU.title,
+       children: pU.entries.map((UU => (0, yU.jsxs)("div", {
+         className: "DebugOverlayEntry",
+         children: [(0, yU.jsx)("span", {
+           className: "DebugOverlayLabel",
+           children: UU.label
+ ... (21 more added lines; see GitHub link above)
```

#### 1376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32897-L32923` → after: `L159283-L160192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R159283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L159283-L160192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L159283-L160192) · [Before (L32897-L32923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32897-L32923)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Ym,
-             d: () => um,
-             g: () => tm,
-             j: () => Dm
-           });
-           var am = Qm(1629),
-             Xm = Qm(1661);
-           const Om = [...am.c, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
-             nm = ["crazygames.com", "msn.com", "poki", "coolmathgames.com", "y8.com"],
-             gm = ["google-analytics.com", "googletagmanager.com", "posthog", "bytebrew", "clarity.ms"],
-             Ym = /^(?!(.+\.)?assets\.bloxd\.io$)(.+\.)?(bloxd\.io|bloxdhop\.io)$/,
-             cm = ["ad", "portal", "analytics", "other"];
- 
-           function Km(mm, xm) {
- ... (11 more removed lines; see GitHub link above)
+         }), (0, yU.jsx)("tbody", {
+           children: pU.rows.map((UU => (0, yU.jsx)("tr", {
+             children: UU.cells.map(((UU, aU) => (0, yU.jsx)("td", {
+               className: KU()(void 0 !== UU.tone && `DebugOverlayTone-${UU.tone}`),
+               children: UU.text
+             }, pU.columns[aU])))
+           }, UU.key)))
+         })]
+       })
+     })
+   }
+   aU(2994), aU(3943);
+   var QH = aU(1882),
+     tH = aU(7389);
+   let JH = !1;
+   var yH = aU(1983);
+ ... (894 more added lines; see GitHub link above)
```

#### 1377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32925-L32927` → after: `L160194-L160968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R160194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L160194-L160968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L160194-L160968) · [Before (L32925-L32927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32925-L32927)

```diff
- 
-           function ym(mm, xm, Qm) {
-             return "finished" === mm ? mm : xm.responseEnd <= Qm ? "finished" : "started"
+         },
+         keepPopup: UU => {
+           this.popup = UU
+         }
+       };
+       "toast" === this.step ? this.toastKey = sE.k.showNps(UU) : this.popup = (0, MD.e)(UU, this.step)
+     }
+     checkTimedOut() {
+       if (this.over || "toast" !== this.step || null === this.toastKey) return;
+       sE.k.getToasts().some((UU => UU.key === this.toastKey)) || (this.finish(), fD(this.ask, {
+         type: "closed",
+         step: "timed_out"
+       }))
+     }
+     takeDown() {
+       var UU;
+ ... (759 more added lines; see GitHub link above)
```

#### 1378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32929-L32949` → after: `L160970-L162517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R160970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L160970-L162517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L160970-L162517) · [Before (L32929-L32949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32929-L32949)

```diff
- 
-           function em(mm, xm) {
-             var Qm, am;
-             if (!mm) return "unknown";
-             if (!xm) return "text";
-             const Xm = null !== (Qm = mm.split(">").pop()) && void 0 !== Qm ? Qm : "",
-               Om = Xm.startsWith("#") ? "" : null !== (am = Xm.split(".")[0]) && void 0 !== am ? am : "";
-             return "img" === Om ? "img" : "image" === Om ? "svg_image" : "video" === Om ? "video" : "other_image"
-           }
-           const Fm = 1e3,
-             bm = ".GameCardContainer, .MyWorldButton";
-           let Vm = null;
- 
-           function Dm() {
-             try {
-               performance.setResourceTimingBufferSize(Fm)
- ... (5 more removed lines; see GitHub link above)
+         }
+       } else VU.e.set({
+         isUiHidden: !UU
+       })
+     })), (0, AU.useEffect)((() => {
+       (0, VE.A)("NotInGame"), (0, Fv.h)(), sU.featureFlags.useForceRotateForceFullscreenOverlay || VU.e.setClientEscMenuOptions({
+         disableFullscreen: !0
+       }), (0, Zc.I)(Da.g.getItem("crouchIsToggle")) && (0, sU.isMobile)() && VU.e.setClientEscMenuOptions({
+         crouchIsToggle: !0
+       });
+       const pU = rv(),
+         aU = () => {
+           DU(Uc.d.getCustomCssString()), nU(Uc.d.stylesGameThumbnails())
+         };
+       Uc.d.indexedDbValuesAreLoaded().then(aU);
+       const EU = Uc.d.onShownPackChange(aU),
+ ... (1532 more added lines; see GitHub link above)
```

#### 1379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32951-L32954` → after: `L162519-L162821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R162519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L162519-L162821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L162519-L162821) · [Before (L32951-L32954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32951-L32954)

```diff
-               };
-               document.addEventListener("pointerover", mm, {
-                 capture: !0,
-                 passive: !0
+               }, XU)
+             }))
+           }, cU)))
+         })
+       })]
+     })
+   }
+   var TK = aU(3334),
+     fK = aU(7812),
+     WK = aU(7609);
+ 
+   function qK(UU) {
+     let {
+       close: pU
+     } = UU;
+     const [aU, EU] = (0, AU.useState)(!1);
+ ... (287 more added lines; see GitHub link above)
```

#### 1380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32956-L32974` → after: `L162823-L163833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R162823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L162823-L163833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L162823-L163833) · [Before (L32956-L32974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32956-L32974)

```diff
-             } catch {}
-           }
- 
-           function um(mm, xm) {
-             if ("back-forward-cache" === xm.navigation_type) return {};
-             try {
-               const Qm = performance.getEntriesByType("resource"),
-                 am = {
-                   selector: xm.element,
-                   hasResource: Boolean(xm.resource_url)
-                 };
-               return function(mm, xm, Qm, am, Xm) {
-                 let Om = "none",
-                   nm = "none";
-                 const gm = new Set;
-                 for (const cm of mm) {
- ... (3 more removed lines; see GitHub link above)
+             }), (0, yU.jsx)(dd.e, {
+               className: "CategoryGameListTextInput",
+               placeholderText: "Search Game",
+               onValueChange: UU => {
+                 tU(UU)
+               },
+               onEnter: sp
+             }), (0, yU.jsx)(pp.c, {
+               onClick: sp,
+               children: dU("general:search")
+             })]
+           }), (0, yU.jsx)("div", {
+             className: "CategoryGameListSpace"
+           }), (0, yU.jsxs)(pp.j, {
+             className: "CategoryGameListStudioButton",
+             onClick: () => {
+ ... (995 more added lines; see GitHub link above)
```

#### 1381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32976-L32989` → after: `L163835-L164248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R163835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L163835-L164248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L163835-L164248) · [Before (L32976-L32989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32976-L32989)

```diff
-                 const Ym = cm.filter((mm => gm.has(mm)));
-                 return {
-                   lcp_ad: Om,
-                   lcp_third_party: nm,
-                   lcp_third_party_kinds: 0 === Ym.length ? "none" : Ym.join("+"),
-                   lcp_element_kind: em(am.selector, am.hasResource),
-                   lcp_element_role: (Fm = am.selector, Fm ? Fm.includes("ChooseGameTooltip") ? "tile_tooltip" : Fm.includes("SeasonPassBackdrop") ? "strip_art" : /Update(LogPopup|Left|Right|Date|Title|Author|Description|Image)/.test(Fm) ? "update_popup" : Fm.includes("AvailableGa … [truncated]
-                   lcp_after_card_hover: null !== Xm.firstCardHoverAtMs && Xm.firstCardHoverAtMs <= xm ? "yes" : "no",
-                   landing_visit: Xm.landingVisit
-                 };
-                 var Fm
-               }(Qm, mm + (0, Xm.c)(), location.hostname, am, {
-                 firstCardHoverAtMs: Vm,
-                 landingVisit: Pm
+               }, UU))), BU.map((UU => {
+                 const pU = (0, DH.f)(MU, {
+                   tier: UU,
+                   track: PU
+                 });
+                 return pU && (0, yU.jsx)("span", {
+                   className: KU()("SeasonPassStripReward", `SeasonPassStripReward-${HU.tileState({tier:UU,track:PU})}`, {
+                     SeasonPassStripRewardTarget: UU === IU,
+                     SeasonPassStripRewardHyper: "hyper" === PU,
+                     SeasonPassStripRewardReached: UU <= HU.tier
+                   }),
+                   style: {
+                     "--tier": UU,
+                     "--past-target": UU >= IU ? 1 : 0,
+                     "--ring-progress": UU <= HU.tier ? 1 : UU === IU ? zU : 0
+                   },
+ ... (398 more added lines; see GitHub link above)
```

#### 1382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32991-L33034` → after: `L164250-L166263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R164250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L164250-L166263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L164250-L166263) · [Before (L32991-L33034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32991-L33034)

```diff
-             } catch {
-               return {}
-             }
-           }
-           let Pm = "unknown";
- 
-           function tm(mm) {
-             Pm = mm
-           }
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm,
-             f: () => ym,
-             g: () => Km,
-             h: () => cm,
-             l: () => gm,
- ... (28 more removed lines; see GitHub link above)
+             })
+           }), LU && (0, yU.jsx)("div", {
+             className: "PartyStripTaking",
+             children: (0, yU.jsx)(AU.Suspense, {
+               fallback: null,
+               children: (0, yU.jsx)(qb, {
+                 people: CU,
+                 onStills: GU
+               })
+             })
+           })]
+         }), rU.length > 0 && (0, yU.jsx)("div", {
+           className: "PartyStripStage",
+           style: {
+             "--people": rU.length,
+             gridColumn: `${Tb+1} / span ${rU.length}`
+ ... (1998 more added lines; see GitHub link above)
```

#### 1383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L33036` → after: `L166265-L166515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R166265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L166265-L166515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L166265-L166515) · [Before (L33036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L33036)

```diff
-             return "data:" === xm.protocol ? "data:" : "blob:" === xm.protocol ? `blob:${xm.origin}` : `${xm.protocol}//${xm.host}${xm.pathname}`.slice(0, Qm)
+           })
+         }), (0, yU.jsx)("div", {
+           className: "UpdateWaitingGameLabel",
+           children: pU("updateWaiting:playWhileYouWait")
+         }), (0, yU.jsx)(uf, {}), sU && (0, yU.jsxs)("div", {
+           className: "UpdateWaitingWhatsNew",
+           children: [sU.image && (0, yU.jsx)("img", {
+             className: "UpdateWaitingWhatsNewImage",
+             src: `/textures/updateImages/${sU.image}`,
+             alt: ""
+           }), (0, yU.jsxs)("div", {
+             children: [(0, yU.jsx)("div", {
+               className: "UpdateWaitingWhatsNewLabel",
+               children: pU("updateWaiting:whatsNew")
+             }), (0, yU.jsx)("div", {
+               className: "UpdateWaitingWhatsNewTitle",
+ ... (235 more added lines; see GitHub link above)
```

#### 1384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L33038-L33044` → after: `L166517-L167170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R166517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L166517-L167170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L166517-L167170) · [Before (L33038-L33044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L33038-L33044)

```diff
- 
-           function cm(mm, xm) {
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Om;
-             return "classic-script" === xm || "module-script" === xm ? Ym(mm, Qm) : mm.replace(/(\[src=)(.*)(\][^\]]*)$/, ((mm, xm, Qm, am) => `${xm}${function(mm){let xm;try{xm=new URL(mm)}catch{return""}return""===xm.host?"":`
-                   $ {
-                     xm.protocol
-                   } //${xm.host}`}(Qm)}${am}`)).slice(0,Qm)}function Km(mm){return mm.slice(0,Om)}class ym{constructor(mm,xm){this.client=mm,this.send=xm,this.worst=null,this.worstPresses=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowWorstPresses=null,t … [truncated]
+           default: {
+             const {
+               milestone: pU,
+               value: aU
+             } = Sv[cU.step];
+             EU(pU, aU, `Pay Station reported ${cU.step}`), "closedLoading" === cU.step && (UU = null)
+           }
+         }
+       })), oE.n.subscribe("msnPurchaseStep", (UU => {
+         let {
+           step: pU,
+           sinceMs: aU
+         } = UU;
+         "opened" !== pU.kind ? yv("msn_purchase_ended", aU, tv(pU)) : yv("msn_purchase_opened", aU, void 0)
+       }))
+     }(),
+ ... (638 more added lines; see GitHub link above)
```
