# Changed — Bundle Modifications Report (Part 116 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `116 / 210` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 115](part-115.md) · [Part 117 →](part-117.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (1994 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1859. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30641-L30644` → after: `L31482-L31509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31482-L31509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31482-L31509) · [Before (L30641-L30644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30641-L30644)

```diff
-                       } catch (Om) {
-                         return console.warn("Failed to load a Studio replay's page events; playing the video without them", Om), {
-                           replay: am,
-                           domEvents: []
+                       }
+                     }, 10313: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => EU
+                       });
+                       const EU = {
+                         1: aU(10318),
+                         2: aU(10325),
+                         3: aU(10330)
+                       }
+                     }, 10363: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => rU,
+                         d: () => fU
+                       });
+                       var EU = aU(76);
+ ... (12 more added lines; see GitHub link above)
```

#### 1860. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30649-L30651` → after: `L31513-L31566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31513-L31566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31513-L31566) · [Before (L30649-L30651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30649-L30651)

```diff
-                     function Um(mm) {
-                       return {
-                         videoSegments: mm.videoSegments.map((mm => {
+                       function vU(UU, pU, aU, EU) {
+                         let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                         UU.BU = pU ? Math.min(UU.BU + XU / cU * DU, XU) : 0, 0 === aU ? UU.uU = 0 : EU ? UU.uU = DU : UU.uU += DU;
+                         const vU = Math.min(UU.uU, cU) / cU,
+                           AU = (dU + vU * HU) * aU;
+                         return UU.yVelocity *= Math.pow(sU, DU), Math.abs(UU.yVelocity) < hU && (UU.yVelocity = 0), AU
+                       }
+                       var AU = aU(951),
+                         nU = aU(10368),
+                         MU = aU(2728);
+                       const KU = ["forward", "backward", "left", "right", "jump", "crouch", "sprint"],
+                         VU = new Set(["ControlLeft", "ControlRight"]),
+                         bU = 7,
+                         CU = .1;
+ 
+                       function rU(UU, pU) {
+ ... (38 more added lines; see GitHub link above)
```

#### 1861. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30653-L30664` → after: `L31568-L31596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31568-L31596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31568-L31596) · [Before (L30653-L30664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30653-L30664)

```diff
-                             sequence: xm,
-                             startMs: Qm,
-                             endMs: am,
-                             width: Xm,
-                             height: Om
-                           } = mm;
-                           return {
-                             ..."url" in mm ? {
-                               url: mm.url
-                             } : {
-                               parts: mm.parts,
-                               partUrls: mm.partUrls
+                             held: EU,
+                             flyAccel: cU
+                           } = pU, XU = (EU.has("forward") ? 1 : 0) - (EU.has("backward") ? 1 : 0), hU = (EU.has("right") ? 1 : 0) - (EU.has("left") ? 1 : 0), DU = 0 !== XU || 0 !== hU;
+                           DU ? EU.has("sprint") && (pU.isRunning = !0) : pU.isRunning = !1;
+                           const MU = EU.has("jump") ? 1 : EU.has("crouch") ? -1 : 0,
+                             KU = 0 !== MU && MU !== pU.verticalDirection;
+                           pU.verticalDirection = MU;
+                           const VU = vU(cU, DU, MU, KU, aU * AU.f.clientTicksPerSecond);
+                           cU.yVelocity += VU * aU;
+                           const rU = (pU.isRunning ? nU.b.runningSpeed : nU.b.walkingSpeed) * (1 + cU.BU),
+                             TU = DU ? rU * aU * bU / Math.hypot(XU, hU) : 0,
+                             fU = {
+                               forward: XU * TU,
+                               right: hU * TU,
+                               up: cU.yVelocity * aU * bU
+                             };
+ ... (13 more added lines; see GitHub link above)
```

#### 1862. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30666-L30670` → after: `L31598-L31605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31598-L31605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31598-L31605) · [Before (L30666-L30670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30666-L30670)

```diff
-                             sequence: xm,
-                             startMs: Qm,
-                             endMs: am,
-                             width: Xm,
-                             height: Om
+                             onKeyUp: UU => {
+                               if (rU("Zoom", UU.code)) return void XU(!1);
+                               const pU = TU(UU.code, aU);
+                               null !== pU && (UU.preventDefault(), HU.current.held.delete(pU))
+                             },
+                             onBlur: () => {
+                               HU.current.held.clear(), XU(!1)
+                             }
```

#### 1863. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30672-L30674` → after: `L31607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31607) · [Before (L30672-L30674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30672-L30674)

```diff
-                         })),
-                         telemetryChunks: mm.telemetrySegments,
-                         still: mm.still
+                         }
```

#### 1864. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30676` → after: `L31609-L31627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31609-L31627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31609-L31627) · [Before (L30676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30676)

```diff
-                     }
+                     }, 8898: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => EU.i,
+                         f: () => cU,
+                         j: () => EU.m
+                       });
+                       var EU = aU(8907);
+                       const cU = [!1, !0].flatMap((UU => ["terrain", "liquid", "model", "sky"].map((pU => ({
+                         strict: UU,
+                         program: pU
+                       })))))
+                     }, 8933: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         d: () => KU
+                       });
+                       var EU = aU(8939),
+ ... (3 more added lines; see GitHub link above)
```

#### 1865. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30678-L30689` → after: `L31629-L31634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31629-L31634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31629-L31634) · [Before (L30678-L30689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30678-L30689)

```diff
-                     function Nm(mm, xm, Qm) {
-                       return {
-                         ...Um(mm),
-                         windows: mm.windows,
-                         domEvents: xm,
-                         recordedPointer: Ym(mm),
-                         chapters: mm.windows.map(((mm, xm) => ({
-                           label: Qm(xm + 1),
-                           startMs: mm.startMs,
-                           endMs: mm.endMs
-                         }))),
-                         markers: []
+                       function HU(UU) {
+                         var pU, aU, EU, cU;
+                         return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.endDay) && "number" === typeof(null === (pU = UU.rankingWindow) || void 0 === pU ? void 0 : pU.uniquePlayers) && "number" === typeof(null === (aU = UU.rankingWindow) || void 0 === aU ? v … [truncated]
+                           var aU;
+                           return Array.isArray(null === (aU = UU[pU]) || void 0 === aU ? void 0 : aU.data) && UU[pU].data.length === UU.plays.data.length
+                         }))
```

#### 1866. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30691-L30718` → after: `L31636-L31639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31636-L31639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31636-L31639) · [Before (L30691-L30718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30691-L30718)

```diff
-                     }
-                   }, 10123: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       b: () => am
-                     });
-                     const am = {
-                       1: Qm(10127),
-                       2: Qm(10129),
-                       3: Qm(10137)
-                     }
-                   }, 10184: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       e: () => Pm,
-                       h: () => Jm
-                     });
-                     var am = Qm(54);
- ... (12 more removed lines; see GitHub link above)
+ 
+                       function sU(UU) {
+                         var pU;
+                         return "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.ccuEndBucketMs) && "number" === typeof UU.bucketMinutes && Array.isArray(null === (pU = UU.ccu) || void 0 === pU ? void 0 : pU.data)
```

#### 1867. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30720-L30732` → after: `L31641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31641) · [Before (L30720-L30732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30720-L30732)

```diff
-                     }
-                     var ym = Qm(898),
-                       em = Qm(10187),
-                       Fm = Qm(2662);
-                     const bm = ["forward", "backward", "left", "right", "jump", "crouch", "sprint"],
-                       Vm = new Set(["ControlLeft", "ControlRight"]),
-                       Dm = 7,
-                       um = .1;
- 
-                     function Pm(mm, xm) {
-                       var Qm, am;
-                       return null !== (Qm = null === (am = Fm.t[mm]) || void 0 === am ? void 0 : am.includes(xm)) && void 0 !== Qm && Qm
-                     }
+                       const hU = ["plays", "uniquePlayers", "sessionMs", "gamesWithData"];
```

#### 1868. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30734-L30737` → after: `L31643-L31645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31643-L31645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31643-L31645) · [Before (L30734-L30737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30734-L30737)

```diff
-                     function tm(mm, xm) {
-                       var Qm;
-                       return Vm.has(mm) || xm.has(mm) ? null : null !== (Qm = bm.find((xm => Pm(xm, mm)))) && void 0 !== Qm ? Qm : null
-                     }
+                       function DU(UU) {
+                         return null !== UU && "object" === typeof UU && "p20" in UU && "p50" in UU && "p80" in UU
+                       }
```

#### 1869. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30739-L30754` → after: `L31647-L31835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31647-L31835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31647-L31835) · [Before (L30739-L30754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30739-L30754)

```diff
-                     function Jm(mm) {
-                       let {
-                         isEnabled: xm,
-                         claimedKeyCodes: Qm,
-                         IU: Fm,
-                         onZoomChange: bm
-                       } = mm;
-                       const Vm = (0, am.useRef)(Fm);
-                       Vm.current = Fm;
-                       const Jm = (0, am.useRef)({
-                         held: new Set,
-                         isRunning: !1,
-                         flyAccel: new Km,
-                         verticalDirection: 0,
-                         frame: null,
-                         lastTimeMs: 0
+                       function vU(UU) {
+                         var pU, aU;
+                         if ("string" !== typeof(null === UU || void 0 === UU ? void 0 : UU.endDay) || "number" !== typeof(null === (pU = UU.scope) || void 0 === pU ? void 0 : pU.gameCount) || "number" !== typeof(null === (aU = UU.rankingWindow) || void 0 === aU ? void 0 : aU.days … [truncated]
+                         if (!DU(UU.rankingWindow.dailyPlays) || !DU(UU.rankingWindow.sessionMs)) return !1;
+                         const EU = UU.dropoffCurve;
+                         if (null !== EU && void 0 !== EU) {
+                           if ("number" !== typeof EU.maxBucketMinute || !Array.isArray(EU.survivalPercents)) return !1;
+                           if (EU.survivalPercents.length !== EU.maxBucketMinute + 1) return !1;
+                           if (!EU.survivalPercents.every(DU)) return !1
+                         }
+                         return hU.every((pU => {
+                           var aU;
+                           return Array.isArray(null === (aU = UU[pU]) || void 0 === aU ? void 0 : aU.data) && UU[pU].data.length === UU.plays.data.length
+                         }))
+                       }
+ 
+ ... (173 more added lines; see GitHub link above)
```

#### 1870. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30756-L30789` → after: `L31837-L31851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31837-L31851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31837-L31851) · [Before (L30756-L30789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30756-L30789)

```diff
-                       (0, am.useEffect)((() => {
-                         const mm = Jm.current;
-                         return () => {
-                           null !== mm.frame && cancelAnimationFrame(mm.frame)
-                         }
-                       }), []), (0, am.useEffect)((() => {
-                         xm || (Jm.current.held.clear(), bm(!1))
-                       }), [xm, bm]);
-                       const Am = mm => {
-                         const xm = Jm.current,
-                           Qm = Math.min(um, Math.max(0, (mm - xm.lastTimeMs) / 1e3));
-                         xm.lastTimeMs = mm;
-                         const {
-                           held: am,
-                           flyAccel: Km
-                         } = xm, Fm = (am.has("forward") ? 1 : 0) - (am.has("backward") ? 1 : 0), bm = (am.has("right") ? 1 : 0) - (am.has("left") ? 1 : 0), Pm = 0 !== Fm || 0 !== bm;
- ... (18 more removed lines; see GitHub link above)
+                       var EU = aU(10437),
+                         cU = aU(1690),
+                         XU = aU(1572),
+                         dU = aU(1566),
+                         HU = aU(10426),
+                         sU = aU(10432),
+                         hU = aU(1182);
+                       const DU = 1e3,
+                         vU = 3e4,
+                         AU = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");
+ 
+                       function nU(UU) {
+                         const pU = new AbortController,
+                           aU = () => {
+                             (0, XU.f)(UU) === AU && pU.abort()
```

#### 1871. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30791-L30811` → after: `L31853-L31951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31853-L31951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31853-L31951) · [Before (L30791-L30811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30791-L30811)

```diff
-                         if (0 === Tm.forward && 0 === Tm.right && 0 === Tm.up || Vm.current(Tm), !Pm && 0 === tm && 0 === Km.yVelocity) return xm.frame = null, void Km.reset();
-                         xm.frame = requestAnimationFrame(Am)
-                       };
-                       return {
-                         keyHandlers: {
-                           onKeyDown: mm => {
-                             if (!xm || mm.ctrlKey || mm.metaKey || mm.altKey) return;
-                             if (Pm("Zoom", mm.code)) return mm.preventDefault(), void bm(!0);
-                             const am = tm(mm.code, Qm);
-                             if (null === am) return;
-                             mm.preventDefault();
-                             const Xm = Jm.current;
-                             Xm.held.add(am), null === Xm.frame && (Xm.lastTimeMs = performance.now(), Xm.frame = requestAnimationFrame(Am))
-                           },
-                           onKeyUp: mm => {
-                             if (Pm("Zoom", mm.code)) return void bm(!1);
- ... (5 more removed lines; see GitHub link above)
+                         return aU(), null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
+                           once: !0
+                         }), pU.signal
+                       }
+                       class MU {
+                         constructor(UU) {
+                           this.deps = UU, this.country = null
+                         }
+                         isOn() {
+                           return this.deps.isOn(this.country)
+                         }
+                         async silentAddress(UU, pU) {
+                           const aU = this.deps.seats.answered;
+                           if (!await this.deps.seats.whenSlow(pU) || !this.isOn()) return null;
+                           const EU = UU();
+                           if (null === EU) return null;
+ ... (83 more added lines; see GitHub link above)
```

#### 1872. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30815-L30886` → after: `L31955-L31958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31955-L31958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31955-L31958) · [Before (L30815-L30886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30815-L30886)

```diff
-                     }
-                   }, 8753: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       d: () => am.j,
-                       f: () => Xm,
-                       j: () => am.o
-                     });
-                     var am = Qm(8762);
-                     const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
-                       strict: mm,
-                       program: xm
-                     })))))
-                   }, 8793: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       c: () => cm
-                     });
- ... (56 more removed lines; see GitHub link above)
+ 
+                       function KU(UU, pU) {
+                         const aU = () => {
+                           (0, hU.j)() === ("hidden" === UU) && pU()
```

#### 1873. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30888` → after: `L31960-L31962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31960-L31962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31960-L31962) · [Before (L30888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30888)

```diff
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-timings-absolute", mm, am)
+                         return aU(), document.addEventListener("visibilitychange", aU), () => {
+                           document.removeEventListener("visibilitychange", aU)
+                         }
```

#### 1874. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30890-L30894` → after: `L31964-L31982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31964-L31982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31964-L31982) · [Before (L30890-L30894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30890-L30894)

```diff
-                       async getGameEventTimingsRelative(mm, xm) {
-                         const Qm = {
-                           gameAnalyticsId: xm
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-timings-relative", mm, Qm)
+ 
+                       function VU() {
+                         return new MU({
+                           isOn: UU => !0 === (0, dU.j)(cU.m, {
+                             country: UU
+                           }),
+                           isOnNow: async UU => {
+                             const pU = {
+                               maxAgeMs: vU,
+                               timeoutMs: DU,
+                               country: UU
+                             };
+                             return !0 === await (0, dU.v)(cU.m, pU)
+                           },
+                           probe: sU.d,
+                           seats: HU.F,
+ ... (3 more added lines; see GitHub link above)
```

#### 1875. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30896-L30900` → after: `L31984-L32014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR31984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L31984-L32014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L31984-L32014) · [Before (L30896-L30900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30896-L30900)

```diff
-                       async getGamePlayerHeatmap(mm, xm) {
-                         const Qm = {
-                           gameAnalyticsId: xm
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-player-heatmap", mm, Qm)
+                     }, 10426: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         A: () => rU,
+                         D: () => nU,
+                         F: () => VU,
+                         I: () => bU,
+                         L: () => KU,
+                         d: () => dU,
+                         g: () => DU,
+                         i: () => AU,
+                         m: () => HU,
+                         n: () => sU,
+                         r: () => hU,
+                         s: () => cU,
+                         w: () => XU,
+                         x: () => vU
+ ... (15 more added lines; see GitHub link above)
```

#### 1876. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30902-L30908` → after: `L32016-L32045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32016-L32045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32016-L32045) · [Before (L30902-L30908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30902-L30908)

```diff
-                       async getGamePlayerHeatmapTime(mm, xm, Qm, am) {
-                         const Xm = {
-                           gameAnalyticsId: xm,
-                           gameCategoryId: Qm,
-                           startInterval: am
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-player-heatmap-time", mm, Xm)
+                       class MU {
+                         constructor() {
+                           this.count = 0, this.answers = 0, this.waiting = new Set
+                         }
+                         get answered() {
+                           return this.answers
+                         }
+                         answer() {
+                           this.answers++
+                         }
+                         get awaited() {
+                           return this.waiting.size > 0
+                         }
+                         add() {
+                           this.count++;
+                           for (const UU of this.waiting) UU()
+ ... (14 more added lines; see GitHub link above)
```

#### 1877. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30910-L30915` → after: `L32047-L32065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32047-L32065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32047-L32065) · [Before (L30910-L30915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30910-L30915)

```diff
-                       async getGameEventHeatmaps(mm, xm, Qm) {
-                         const am = {
-                           gameAnalyticsId: xm,
-                           gameCategoryId: Qm
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-heatmaps", mm, am)
+                       const KU = new MU,
+                         VU = new MU,
+                         bU = new MU;
+                       class CU {
+                         constructor(UU, pU, aU) {
+                           this.legs = pU, this.countdown = void 0, this.stopped = !1, this.counted = !1, this.countdown = new EU.b(UU, (() => {
+                             void 0 !== aU ? this.countdown = new EU.b(DU, (() => {
+                               pU.awaited && aU(), setTimeout((() => {
+                                 this.count()
+                               }), 0)
+                             })) : this.count()
+                           }))
+                         }
+                         count() {
+                           this.stopped || (this.counted = !0, this.legs.add())
+                         }
+ ... (3 more added lines; see GitHub link above)
```

#### 1878. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30917-L30921` → after: `L32067-L32087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32067-L32087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32067-L32087) · [Before (L30917-L30921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30917-L30921)

```diff
-                       async getGameEventValues(mm, xm) {
-                         const Qm = {
-                           gameAnalyticsId: xm
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-values", mm, Qm)
+                       class rU {
+                         constructor(UU) {
+                           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "socket",
+                             aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+                           this.readAnswers = aU, this.timeout = void 0, this.slow = new CU(8e3, KU), this.quiet = void 0, this.silentRoom = null, this.stopped = !1, this.timeout = new EU.b(45e3, (() => {
+                             this.readAnswers(), UU()
+                           })), this.quiet = "seat" === pU ? new CU(cU, VU) : null
+                         }
+                         stop() {
+                           var UU, pU;
+                           this.stopped = !0, this.timeout.stop(), this.slow.stop(), null === (UU = this.quiet) || void 0 === UU || UU.stop(), null === (pU = this.silentRoom) || void 0 === pU || pU.stop()
+                         }
+                         heard() {
+                           VU.answer()
+                         }
+                         answered() {
+ ... (5 more added lines; see GitHub link above)
```

#### 1879. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30923-L30927` → after: `L32089-L32103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32089-L32103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32089-L32103) · [Before (L30923-L30927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30923-L30927)

```diff
-                       async getGameAnalyticsLimits(mm, xm) {
-                         const Qm = {
-                           gameAnalyticsId: xm
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-analytics-limits", mm, Qm)
+                     }, 10339: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => cU
+                       });
+                       const EU = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
+                         granularity: "grapheme"
+                       }) : null;
+ 
+                       function cU(UU) {
+                         return null === EU ? Array.from(UU) : Array.from(EU.segment(UU), (UU => {
+                           let {
+                             segment: pU
+                           } = UU;
+                           return pU
+                         }))
```

#### 1880. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30929-L30933` → after: `L32105-L32130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32105-L32130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32105-L32130) · [Before (L30929-L30933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30929-L30933)

```diff
-                       async getGamePlayerEventValues(mm, xm) {
-                         const Qm = {
-                           gameAnalyticsId: xm
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-player-event-values", mm, Qm)
+                     }, 10432: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         d: () => dU,
+                         h: () => XU
+                       });
+                       var EU = aU(10437),
+                         cU = aU(1572);
+ 
+                       function XU(UU) {
+                         return `https://${UU}/version`
+                       }
+                       async function dU(UU, pU) {
+                         const aU = performance.now(),
+                           EU = await (0, cU.p)(UU, {
+                             cache: "no-store"
+                           }, pU, (async UU => {
+ ... (10 more added lines; see GitHub link above)
```

#### 1881. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30935-L30936` → after: `L32132-L32160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32132-L32160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32132-L32160) · [Before (L30935-L30936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30935-L30936)

```diff
-                       async getGameEventValueSpread(mm, xm) {
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-value-spread", mm, xm)
+                       async function HU(UU) {
+                         if (!UU.ok) {
+                           const pU = await UU.text().catch((() => ""));
+                           return 403 === UU.status && pU === EU.b ? "ipv6Refused" : "other"
+                         }
+                         const pU = await UU.json().catch((() => null));
+                         return "object" === typeof pU && null !== pU && Number.isFinite(pU.version) ? "ours" : "other"
+                       }
+                     }, 10439: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         A: () => HU,
+                         d: () => hU,
+                         g: () => XU,
+                         k: () => dU,
+                         m: () => cU,
+                         q: () => nU,
+ ... (13 more added lines; see GitHub link above)
```

#### 1882. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30938-L30942` → after: `L32162-L32165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32162-L32165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32162-L32165) · [Before (L30938-L30942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30938-L30942)

```diff
-                       async getGameCustomEventsPlayerTotals(mm, xm) {
-                         const Qm = {
-                           gameAnalyticsId: xm
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-custom-events-player-totals", mm, Qm)
+                       class sU extends Error {
+                         constructor() {
+                           super("the game was left while it reconnected"), this.name = "AbortError"
+                         }
```

#### 1883. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30944-L30945` → after: `L32167-L32173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32167-L32173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32167-L32173) · [Before (L30944-L30945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30944-L30945)

```diff
-                       async getGameEventFlow(mm, xm) {
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-flow", mm, xm)
+                       class hU extends Error {
+                         constructor(UU, pU) {
+                           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+                             EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+                             cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+                           super(UU), this.stage = pU, this.code = aU, this.serverText = EU, this.socketOpened = cU, this.name = "JoinError"
+                         }
```

#### 1884. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30947-L30948` → after: `L32175-L32178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32175-L32178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32175-L32178) · [Before (L30947-L30948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30947-L30948)

```diff
-                       async getGameEventPairCounts(mm, xm) {
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-pair-counts", mm, xm)
+                       class DU extends Error {
+                         constructor(UU) {
+                           super(UU), this.final = !0, this.name = "ResumeRefusedError"
+                         }
```

#### 1885. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30950-L30957` → after: `L32180-L32185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32180-L32185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32180-L32185) · [Before (L30950-L30957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30950-L30957)

```diff
-                       async getGameWorldCodeDigest(mm, xm) {
-                         const Qm = {
-                             gameAnalyticsId: xm
-                           },
-                           am = await this.makeStudioApiRequest("/index/studio/get-game-world-code-digest", mm, Qm),
-                           Xm = null === am || void 0 === am ? void 0 : am.digest;
-                         if (null !== Xm && !(Array.isArray(null === Xm || void 0 === Xm ? void 0 : Xm.events) && Array.isArray(Xm.callbacks) && Array.isArray(Xm.constants) && Array.isArray(Xm.playerText))) throw new Error("Malformed studio World Code digest response");
-                         return am
+                       class vU extends Error {
+                         constructor(UU) {
+                           super((0, EU.h)(UU), {
+                             cause: UU
+                           }), this.name = "TrafficCheckError"
+                         }
```

#### 1886. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30959-L30979` → after: `L32187-L32193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32187-L32193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32187-L32193) · [Before (L30959-L30979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30959-L30979)

```diff
-                       async getCustomGameBaseline(mm, xm) {
-                         const Qm = {
-                             platformScope: xm
-                           },
-                           am = await this.makeStudioApiRequest("/index/studio/get-custom-game-baseline", mm, Qm);
-                         if (! function(mm) {
-                             var xm, Qm;
-                             if ("string" !== typeof(null === mm || void 0 === mm ? void 0 : mm.endDay) || "number" !== typeof(null === (xm = mm.scope) || void 0 === xm ? void 0 : xm.gameCount) || "number" !== typeof(null === (Qm = mm.rankingWindow) || void 0 === Qm ? void 0 : Qm. … [truncated]
-                             if (!Ym(mm.rankingWindow.dailyPlays) || !Ym(mm.rankingWindow.sessionMs)) return !1;
-                             const am = mm.dropoffCurve;
-                             if (null !== am && void 0 !== am) {
-                               if ("number" !== typeof am.maxBucketMinute || !Array.isArray(am.survivalPercents)) return !1;
-                               if (am.survivalPercents.length !== am.maxBucketMinute + 1) return !1;
-                               if (!am.survivalPercents.every(Ym)) return !1
-                             }
-                             return gm.every((xm => {
- ... (5 more removed lines; see GitHub link above)
+                       class AU extends Error {
+                         constructor(UU, pU, aU) {
+                           let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+                           super(UU, {
+                             cause: aU
+                           }), this.networkLost = pU, this.httpStatus = EU, this.name = "SeatRequestError"
+                         }
```

#### 1887. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30981-L30991` → after: `L32195-L32199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32195-L32199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32195-L32199) · [Before (L30981-L30991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30981-L30991)

```diff
-                       async getCustomGameBaselineCcu(mm, xm, Qm) {
-                         const am = {
-                             period: xm,
-                             platformScope: Qm
-                           },
-                           Xm = await this.makeStudioApiRequest("/index/studio/get-custom-game-baseline-ccu", mm, am);
-                         if (! function(mm) {
-                             var xm;
-                             return "number" === typeof(null === mm || void 0 === mm ? void 0 : mm.ccuEndBucketMs) && "number" === typeof mm.bucketMinutes && Array.isArray(null === (xm = mm.ccu) || void 0 === xm ? void 0 : xm.data)
-                           }(Xm)) throw new Error("Malformed studio custom game baseline ccu response");
-                         return Xm
+                       class nU extends Error {
+                         constructor(UU, pU) {
+                           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                           super(UU), this.code = pU, this.serverText = aU, this.name = "MatchmakeError"
+                         }
```

#### 1888. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L30993-L31001` → after: `L32201-L32203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32201-L32203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32201-L32203) · [Before (L30993-L31001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L30993-L31001)

```diff
-                       async listReplays(mm, xm) {
-                         const Qm = {
-                             gameAnalyticsId: xm
-                           },
-                           am = await this.makeStudioApiRequest("/index/studio/list-replays", mm, Qm);
-                         if (! function(mm) {
-                             return Array.isArray(null === mm || void 0 === mm ? void 0 : mm.recordings) && "number" === typeof mm.dailyQuota
-                           }(am)) throw new Error("Malformed studio replay list response");
-                         return am
+                     }, 8923: (UU, pU, aU) => {
+                       function EU(UU, pU) {
+                         return dU(UU, pU)
```

#### 1889. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31003-L31012` → after: `L32205-L32207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32205-L32207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32205-L32207) · [Before (L31003-L31012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31003-L31012)

```diff
-                       async getReplay(mm, xm, Qm) {
-                         const am = {
-                             gameAnalyticsId: xm,
-                             recordingId: Qm
-                           },
-                           Xm = await this.makeStudioApiRequest("/index/studio/get-replay", mm, am);
-                         if (! function(mm) {
-                             return Array.isArray(null === mm || void 0 === mm ? void 0 : mm.windows) && Array.isArray(mm.videoSegments) && Array.isArray(mm.telemetrySegments) && ("ready" === mm.rrwebStatus || "preparing" === mm.rrwebStatus) && ("string" === typeof mm.rrwebUrl ||  … [truncated]
-                           }(Xm)) throw new Error("Malformed studio replay response");
-                         return Xm
+ 
+                       function cU(UU, pU) {
+                         return dU(XU(UU), XU(pU))
```

#### 1890. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31014-L31019` → after: `L32209-L32218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32209-L32218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32209-L32218) · [Before (L31014-L31019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31014-L31019)

```diff
-                       async getReplaySegmentUrls(mm, xm, Qm, Xm, Om) {
-                         const nm = {
-                             gameAnalyticsId: xm,
-                             recordingId: Qm,
-                             sequences: Xm,
-                             telemetrySequences: Om
+ 
+                       function XU(UU) {
+                         var pU, aU, EU, cU, XU;
+                         return {
+                           textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
+                           modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
+                           skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
+                           customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
+                             fontFaces: [],
+                             classStyles: {}
```

#### 1891. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31021-L31023` → after: `L32220-L32221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32220-L32221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32220-L32221) · [Before (L31021-L31023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31021-L31023)

```diff
-                           gm = await this.makeStudioApiRequest(am.f, mm, nm);
-                         if (!Array.isArray(null === gm || void 0 === gm ? void 0 : gm.videoSegments) || !Array.isArray(gm.telemetrySegments)) throw new Error("Malformed studio replay segment URLs response");
-                         return gm
+                           animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
+                         }
```

#### 1892. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31052-L31096` → after: `L32224-L32230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32224-L32230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32224-L32230) · [Before (L31052-L31096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31052-L31096)

```diff
-                     function um(mm) {
-                       return new URL(mm).hostname
-                     }
-                     async function Pm(mm, xm) {
-                       const Qm = performance.now(),
-                         am = await (0, gm.p)(mm, {
-                           cache: "no-store"
-                         }, xm, (async mm => {
-                           const xm = Math.round(performance.now() - Qm);
-                           return {
-                             answer: await tm(mm),
-                             ms: xm
-                           }
-                         }));
-                       return null !== am && void 0 !== am ? am : {
-                         answer: "none",
- ... (29 more removed lines; see GitHub link above)
+                       function dU(UU, pU) {
+                         if (UU === pU) return !0;
+                         if ("object" !== typeof UU || "object" !== typeof pU || null === UU || null === pU || Array.isArray(UU) !== Array.isArray(pU)) return !1;
+                         const aU = UU,
+                           EU = pU,
+                           cU = Object.keys(aU);
+                         return cU.length === Object.keys(EU).length && cU.every((UU => Object.prototype.hasOwnProperty.call(EU, UU) && dU(aU[UU], EU[UU])))
```

#### 1893. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31098-L31126` → after: `L32232-L32248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32232-L32248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32232-L32248) · [Before (L31098-L31126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31098-L31126)

```diff
-                       async afterEarlySilence(mm, xm) {
-                         const Qm = um(mm),
-                           Xm = this.stored();
-                         if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
-                         const Om = (0, am.h)(Qm),
-                           nm = this.probeHost(Om, 4e3);
-                         if (await this.deps.silenceSwitchOff()) return null;
-                         const {
-                           answer: gm
-                         } = await nm;
-                         return "ours" !== gm ? "none" === gm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", xm), Dm(mm, Om))
-                       }
-                       afterCarried(mm) {
-                         this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
-                           route: "cloudflare",
-                           until: this.deps.now() + Fm
- ... (13 more removed lines; see GitHub link above)
+                       aU.d(pU, {
+                         d: () => cU,
+                         g: () => EU
+                       })
+                     }, 8919: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         d: () => dU,
+                         f: () => HU
+                       });
+                       var EU = aU(3255),
+                         cU = aU(8923);
+                       let XU = null;
+ 
+                       function dU(UU) {
+                         XU = {
+                           pack: UU.metaData.id === EU.e ? null : UU
+ ... (1 more added lines; see GitHub link above)
```

#### 1894. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31128-L31130` → after: `L32250-L32252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32250-L32252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32250-L32252) · [Before (L31128-L31130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31128-L31130)

```diff
-                       async waitToRetry(mm) {
-                         const xm = 1e3 + 2e3 * this.deps.random();
-                         return await this.deps.sleep(xm, mm).then((() => !0), (() => !1))
+ 
+                       function HU(UU) {
+                         return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
```

#### 1895. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31132-L31133` → after: `L32254-L32256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32254-L32256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32254-L32256) · [Before (L31132-L31133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31132-L31133)

```diff
-                       afterAutoRetryJoined(mm) {
-                         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
+                     }, 10506: (UU, pU, aU) => {
+                       function EU(UU) {
+                         return Math.round(10 * UU) >= 1e3 ? 0 : Math.round(100 * UU) < 100 ? 2 : 1
```

#### 1896. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31135-L31137` → after: `L32258-L32259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32258-L32259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32258-L32259) · [Before (L31135-L31137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31135-L31137)

```diff
-                       afterAutoRetryFailed(mm) {
-                         if (!this.deps.enabled) return;
-                         if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
+ 
+                       function cU(UU) {
```

#### 1897. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31139` → after: `L32261-L32263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32261-L32263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32261-L32263) · [Before (L31139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31139)

```diff
-                           joinFailure: xm
+                           earningsPerPlayer_total: pU,
+                           earningsPerPlayer_superGems: aU,
+                           earningsPerPlayer_memberCores: EU
```

#### 1898. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31141-L31146` → after: `L32265-L32269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32265-L32269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32265-L32269) · [Before (L31141-L31146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31141-L31146)

```diff
-                         void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
-                       }
-                       afterMatchmade(mm) {
-                         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-                         const xm = (0, am.n)(um(mm));
-                         this.deps.report("game_server_route", xm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+                         return void 0 === pU || void 0 === aU || void 0 === EU ? null : {
+                           total: pU,
+                           superGems: aU,
+                           memberCores: EU
+                         }
```

#### 1899. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31148-L31153` → after: `L32271-L32296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32271-L32296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32271-L32296) · [Before (L31148-L31153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31148-L31153)

```diff
-                       async checkStalledJoin(mm, xm, Qm) {
-                         const am = um(mm);
-                         if (!this.deps.enabled || !this.checksJoinsTo(am) || !await this.deps.seatLegs.whenSlow(xm)) return null;
-                         const Xm = this.deps.seatLegs.answered,
-                           Om = await this.check(am);
-                         return Qm() ? this.settle(Om) ? "blocked" : "reported" : "blocked" !== Om.outcome || xm.aborted || this.deps.seatLegs.answered !== Xm ? null : (this.settle(Om), "blocked")
+                       aU.d(pU, {
+                         c: () => EU,
+                         g: () => cU
+                       })
+                     }, 8644: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         A: () => MU,
+                         D: () => nU,
+                         d: () => vU,
+                         e: () => EU,
+                         i: () => dU,
+                         k: () => bU,
+                         o: () => VU,
+                         p: () => HU,
+                         s: () => cU,
+                         v: () => XU,
+ ... (10 more added lines; see GitHub link above)
```

#### 1900. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31155-L31156` → after: `L32298-L32300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32298-L32300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32298-L32300) · [Before (L31155-L31156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31155-L31156)

```diff
-                       afterAliasJoinLeft(mm) {
-                         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
+ 
+                       function XU(UU) {
+                         return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
```

#### 1901. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31158-L31172` → after: `L32302-L32305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32302-L32305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32302-L32305) · [Before (L31158-L31172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31158-L31172)

```diff
-                       afterJoined(mm) {
-                         if (!this.deps.enabled) return;
-                         this.aliasFailedAt = null;
-                         const xm = um(mm),
-                           Qm = (0, am.n)(xm);
-                         if (!Qm && !(0, am.p)(xm)) return;
-                         Qm && this.deps.report("game_server_route", "cf_join", 0);
-                         const Xm = Qm || this.deps.random() < .01,
-                           Om = this.deps.sampledPage && !this.directRttTimed;
-                         if (!Xm && !Om) return;
-                         this.directRttTimed = !0;
-                         const nm = Qm ? (0, am.k)(xm) : xm;
-                         this.deps.delay(2e4).then((async () => {
-                           await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
-                         }))
+                       const dU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${EU.source}`, "g");
+ 
+                       function HU(UU, pU) {
+                         return 2 === UU.length ? pU.replace(/^ (.*) $/, "$1") : pU
```

#### 1902. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31174-L31183` → after: `L32307-L32309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32307-L32309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32307-L32309) · [Before (L31174-L31183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31174-L31183)

```diff
-                       async afterAliasJoinFailed(mm, xm, Qm) {
-                         var am;
-                         let {
-                           gameServerUnreachable: Xm,
-                           joinFailure: Om
-                         } = xm;
-                         return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", … [truncated]
-                           route: "direct",
-                           until: this.deps.now() + 36e5
-                         }), null))
+ 
+                       function sU(UU) {
+                         return "" === UU.trim()
```

#### 1903. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31185-L31186` → after: `L32311-L32315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32311-L32315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32311-L32315) · [Before (L31185-L31186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31185-L31186)

```diff
-                       checksJoinsTo(mm) {
-                         return (0, am.p)(mm) && "direct" !== this.heldRoute()
+ 
+                       function hU(UU) {
+                         const pU = [];
+                         for (const aU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) pU.length > 0 && pU[pU.length - 1].endsWith("\\") ? pU[pU.length - 1] += `|${aU}` : pU.push(aU);
+                         return pU.map((UU => UU.trim().replaceAll("\\|", "|")))
```

#### 1904. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31188-L31216` → after: `L32317-L32341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32317-L32341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32317-L32341) · [Before (L31188-L31216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31188-L31216)

```diff
-                       settle(mm) {
-                         let {
-                           outcome: xm,
-                           cfMs: Qm
-                         } = mm;
-                         return this.deps.report("game_server_route", xm, Qm), "blocked" === xm && (this.store({
-                           route: "cloudflare",
-                           until: this.deps.now() + 1728e5
-                         }), !0)
-                       }
-                       async check(mm) {
-                         const xm = this.probeHost((0, am.h)(mm));
-                         if ("none" !== (await this.probeHost(mm)).answer) return {
-                           outcome: "direct_reachable",
-                           cfMs: 0
-                         };
- ... (13 more removed lines; see GitHub link above)
+                       const DU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/,
+                         vU = /^[ \t]*!\[([^\]]+)\]\((\/[^)\s]+|https:\/\/[^)\s]+)\)[ \t]*$/;
+ 
+                       function AU(UU) {
+                         const pU = [],
+                           aU = [{
+                             indent: -1,
+                             items: pU
+                           }];
+                         let EU = null;
+                         for (const cU of UU) {
+                           const UU = cU.match(DU);
+                           if (!UU) {
+                             EU && (EU.text += ` ${cU.trim()}`);
+                             continue
+                           }
+ ... (9 more added lines; see GitHub link above)
```

#### 1905. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31219-L31236` → after: `L32345-L32422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32345-L32422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32345-L32422) · [Before (L31219-L31236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31219-L31236)

```diff
-                       async reportRtt(mm, xm, Qm) {
-                         const am = "ours" === (await this.probeHost(mm)).answer ? await this.probeHost(mm) : null;
-                         "ours" === (null === am || void 0 === am ? void 0 : am.answer) ? this.deps.report("game_server_rtt", xm, am.ms): this.deps.report("game_server_rtt", Qm, 0)
-                       }
-                       probeHost(mm) {
-                         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
-                         return this.deps.probe(`https://${mm}/version`, xm)
-                       }
-                       stored() {
-                         return function(mm) {
-                           if ("object" !== typeof mm || null === mm) return null;
-                           const {
-                             route: xm,
-                             until: Qm
-                           } = mm;
-                           return "cloudflare" !== xm && "direct" !== xm || "number" !== typeof Qm ? null : {
- ... (2 more removed lines; see GitHub link above)
+ 
+                       function nU(UU) {
+                         const pU = UU.replace(/\r\n/g, "\n").split("\n"),
+                           aU = [];
+                         let EU = 0;
+                         for (; EU < pU.length;) {
+                           const UU = pU[EU];
+                           if (sU(UU)) {
+                             EU++;
+                             continue
+                           }
+                           const cU = UU.match(/^\s*```\s*(\w*)\s*$/);
+                           if (cU) {
+                             const UU = [];
+                             for (EU++; EU < pU.length && !/^\s*```\s*$/.test(pU[EU]);) UU.push(pU[EU]), EU++;
+                             EU++, aU.push({
+ ... (62 more added lines; see GitHub link above)
```

#### 1906. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31238-L31300` → after: `L32424-L32428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32424-L32428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32424-L32428) · [Before (L31238-L31300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31238-L31300)

```diff
-                         }(this.deps.storage.getItem(Vm))
-                       }
-                       heldRoute() {
-                         const mm = this.stored();
-                         return null !== mm && mm.until > this.deps.now() ? mm.route : null
-                       }
-                       store(mm) {
-                         this.deps.storage.setItem(Vm, mm)
-                       }
-                     }({
-                       storage: Om.f,
-                       silenceSwitchOff: () => (0, em.c)(Xm.m, {
-                         maxAgeMs: 0,
-                         timeoutMs: 4e3
-                       }),
-                       probe: Pm,
- ... (47 more removed lines; see GitHub link above)
+                           const MU = [];
+                           for (; EU < pU.length && !sU(pU[EU]) && !/^\s*```/.test(pU[EU]) && !/^#{1,6}\s/.test(pU[EU]) && !pU[EU].startsWith(">") && !DU.test(pU[EU]) && !vU.test(pU[EU]) && (!pU[EU].trim().startsWith("|") || 0 !== MU.length);) MU.push(pU[EU].trim()), EU++;
+                           0 === MU.length && (MU.push(pU[EU].trim()), EU++), aU.push({
+                             kind: "paragraph",
+                             text: MU.join(" ")
```

#### 1907. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31302-L31312` → after: `L32430-L32431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32430-L32431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32430-L32431) · [Before (L31302-L31312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31302-L31312)

```diff
-                         }))
-                       }
-                     };
-                     class nm {
-                       constructor(mm) {
-                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new am.e(45e3, mm), this.slow = new am.e(8e3, (() => {
-                           this.countedSlow = !0, Om.add()
-                         }))
-                       }
-                       restart() {
-                         Om.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+                         }
+                         return aU
```

#### 1908. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31314-L31315` → after: `L32433-L32474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32433-L32474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32433-L32474) · [Before (L31314-L31315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31314-L31315)

```diff
-                       stop() {
-                         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+ 
+                       function MU(UU) {
+                         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                         const aU = nU(UU);
+                         let EU = "";
+                         const cU = [],
+                           XU = [],
+                           dU = new Map;
+                         for (const hU of aU) {
+                           if ("heading" === hU.kind) {
+                             var HU;
+                             const UU = (null !== (HU = dU.get(hU.anchor)) && void 0 !== HU ? HU : 0) + 1;
+                             dU.set(hU.anchor, UU), UU > 1 && (hU.anchor = `${hU.anchor}-${UU}`)
+                           }
+                           if ("heading" === hU.kind && 1 === hU.level && !EU) {
+                             EU = hU.text;
+ ... (26 more added lines; see GitHub link above)
```

#### 1909. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31317-L31318` → after: `L32476-L32484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32476-L32484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32476-L32484) · [Before (L31317-L31318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31317-L31318)

```diff
-                       answered() {
-                         this.stop(), Om.answer()
+ 
+                       function KU(UU) {
+                         return [{
+                           heading: null,
+                           blocks: UU.intro
+                         }, ...UU.sections.map((UU => ({
+                           heading: UU.heading,
+                           blocks: UU.blocks
+                         })))]
```

#### 1910. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31320-L31321` → after: `L32486-L32488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32486-L32488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32486-L32488) · [Before (L31320-L31321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31320-L31321)

```diff
-                       socketOpened() {
-                         this.slow.stop(), this.uncountSlow(), Om.answer()
+ 
+                       function VU(UU) {
+                         return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? VU(UU.blocks) : []))
```

#### 1911. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31323-L31324` → after: `L32490-L32510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32490-L32510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32490-L32510) · [Before (L31323-L31324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31323-L31324)

```diff
-                       uncountSlow() {
-                         this.countedSlow && (this.countedSlow = !1, Om.remove())
+ 
+                       function bU(UU) {
+                         switch (UU.kind) {
+                           case "heading":
+                           case "paragraph":
+                             return UU.text;
+                           case "code":
+                             return UU.code;
+                           case "table":
+                             return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
+                           case "list": {
+                             const pU = UU => UU.map((UU => `${UU.text} ${pU(UU.children)}`)).join(" ");
+                             return pU(UU.items)
+                           }
+                           case "quote":
+                             return UU.blocks.map(bU).join(" ");
+ ... (5 more added lines; see GitHub link above)
```

#### 1912. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31326-L31346` → after: `L32512-L32520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32512-L32520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32512-L32520) · [Before (L31326-L31346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31326-L31346)

```diff
-                     }
-                   }, 10156: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       d: () => Xm
-                     });
-                     const am = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
-                       granularity: "grapheme"
-                     }) : null;
- 
-                     function Xm(mm) {
-                       return null === am ? Array.from(mm) : Array.from(am.segment(mm), (mm => {
-                         let {
-                           segment: xm
-                         } = mm;
-                         return xm
-                       }))
- ... (5 more removed lines; see GitHub link above)
+                     }, 10437: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => sU,
+                         c: () => cU,
+                         e: () => XU,
+                         f: () => dU,
+                         j: () => HU
+                       });
+                       const EU = "cf-";
```

#### 1913. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31348-L31350` → after: `L32522-L32524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32522-L32524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32522-L32524) · [Before (L31348-L31350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31348-L31350)

```diff
-                     function Xm(mm, xm) {
-                       return nm(Om(mm), Om(xm))
-                     }
+                       function cU(UU) {
+                         return `${EU}${UU}`
+                       }
```

#### 1914. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31352-L31362` → after: `L32526-L32527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32526-L32527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32526-L32527) · [Before (L31352-L31362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31352-L31362)

```diff
-                     function Om(mm) {
-                       var xm, Qm, am, Xm, Om;
-                       return {
-                         textureOverrides: null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {},
-                         modelOverrides: null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {},
-                         skyBoxes: null !== (am = mm.skyBoxes) && void 0 !== am ? am : {},
-                         customCss: null !== (Xm = mm.customCss) && void 0 !== Xm ? Xm : {
-                           fontFaces: [],
-                           classStyles: {}
-                         },
-                         animations: null !== (Om = mm.animations) && void 0 !== Om ? Om : {}
+                       function XU(UU) {
+                         return UU.slice(EU.length)
```

#### 1915. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31366-L31389` → after: `L32530-L32531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32530-L32531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32530-L32531) · [Before (L31366-L31389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31366-L31389)

```diff
-                     function nm(mm, xm) {
-                       if (mm === xm) return !0;
-                       if ("object" !== typeof mm || "object" !== typeof xm || null === mm || null === xm || Array.isArray(mm) !== Array.isArray(xm)) return !1;
-                       const Qm = mm,
-                         am = xm,
-                         Xm = Object.keys(Qm);
-                       return Xm.length === Object.keys(am).length && Xm.every((mm => Object.prototype.hasOwnProperty.call(am, mm) && nm(Qm[mm], am[mm])))
-                     }
-                     Qm.d(xm, {
-                       e: () => Xm,
-                       g: () => am
-                     })
-                   }, 8774: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       b: () => nm,
-                       e: () => gm
- ... (8 more removed lines; see GitHub link above)
+                       function dU(UU) {
+                         return UU.startsWith(cU("game-server-"))
```

#### 1916. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31393-L31399` → after: `L32534-L32550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32534-L32550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32534-L32550) · [Before (L31393-L31399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31393-L31399)

```diff
-                     function gm(mm) {
-                       return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
-                     }
-                   }, 10335: (mm, xm, Qm) => {
-                     function am(mm) {
-                       return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
-                     }
+                       function HU(UU) {
+                         return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
+                       }
+                       const sU = "ipv6_unsupported"
+                     }, 10472: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => EU,
+                         c: () => XU,
+                         e: () => cU,
+                         f: () => dU,
+                         h: () => sU,
+                         j: () => HU
+                       });
+                       const EU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                         cU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                         XU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (1 more added lines; see GitHub link above)
```

#### 1917. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31401-L31437` → after: `L32552-L32553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32552-L32553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32552-L32553) · [Before (L31401-L31437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31401-L31437)

```diff
-                     function Xm(mm) {
-                       const {
-                         earningsPerPlayer_total: xm,
-                         earningsPerPlayer_superGems: Qm,
-                         earningsPerPlayer_memberCores: am
-                       } = mm;
-                       return void 0 === xm || void 0 === Qm || void 0 === am ? null : {
-                         total: xm,
-                         superGems: Qm,
-                         memberCores: am
-                       }
-                     }
-                     Qm.d(xm, {
-                       e: () => am,
-                       h: () => Xm
-                     })
- ... (21 more removed lines; see GitHub link above)
+                       function HU(UU) {
+                         return void 0 === UU ? -1 : cU.indexOf(UU)
```

#### 1918. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31446-L31448` → after: `L32556-L32573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32556-L32573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32556-L32573) · [Before (L31446-L31448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31446-L31448)

```diff
-                     function gm(mm, xm) {
-                       return 2 === mm.length ? xm.replace(/^ (.*) $/, "$1") : xm
-                     }
+                       function sU(UU, pU) {
+                         return HU(pU) > HU(UU) ? pU : UU
+                       }
+                     }, 10481: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => EU,
+                         f: () => XU,
+                         j: () => HU,
+                         k: () => hU
+                       });
+                       const EU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
+                           length: 10
+                         }, ((UU, pU) => `Digit${pU}`)), ...Array.from({
+                           length: 12
+                         }, ((UU, pU) => `F${pU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Ar … [truncated]
+                           length: 10
+ ... (2 more added lines; see GitHub link above)
```

#### 1919. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31450-L31452` → after: `L32575-L32579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32575-L32579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32575-L32579) · [Before (L31450-L31452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31450-L31452)

```diff
-                     function Ym(mm) {
-                       return "" === mm.trim()
-                     }
+                       function XU(UU) {
+                         var pU;
+                         return null !== (pU = cU.get(UU)) && void 0 !== pU ? pU : 0
+                       }
+                       const dU = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 1920. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31454-L31460` → after: `L32581-L32584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32581-L32584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32581-L32584) · [Before (L31454-L31460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31454-L31460)

```diff
-                     function cm(mm) {
-                       const xm = [];
-                       for (const Qm of mm.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) xm.length > 0 && xm[xm.length - 1].endsWith("\\") ? xm[xm.length - 1] += `|${Qm}` : xm.push(Qm);
-                       return xm.map((mm => mm.trim().replaceAll("\\|", "|")))
-                     }
-                     const Km = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/,
-                       ym = /^[ \t]*!\[([^\]]+)\]\((\/[^)\s]+|https:\/\/[^)\s]+)\)[ \t]*$/;
+                       function HU(UU) {
+                         return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : dU.has(UU) ? "symbol" : null
+                       }
+                       const sU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 1921. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31462-L31483` → after: `L32586-L32587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32586-L32587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32586-L32587) · [Before (L31462-L31483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31462-L31483)

```diff
-                     function em(mm) {
-                       const xm = [],
-                         Qm = [{
-                           indent: -1,
-                           items: xm
-                         }];
-                       let am = null;
-                       for (const Xm of mm) {
-                         const mm = Xm.match(Km);
-                         if (!mm) {
-                           am && (am.text += ` ${Xm.trim()}`);
-                           continue
-                         }
-                         const xm = mm[1].replace(/\t/g, "  ").length;
-                         for (; xm <= Qm[Qm.length - 1].indent;) Qm.pop();
-                         am = {
- ... (6 more removed lines; see GitHub link above)
+                       function hU(UU) {
+                         return 1 << sU.indexOf(UU)
```

#### 1922. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31485-L31486` → after: `L32589-L32624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32589-L32624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32589-L32624) · [Before (L31485-L31486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31485-L31486)

```diff
-                       return xm
-                     }
+                     }, 8939: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => cU,
+                         e: () => EU,
+                         g: () => XU
+                       });
+                       const EU = "/index/studio/replay-segment-urls",
+                         cU = 20,
+                         XU = 50
+                     }, 10474: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => FU,
+                         d: () => PU
+                       });
+                       var EU = aU(10481);
+                       const cU = 827609666,
+ ... (20 more added lines; see GitHub link above)
```

#### 1923. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31488-L31496` → after: `L32626-L32631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32626-L32631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32626-L32631) · [Before (L31488-L31496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31488-L31496)

```diff
-                     function Fm(mm) {
-                       const xm = mm.replace(/\r\n/g, "\n").split("\n"),
-                         Qm = [];
-                       let am = 0;
-                       for (; am < xm.length;) {
-                         const mm = xm[am];
-                         if (Ym(mm)) {
-                           am++;
-                           continue
+                       function RU(UU) {
+                         return Math.max(0, Math.min(fU, Math.round(UU)))
+                       }
+                       class FU {
+                         constructor(UU) {
+                           this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(UU)
```

#### 1924. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31498-L31507` → after: `L32633-L32634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32633-L32634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32633-L32634) · [Before (L31498-L31507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31498-L31507)

```diff
-                         const Xm = mm.match(/^\s*```\s*(\w*)\s*$/);
-                         if (Xm) {
-                           const mm = [];
-                           for (am++; am < xm.length && !/^\s*```\s*$/.test(xm[am]);) mm.push(xm[am]), am++;
-                           am++, Qm.push({
-                             kind: "code",
-                             lang: Xm[1] || "text",
-                             code: mm.join("\n").replace(/\s+$/, "")
-                           });
-                           continue
+                         get chunkStartMs() {
+                           return this.baseEpochMs
```

#### 1925. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31509-L31518` → after: `L32636-L32637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32636-L32637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32636-L32637) · [Before (L31509-L31518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31509-L31518)

```diff
-                         const nm = mm.match(/^(#{1,6})\s+(.+?)\s*#*$/);
-                         if (nm) {
-                           const mm = nm[2].trim();
-                           Qm.push({
-                             kind: "heading",
-                             level: nm[1].length,
-                             text: mm,
-                             anchor: Om(mm)
-                           }), am++;
-                           continue
+                         get recordBytes() {
+                           return this.length - HU
```

#### 1926. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31520-L31524` → after: `L32639-L32643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32639-L32643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32639-L32643) · [Before (L31520-L31524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31520-L31524)

```diff
-                         if (/^\s*(-{3,}|\*{3,})\s*$/.test(mm)) {
-                           Qm.push({
-                             kind: "rule"
-                           }), am++;
-                           continue
+                         writeFrame(UU, pU) {
+                           this.reserve(nU);
+                           const aU = this.view,
+                             EU = this.length;
+                           aU.setUint8(EU, sU), aU.setUint32(EU + 1, this.timeUnits(UU), !0), aU.setUint16(EU + 5, RU(100 * pU), !0), this.length += nU
```

#### 1927. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31526-L31535` → after: `L32645-L32649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32645-L32649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32645-L32649) · [Before (L31526-L31535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31526-L31535)

```diff
-                         if (mm.trim().startsWith("|") && am + 1 < xm.length && /^\s*\|[\s:|-]+\|\s*$/.test(xm[am + 1])) {
-                           const Xm = cm(mm),
-                             Om = [];
-                           for (am += 2; am < xm.length && xm[am].trim().startsWith("|");) Om.push(cm(xm[am])), am++;
-                           Qm.push({
-                             kind: "table",
-                             header: Xm,
-                             rows: Om
-                           });
-                           continue
+                         writeState(UU, pU) {
+                           this.reserve(MU);
+                           const aU = this.view,
+                             EU = this.length;
+                           aU.setUint8(EU, hU), aU.setUint32(EU + 1, this.timeUnits(UU), !0), aU.setUint16(EU + 5, RU(pU.backingWidth), !0), aU.setUint16(EU + 7, RU(pU.backingHeight), !0), aU.setUint16(EU + 9, RU(pU.cssWidth), !0), aU.setUint16(EU + 11, RU(pU.cssHeight), !0), aU.s … [truncated]
```

#### 1928. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31537-L31544` → after: `L32651-L32654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32651-L32654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32651-L32654) · [Before (L31537-L31544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31537-L31544)

```diff
-                         if (mm.startsWith(">")) {
-                           const mm = [];
-                           for (; am < xm.length && xm[am].startsWith(">");) mm.push(xm[am].replace(/^>\s?/, "")), am++;
-                           Qm.push({
-                             kind: "quote",
-                             blocks: Fm(mm.join("\n"))
-                           });
-                           continue
+                         writeEvent(UU, pU) {
+                           this.reserve(KU);
+                           const aU = this.length;
+                           this.view.setUint8(aU, DU), this.view.setUint32(aU + 1, this.timeUnits(UU), !0), this.view.setUint8(aU + 5, lU.indexOf(pU)), this.length += KU
```

#### 1929. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31546-L31553` → after: `L32656-L32659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32656-L32659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32656-L32659) · [Before (L31546-L31553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31546-L31553)

```diff
-                         const gm = mm.match(ym);
-                         if (gm) {
-                           Qm.push({
-                             kind: "image",
-                             alt: gm[1],
-                             src: gm[2]
-                           }), am++;
-                           continue
+                         writeActions(UU, pU) {
+                           this.reserve(VU);
+                           const aU = this.length;
+                           this.view.setUint8(aU, vU), this.view.setUint32(aU + 1, this.timeUnits(UU), !0), this.view.setUint16(aU + 5, pU, !0), this.length += VU
```

#### 1930. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31555-L31564` → after: `L32661-L32664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32661-L32664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32661-L32664) · [Before (L31555-L31564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31555-L31564)

```diff
-                         if (Km.test(mm)) {
-                           const Xm = [],
-                             Om = /^\s*\d+\./.test(mm);
-                           for (; am < xm.length && !Ym(xm[am]) && (Km.test(xm[am]) || /^\s+\S/.test(xm[am]));) Xm.push(xm[am]), am++;
-                           Qm.push({
-                             kind: "list",
-                             ordered: Om,
-                             items: em(Xm)
-                           });
-                           continue
+                         writeKey(UU, pU, aU, EU, cU) {
+                           this.reserve(bU);
+                           const XU = this.length;
+                           this.view.setUint8(XU, AU), this.view.setUint32(XU + 1, this.timeUnits(UU), !0), this.view.setUint8(XU + 5, pU), this.view.setUint8(XU + 6, (aU ? CU : 0) | (EU ? rU : 0) | (cU ? TU : 0)), this.length += bU
```

#### 1931. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31566-L31587` → after: `L32666-L32668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32666-L32668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32666-L32668) · [Before (L31566-L31587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31566-L31587)

```diff
-                         const bm = [];
-                         for (; am < xm.length && !Ym(xm[am]) && !/^\s*```/.test(xm[am]) && !/^#{1,6}\s/.test(xm[am]) && !xm[am].startsWith(">") && !Km.test(xm[am]) && !ym.test(xm[am]) && (!xm[am].trim().startsWith("|") || 0 !== bm.length);) bm.push(xm[am].trim()), am++;
-                         0 === bm.length && (bm.push(xm[am].trim()), am++), Qm.push({
-                           kind: "paragraph",
-                           text: bm.join(" ")
-                         })
-                       }
-                       return Qm
-                     }
- 
-                     function bm(mm) {
-                       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-                       const Qm = Fm(mm);
-                       let am = "";
-                       const Xm = [],
-                         Om = [],
- ... (6 more removed lines; see GitHub link above)
+                         takeChunk(UU) {
+                           const pU = this.buffer.slice(0, this.length);
+                           return this.startChunk(UU), pU
```

#### 1932. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31589-L31591` → after: `L32670-L32671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32670-L32671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32670-L32671) · [Before (L31589-L31591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31589-L31591)

```diff
-                         if ("heading" === cm.kind && 1 === cm.level && !am) {
-                           am = cm.text;
-                           continue
+                         startChunk(UU) {
+                           this.baseEpochMs = UU, this.view.setUint32(0, cU, !0), this.view.setUint8(4, XU), this.view.setFloat64(5, UU, !0), this.length = HU
```

#### 1933. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31593-L31598` → after: `L32673-L32674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32673-L32674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32673-L32674) · [Before (L31593-L31598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31593-L31598)

```diff
-                         if ("heading" === cm.kind && cm.level <= xm) {
-                           Om.push({
-                             heading: cm,
-                             blocks: []
-                           });
-                           continue
+                         timeUnits(UU) {
+                           return Math.max(0, Math.round((UU - this.baseEpochMs) * WU))
```

#### 1934. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31600-L31607` → after: `L32676-L32679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32676-L32679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32676-L32679) · [Before (L31600-L31607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31600-L31607)

```diff
-                         const mm = Om.at(-1);
-                         mm ? mm.blocks.push(cm) : Xm.push(cm)
-                       }
-                       const Ym = mm => {
-                         for (;
-                           "rule" === (null === (xm = mm.at(-1)) || void 0 === xm ? void 0 : xm.kind);) {
-                           var xm;
-                           mm.pop()
+                         reserve(UU) {
+                           if (this.length + UU <= this.buffer.byteLength) return;
+                           const pU = new ArrayBuffer(2 * this.buffer.byteLength);
+                           new Uint8Array(pU).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = pU, this.view = new DataView(pU)
```

#### 1935. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31825-L31865` → after: `L32683-L32701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32683-L32701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32683-L32701) · [Before (L31825-L31865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31825-L31865)

```diff
-                     function rm(mm) {
-                       const xm = new DataView(mm),
-                         Qm = mm.byteLength < gm ? 0 : xm.getUint8(4);
-                       if (Qm < nm || Qm > Om || xm.getUint32(0, !0) !== Xm) throw new Error(`Not a version ${nm}-${Om} replay telemetry chunk`);
-                       const Sm = xm.getFloat64(5, !0),
-                         Tm = {
-                           baseEpochMs: Sm,
-                           inputRecorded: Qm >= 2,
-                           frames: [],
-                           states: [],
-                           events: [],
-                           actions: [],
-                           keys: []
-                         },
-                         rm = mm => Sm + xm.getUint32(mm, !0) / Zm;
-                       let dm = gm;
- ... (25 more removed lines; see GitHub link above)
+                       function PU(UU) {
+                         const pU = new DataView(UU),
+                           aU = UU.byteLength < HU ? 0 : pU.getUint8(4);
+                         if (aU < dU || aU > XU || pU.getUint32(0, !0) !== cU) throw new Error(`Not a version ${dU}-${XU} replay telemetry chunk`);
+                         const RU = pU.getFloat64(5, !0),
+                           FU = {
+                             baseEpochMs: RU,
+                             inputRecorded: aU >= 2,
+                             frames: [],
+                             states: [],
+                             events: [],
+                             actions: [],
+                             keys: []
+                           },
+                           PU = UU => RU + pU.getUint32(UU, !0) / WU;
+                         let IU = HU;
+ ... (3 more added lines; see GitHub link above)
```

#### 1936. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31867-L31875` → after: `L32703-L32721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32703-L32721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32703-L32721) · [Before (L31867-L31875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31867-L31875)

```diff
-                             event: null !== (Gm = om[xm.getUint8(dm + 5)]) && void 0 !== Gm ? Gm : "none"
-                           }), dm += Vm
-                         } else if (mm === ym && Tm.inputRecorded) Tm.actions.push({
-                           atMs: rm(dm + 1),
-                           bits: xm.getUint16(dm + 5, !0)
-                         }), dm += Dm;
-                         else {
-                           if (mm !== em || !Tm.inputRecorded) throw new Error(`Unknown replay telemetry record type ${mm} at byte ${dm}`);
-                           {
+                             cpuFrameMs: pU.getUint16(IU + 5, !0) / 100
+                           }), IU += nU;
+                           else if (UU === hU) {
+                             var ZU;
+                             const UU = pU.getUint16(IU + 16, !0),
+                               aU = pU.getUint8(IU + 18);
+                             FU.states.push({
+                               atMs: PU(IU + 1),
+                               backingWidth: pU.getUint16(IU + 5, !0),
+                               backingHeight: pU.getUint16(IU + 7, !0),
+                               cssWidth: pU.getUint16(IU + 9, !0),
+                               cssHeight: pU.getUint16(IU + 11, !0),
+                               devicePixelRatio: pU.getUint16(IU + 13, !0) / 100,
+                               renderer: null !== (ZU = qU[pU.getUint8(IU + 15)]) && void 0 !== ZU ? ZU : "unknown",
+                               pingMs: UU === fU ? null : UU,
+                               hidden: 1 === (1 & aU),
+ ... (3 more added lines; see GitHub link above)
```

#### 1937. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31877-L31878` → after: `L32723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32723) · [Before (L31877-L31878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31877-L31878)

```diff
-                             const mm = xm.getUint8(dm + 6);
-                             Tm.keys.push({
+                             FU.events.push({
```

#### 1938. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31880-L31883` → after: `L32725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32725) · [Before (L31880-L31883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31880-L31883)

```diff
-                               code: null !== (fm = am.d[xm.getUint8(dm + 5)]) && void 0 !== fm ? fm : am.d[0],
-                               down: 0 !== (mm & Pm),
-                               bound: 0 !== (mm & tm),
-                               inPlay: 0 !== (mm & Jm)
+                               event: null !== (xU = lU[pU.getUint8(IU + 5)]) && void 0 !== xU ? xU : "none"
```

#### 1939. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31888-L31909` → after: `L32748-L32768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32748-L32768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32748-L32768) · [Before (L31888-L31909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31888-L31909)

```diff
-                       return Tm
-                     }
-                   }, 10169: (mm, xm, Qm) => {
-                     function am(mm) {
-                       const xm = {};
-                       for (const [Xm, Om] of Object.entries(mm.frequencies)) {
-                         const mm = Number(Xm);
-                         for (const Xm of Object.values(Om))
-                           for (const [Om, nm] of Object.entries(Xm)) {
-                             var Qm, am;
-                             const Xm = Number(Om),
-                               gm = null !== (Qm = xm[mm]) && void 0 !== Qm ? Qm : xm[mm] = {},
-                               Ym = (null !== (am = gm[Xm]) && void 0 !== am ? am : 0) + nm;
-                             gm[Xm] = Ym
-                           }
-                       }
- ... (6 more removed lines; see GitHub link above)
+                     }, 10348: (UU, pU, aU) => {
+                       function EU(UU) {
+                         const pU = {};
+                         for (const [cU, XU] of Object.entries(UU.frequencies)) {
+                           const UU = Number(cU);
+                           for (const cU of Object.values(XU))
+                             for (const [XU, dU] of Object.entries(cU)) {
+                               var aU, EU;
+                               const cU = Number(XU),
+                                 HU = null !== (aU = pU[UU]) && void 0 !== aU ? aU : pU[UU] = {},
+                                 sU = (null !== (EU = HU[cU]) && void 0 !== EU ? EU : 0) + dU;
+                               HU[cU] = sU
+                             }
+                         }
+                         return {
+                           minX: UU.min[0],
+ ... (5 more added lines; see GitHub link above)
```

#### 1940. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31911-L31948` → after: `L32770-L32804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32770-L32804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32770-L32804) · [Before (L31911-L31948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31911-L31948)

```diff
-                     }
-                     Qm.d(xm, {
-                       B: () => om,
-                       E: () => Dm,
-                       G: () => Vm,
-                       J: () => tm,
-                       L: () => am,
-                       b: () => Pm,
-                       c: () => nm,
-                       f: () => Am,
-                       g: () => dm,
-                       j: () => Tm,
-                       l: () => um,
-                       m: () => gm,
-                       p: () => sm,
-                       t: () => km,
- ... (22 more removed lines; see GitHub link above)
+                       aU.d(pU, {
+                         A: () => nU,
+                         E: () => lU,
+                         F: () => VU,
+                         G: () => KU,
+                         I: () => rU,
+                         J: () => EU,
+                         d: () => CU,
+                         h: () => dU,
+                         i: () => fU,
+                         j: () => IU,
+                         k: () => FU,
+                         m: () => bU,
+                         o: () => HU,
+                         r: () => ZU,
+                         t: () => qU,
+ ... (19 more added lines; see GitHub link above)
```

#### 1941. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31950-L31954` → after: `L32806-L32813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32806-L32813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32806-L32813) · [Before (L31950-L31954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31950-L31954)

```diff
-                           var ym;
-                           const Om = mm[Xm * Qm + am];
-                           nm[am] = Math.min(nm[am], Om), gm[am] = Math.max(gm[am], Om), Ym[am].set(Om, (null !== (ym = Ym[am].get(Om)) && void 0 !== ym ? ym : 0) + xm[Xm]);
-                           const Km = cm[am].get(Om);
-                           void 0 === Km ? cm[am].set(Om, [Xm]) : Km.push(Xm)
+                           DU += pU[cU];
+                           for (let EU = 0; EU < aU; EU++) {
+                             var vU;
+                             const XU = UU[cU * aU + EU];
+                             dU[EU] = Math.min(dU[EU], XU), HU[EU] = Math.max(HU[EU], XU), sU[EU].set(XU, (null !== (vU = sU[EU].get(XU)) && void 0 !== vU ? vU : 0) + pU[cU]);
+                             const DU = hU[EU].get(XU);
+                             void 0 === DU ? hU[EU].set(XU, [cU]) : DU.push(cU)
+                           }
```

#### 1942. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31956-L31984` → after: `L32815-L32843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32815-L32843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32815-L32843) · [Before (L31956-L31984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31956-L31984)

```diff
-                       }
-                       const em = new Uint8Array(Om);
-                       let Fm = Km;
-                       for (;;) {
-                         let Xm = null;
-                         for (let mm = 0; mm < Qm; mm++)
-                           if (nm[mm] !== gm[mm])
-                             for (const xm of [!0, !1]) {
-                               var bm;
-                               const Qm = null !== (bm = Ym[mm].get(xm ? nm[mm] : gm[mm])) && void 0 !== bm ? bm : 0,
-                                 am = null !== Xm && gm[mm] - nm[mm] > gm[Xm.axis] - nm[Xm.axis];
-                               (null === Xm || Qm < Xm.count || Qm === Xm.count && am) && (Xm = {
-                                 axis: mm,
-                                 isLow: xm,
-                                 count: Qm
-                               })
- ... (13 more removed lines; see GitHub link above)
+                         const AU = new Uint8Array(XU);
+                         let nU = DU;
+                         for (;;) {
+                           let cU = null;
+                           for (let UU = 0; UU < aU; UU++)
+                             if (dU[UU] !== HU[UU])
+                               for (const pU of [!0, !1]) {
+                                 var MU;
+                                 const aU = null !== (MU = sU[UU].get(pU ? dU[UU] : HU[UU])) && void 0 !== MU ? MU : 0,
+                                   EU = null !== cU && HU[UU] - dU[UU] > HU[cU.axis] - dU[cU.axis];
+                                 (null === cU || aU < cU.count || aU === cU.count && EU) && (cU = {
+                                   axis: UU,
+                                   isLow: pU,
+                                   count: aU
+                                 })
+                               }
+ ... (13 more added lines; see GitHub link above)
```

#### 1943. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31990-L31992` → after: `L32872-L32886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32872-L32886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32872-L32886) · [Before (L31990-L31992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31990-L31992)

```diff
-                       return {
-                         min: nm,
-                         max: gm
+ 
+                       function HU(UU) {
+                         const pU = [],
+                           aU = [];
+                         for (const [cU, XU] of Object.entries(UU.frequencies))
+                           for (const [UU, EU] of Object.entries(XU))
+                             for (const [XU, dU] of Object.entries(EU)) dU > 0 && (pU.push(Number(cU), Number(UU), Number(XU)), aU.push(dU));
+                         const EU = XU(pU, aU, 3);
+                         return null === EU ? {
+                           min: UU.min,
+                           max: UU.max
+                         } : {
+                           min: EU.min,
+                           max: EU.max
+                         }
```

#### 1944. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31996-L32011` → after: `L32889-L32892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32889-L32892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32889-L32892) · [Before (L31996-L32011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L31996-L32011)

```diff
-                     function nm(mm) {
-                       const xm = [],
-                         Qm = [];
-                       for (const [Xm, Om] of Object.entries(mm.values))
-                         for (const [mm, am] of Object.entries(Om)) am > 0 && (xm.push(Number(Xm), Number(mm)), Qm.push(am));
-                       const am = Om(xm, Qm, 2);
-                       return null === am ? {
-                         minX: mm.minX,
-                         maxX: mm.maxX,
-                         minZ: mm.minZ,
-                         maxZ: mm.maxZ
-                       } : {
-                         minX: am.min[0],
-                         maxX: am.max[0],
-                         minZ: am.min[1],
-                         maxZ: am.max[1]
+                       function sU(UU) {
+                         const pU = Math.pow(10, Math.floor(Math.log10(Math.max(1, UU)))),
+                           aU = [1, 2, 5, 10].find((aU => aU * pU >= UU));
+                         return Math.max(1, aU * pU)
```

#### 1945. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32013` → after: `L32894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32894) · [Before (L32013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32013)

```diff
-                     }
+                       const hU = .05;
```

#### 1946. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32015-L32027` → after: `L32896-L32899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32896-L32899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32896-L32899) · [Before (L32015-L32027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32015-L32027)

```diff
-                     function gm(mm) {
-                       const xm = [],
-                         Qm = [];
-                       for (const [Xm, Om] of Object.entries(mm.frequencies))
-                         for (const [mm, am] of Object.entries(Om))
-                           for (const [Om, nm] of Object.entries(am)) nm > 0 && (xm.push(Number(Xm), Number(mm), Number(Om)), Qm.push(nm));
-                       const am = Om(xm, Qm, 3);
-                       return null === am ? {
-                         min: mm.min,
-                         max: mm.max
-                       } : {
-                         min: am.min,
-                         max: am.max
+                       function DU(UU, pU) {
+                         const aU = UU.length - pU,
+                           EU = pU + Math.floor(aU / 2);
+                         return aU % 2 === 1 ? UU[EU] : (UU[EU - 1] + UU[EU]) / 2
```

#### 1947. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32031-L32036` → after: `L32902-L32910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32902-L32910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32902-L32910) · [Before (L32031-L32036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32031-L32036)

```diff
-                     function Ym(mm) {
-                       const xm = Math.pow(10, Math.floor(Math.log10(Math.max(1, mm)))),
-                         Qm = [1, 2, 5, 10].find((Qm => Qm * xm >= mm));
-                       return Math.max(1, Qm * xm)
-                     }
-                     const cm = .05;
+                       function vU(UU, pU) {
+                         let aU = 0,
+                           EU = UU.length;
+                         for (; aU < EU;) {
+                           const cU = aU + EU >> 1;
+                           UU[cU] < pU ? aU = cU + 1 : EU = cU
+                         }
+                         return aU
+                       }
```

#### 1948. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32038-L32042` → after: `L32912-L32932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32912-L32932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32912-L32932) · [Before (L32038-L32042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32038-L32042)

```diff
-                     function Km(mm, xm) {
-                       const Qm = mm.length - xm,
-                         am = xm + Math.floor(Qm / 2);
-                       return Qm % 2 === 1 ? mm[am] : (mm[am - 1] + mm[am]) / 2
-                     }
+                       function AU(UU) {
+                         const pU = Float64Array.from(UU).filter((UU => UU > 0));
+                         if (0 === pU.length) return {
+                           max: 0,
+                           median: 0,
+                           hiddenBelow: 0
+                         };
+                         pU.sort();
+                         let aU = 0,
+                           EU = DU(pU, aU);
+                         for (;;) {
+                           const UU = vU(pU, EU * hU);
+                           if (UU === aU) break;
+                           aU = UU, EU = DU(pU, aU)
+                         }
+                         return {
+ ... (5 more added lines; see GitHub link above)
```

#### 1949. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32044-L32049` → after: `L32934-L32935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32934-L32935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32934-L32935) · [Before (L32044-L32049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32044-L32049)

```diff
-                     function ym(mm, xm) {
-                       let Qm = 0,
-                         am = mm.length;
-                       for (; Qm < am;) {
-                         const Xm = Qm + am >> 1;
-                         mm[Xm] < xm ? Qm = Xm + 1 : am = Xm
+                       function nU(UU, pU) {
+                         return pU.max <= 0 || UU <= 0 ? 0 : Math.sqrt(Math.min(1, UU / pU.max))
```

#### 1950. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32051-L32052` → after: `L32937-L32945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32937-L32945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32937-L32945) · [Before (L32051-L32052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32051-L32052)

```diff
-                       return Qm
-                     }
+                       const MU = [
+                           [60, 15, 100],
+                           [130, 30, 160],
+                           [215, 45, 100],
+                           [250, 130, 25],
+                           [255, 215, 0]
+                         ],
+                         KU = [200, 228, 248],
+                         VU = `rgb(${KU.join(", ")})`;
```

#### 1951. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32054-L32072` → after: `L32947-L32953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32947-L32953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32947-L32953) · [Before (L32054-L32072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32054-L32072)

```diff
-                     function em(mm) {
-                       const xm = Float64Array.from(mm).filter((mm => mm > 0));
-                       if (0 === xm.length) return {
-                         max: 0,
-                         median: 0,
-                         hiddenBelow: 0
-                       };
-                       xm.sort();
-                       let Qm = 0,
-                         am = Km(xm, Qm);
-                       for (;;) {
-                         const mm = ym(xm, am * cm);
-                         if (mm === Qm) break;
-                         Qm = mm, am = Km(xm, Qm)
-                       }
-                       return {
- ... (3 more removed lines; see GitHub link above)
+                       function bU(UU) {
+                         const pU = Math.max(0, Math.min(1, UU)) * (MU.length - 1),
+                           aU = Math.min(MU.length - 2, Math.floor(pU)),
+                           EU = pU - aU,
+                           cU = MU[aU],
+                           XU = MU[aU + 1];
+                         return [0, 1, 2].map((UU => Math.round(cU[UU] + (XU[UU] - cU[UU]) * EU)))
```

#### 1952. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32074` → after: `L32955-L32957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32955-L32957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32955-L32957) · [Before (L32074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32074)

```diff
-                     }
+                       const CU = .2,
+                         rU = .5,
+                         TU = .03;
```

#### 1953. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32076-L32099` → after: `L32959-L32961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32959-L32961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32959-L32961) · [Before (L32076-L32099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32076-L32099)

```diff
-                     function Fm(mm, xm) {
-                       return xm.max <= 0 || mm <= 0 ? 0 : Math.sqrt(Math.min(1, mm / xm.max))
-                     }
-                     const bm = [
-                         [60, 15, 100],
-                         [130, 30, 160],
-                         [215, 45, 100],
-                         [250, 130, 25],
-                         [255, 215, 0]
-                       ],
-                       Vm = [200, 228, 248],
-                       Dm = `rgb(${Vm.join(", ")})`;
- 
-                     function um(mm) {
-                       const xm = Math.max(0, Math.min(1, mm)) * (bm.length - 1),
-                         Qm = Math.min(bm.length - 2, Math.floor(xm)),
- ... (8 more removed lines; see GitHub link above)
+                       function fU(UU) {
+                         return Object.values(UU.values).flatMap((UU => Object.values(UU)))
+                       }
```

#### 1954. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32101-L32103` → after: `L32963-L33022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR32963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L32963-L33022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L32963-L33022) · [Before (L32101-L32103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32101-L32103)

```diff
-                     function Am(mm) {
-                       return Object.values(mm.values).flatMap((mm => Object.values(mm)))
-                     }
+                       function WU(UU) {
+                         return Object.values(UU.frequencies).flatMap((UU => Object.values(UU).flatMap((UU => Object.values(UU)))))
+                       }
+ 
+                       function qU(UU, pU, aU) {
+                         if (UU <= 0 || UU < pU.hiddenBelow) return 0;
+                         if (aU <= 0) return 1;
+                         const EU = Math.min(1, nU(UU, pU) / aU),
+                           cU = EU * EU;
+                         return cU < TU ? 0 : cU
+                       }
+                       const lU = [62, 82, 106],
+                         RU = [.16, .55];
+ 
+                       function FU(UU, pU) {
+                         if (UU <= 0 || UU < pU.hiddenBelow) return 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 1955. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32105-L32107` → after: `L33024-L33026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33024-L33026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33024-L33026) · [Before (L32105-L32107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32105-L32107)

```diff
-                     function Zm(mm) {
-                       return Object.values(mm.frequencies).flatMap((mm => Object.values(mm).flatMap((mm => Object.values(mm)))))
-                     }
+                       function XU(UU, pU) {
+                         return null === UU || null === pU || 0 === pU ? null : UU / pU
+                       }
```

#### 1956. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32109-L32117` → after: `L33028-L33044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33028-L33044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33028-L33044) · [Before (L32109-L32117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32109-L32117)

```diff
-                     function km(mm, xm, Qm) {
-                       if (mm <= 0 || mm < xm.hiddenBelow) return 0;
-                       if (Qm <= 0) return 1;
-                       const am = Math.min(1, Fm(mm, xm) / Qm),
-                         Xm = am * am;
-                       return Xm < Jm ? 0 : Xm
-                     }
-                     const om = [62, 82, 106],
-                       Sm = [.16, .55];
+                       function dU(UU) {
+                         const pU = UU.plays.data.length,
+                           aU = Date.parse(`${UU.endDay}T00:00:00Z`);
+                         return UU.plays.data.map(((EU, dU) => {
+                           const HU = UU.totalDurationMs.data[dU],
+                             sU = UU.playtimeSamples.data[dU];
+                           return {
+                             dateMs: aU - (pU - 1 - dU) * cU,
+                             plays: EU,
+                             uniquePlayers: UU.uniquePlayers.data[dU],
+                             avgSessionMs: XU(HU, sU),
+                             totalDurationMs: HU,
+                             playtimeSamples: sU,
+                             sessionsPerPlayer: UU.sessionsPerPlayer.data[dU]
+                           }
+                         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 1957. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32119-L32136` → after: `L33046-L33048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33046-L33048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33046-L33048) · [Before (L32119-L32136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32119-L32136)

```diff
-                     function Tm(mm, xm) {
-                       if (mm <= 0 || mm < xm.hiddenBelow) return 0;
-                       const [Qm, am] = Sm;
-                       return Qm + (am - Qm) * Fm(mm, xm)
-                     }
-                     const rm = 5;
- 
-                     function dm() {
-                       const [mm, xm] = Sm;
-                       return `linear-gradient(to right, ${Array.from({length:rm},((Qm,am)=>{var Xm;return`
-                       rgb($ {
-                         (Xm = mm + (xm - mm) * am / (rm - 1), [0, 1, 2].map((mm => Math.round(Vm[mm] + (om[mm] - Vm[mm]) * Xm)))).join(", ")
-                       }) $ {
-                         am / rm * 100
-                       } % $ {
-                         (am + 1) / rm * 100
- ... (2 more removed lines; see GitHub link above)
+                       function HU(UU, pU) {
+                         return UU.slice(Math.max(0, UU.length - pU))
+                       }
```

#### 1958. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32138-L32168` → after: `L33050-L33055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33050-L33055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33050-L33055) · [Before (L32138-L32168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32138-L32168)

```diff
-                     function sm() {
-                       return `linear-gradient(to right, ${bm.map(((mm,xm)=>`rgb(${mm[0]}, ${mm[1]}, ${mm[2]}) ${xm/(bm.length-1)*100}%`)).join(", ")})`
-                     }
-                   }, 8809: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       A: () => fm,
-                       C: () => Dm,
-                       E: () => Vm,
-                       G: () => gm,
-                       H: () => Gm,
-                       K: () => Km,
-                       M: () => Ym,
-                       Q: () => Am,
-                       R: () => nm,
-                       c: () => cm,
-                       d: () => km,
- ... (15 more removed lines; see GitHub link above)
+                       function sU(UU, pU) {
+                         return UU.map((UU => ({
+                           dateMs: UU.dateMs,
+                           value: UU[pU]
+                         })))
+                       }
```

#### 1959. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32170-L32186` → after: `L33057-L33063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33057-L33063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33057-L33063) · [Before (L32170-L32186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32170-L32186)

```diff
-                     function nm(mm) {
-                       const xm = mm.plays.data.length,
-                         Qm = Date.parse(`${mm.endDay}T00:00:00Z`);
-                       return mm.plays.data.map(((am, nm) => {
-                         const gm = mm.totalDurationMs.data[nm],
-                           Ym = mm.playtimeSamples.data[nm];
-                         return {
-                           dateMs: Qm - (xm - 1 - nm) * Xm,
-                           plays: am,
-                           uniquePlayers: mm.uniquePlayers.data[nm],
-                           avgSessionMs: Om(gm, Ym),
-                           totalDurationMs: gm,
-                           playtimeSamples: Ym,
-                           sessionsPerPlayer: mm.sessionsPerPlayer.data[nm]
-                         }
-                       }))
- ... (1 more removed lines; see GitHub link above)
+                       function hU(UU, pU) {
+                         const aU = pU.bucketMinutes * EU,
+                           cU = pU.ccuEndBucketMs - (UU - 1) * aU;
+                         return Array.from({
+                           length: UU
+                         }, ((UU, pU) => cU + pU * aU))
+                       }
```

#### 1960. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32188-L32190` → after: `L33065-L33075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33065-L33075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33065-L33075) · [Before (L32188-L32190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32188-L32190)

```diff
-                     function gm(mm, xm) {
-                       return mm.slice(Math.max(0, mm.length - xm))
-                     }
+                       function DU(UU, pU) {
+                         const aU = hU(UU.data.length, pU);
+                         return UU.data.map(((UU, pU) => ({
+                           dateMs: aU[pU],
+                           value: UU
+                         })))
+                       }
+                       const vU = 7,
+                         AU = 12,
+                         nU = 48,
+                         MU = 8;
```

#### 1961. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32192-L32197` → after: `L33077-L33091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33077-L33091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33077-L33091) · [Before (L32192-L32197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32192-L32197)

```diff
-                     function Ym(mm, xm) {
-                       return mm.map((mm => ({
-                         dateMs: mm.dateMs,
-                         value: mm[xm]
-                       })))
-                     }
+                       function KU(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                         const EU = UU.reduce(((UU, pU) => {
+                           var aU, EU, cU, XU;
+                           const dU = Math.max(null !== (aU = pU.value) && void 0 !== aU ? aU : 0, null !== (EU = pU.comparisonValue) && void 0 !== EU ? EU : 0, null !== (cU = null === (XU = pU.comparisonBand) || void 0 === XU ? void 0 : XU[1]) && void 0 !== cU ? cU : 0);
+                           return Math.max(UU, dU)
+                         }), 0);
+                         let cU = 0;
+                         for (let XU = 0; XU <= MU; XU++) {
+                           const UU = 1.1 * EU * XU / MU,
+                             dU = aU ? UU : Math.round(UU);
+                           cU = Math.max(cU, pU(dU).length)
+                         }
+                         return bU(cU)
+                       }
```

#### 1962. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32199-L32205` → after: `L33093-L33095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33093-L33095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33093-L33095) · [Before (L32199-L32205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32199-L32205)

```diff
-                     function cm(mm, xm) {
-                       const Qm = xm.bucketMinutes * am,
-                         Xm = xm.ccuEndBucketMs - (mm - 1) * Qm;
-                       return Array.from({
-                         length: mm
-                       }, ((mm, xm) => Xm + xm * Qm))
-                     }
+                       function VU(UU, pU) {
+                         return bU(Math.max(0, ...UU.map((UU => pU(UU).length))))
+                       }
```

#### 1963. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32207-L32233` → after: `L33097-L33101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33097-L33101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33097-L33101) · [Before (L32207-L32233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32207-L32233)

```diff
-                     function Km(mm, xm) {
-                       const Qm = cm(mm.data.length, xm);
-                       return mm.data.map(((mm, xm) => ({
-                         dateMs: Qm[xm],
-                         value: mm
-                       })))
-                     }
-                     const ym = 7,
-                       em = 12,
-                       Fm = 48,
-                       bm = 8;
- 
-                     function Vm(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-                       const am = mm.reduce(((mm, xm) => {
-                         var Qm, am, Xm, Om;
- ... (11 more removed lines; see GitHub link above)
+                       function bU(UU) {
+                         return Math.max(nU, Math.ceil(UU * vU) + AU)
+                       }
+                       const CU = [1, 2, 5],
+                         rU = 6;
```

#### 1964. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32235-L32237` → after: `L33103-L33126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33103-L33126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33103-L33126) · [Before (L32235-L32237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32235-L32237)

```diff
-                     function Dm(mm, xm) {
-                       return um(Math.max(0, ...mm.map((mm => xm(mm).length))))
-                     }
+                       function TU(UU, pU) {
+                         if (!(UU > 0)) return;
+                         const aU = 10 ** Math.floor(Math.log10(UU / rU)),
+                           EU = pU ? aU : Math.max(1, aU);
+                         let cU;
+                         for (const HU of [EU, 10 * EU])
+                           for (const aU of CU) {
+                             const EU = aU * HU;
+                             if (!pU && !Number.isInteger(EU)) continue;
+                             const XU = Math.ceil(UU / EU - 1e-9);
+                             XU > rU || (void 0 === cU || XU * EU < cU.intervals * cU.step) && (cU = {
+                               step: EU,
+                               intervals: XU
+                             })
+                           }
+                         if (void 0 === cU) return;
+ ... (8 more added lines; see GitHub link above)
```

#### 1965. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32239-L32258` → after: `L33128-L33143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33128-L33143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33128-L33143) · [Before (L32239-L32258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32239-L32258)

```diff
-                     function um(mm) {
-                       return Math.max(Fm, Math.ceil(mm * ym) + em)
-                     }
-                     const Pm = [1, 2, 5],
-                       tm = 6;
- 
-                     function Jm(mm, xm) {
-                       if (!(mm > 0)) return;
-                       const Qm = 10 ** Math.floor(Math.log10(mm / tm)),
-                         am = xm ? Qm : Math.max(1, Qm);
-                       let Xm;
-                       for (const gm of [am, 10 * am])
-                         for (const Qm of Pm) {
-                           const am = Qm * gm;
-                           if (!xm && !Number.isInteger(am)) continue;
-                           const Om = Math.ceil(mm / am - 1e-9);
- ... (4 more removed lines; see GitHub link above)
+                       function fU(UU, pU) {
+                         const aU = UU.reduce(((UU, pU) => UU + pU), 0);
+                         if (0 === aU) return null;
+                         let EU = aU;
+                         const cU = UU.map(((UU, pU) => {
+                           const cU = {
+                             minute: pU,
+                             percent: EU / aU * 100,
+                             sessions: EU
+                           };
+                           return EU -= UU, cU
+                         }));
+                         return {
+                           totalSessions: aU,
+                           maxBucketMinute: pU,
+                           points: cU
```

#### 1966. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32287-L32289` → after: `L33146-L33147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33146-L33147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33146-L33147) · [Before (L32287-L32289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32287-L32289)

```diff
-                     }
-                     const Zm = 2,
-                       km = 10;
+                       const WU = 2,
+                         qU = 10;
```

#### 1967. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32291-L32294` → after: `L33149-L33152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33149-L33152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33149-L33152) · [Before (L32291-L32294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32291-L32294)

```diff
-                     function om(mm, xm) {
-                       var Qm, am;
-                       return null !== (Qm = null === (am = mm[xm]) || void 0 === am ? void 0 : am.percent) && void 0 !== Qm ? Qm : null
-                     }
+                       function lU(UU, pU) {
+                         var aU, EU;
+                         return null !== (aU = null === (EU = UU[pU]) || void 0 === EU ? void 0 : EU.percent) && void 0 !== aU ? aU : null
+                       }
```

#### 1968. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32296-L32301` → after: `L33154-L33160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33154-L33160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33154-L33160) · [Before (L32296-L32301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32296-L32301)

```diff
-                     function Sm(mm) {
-                       const xm = mm.points.findIndex((mm => mm.percent <= 50));
-                       return {
-                         percentStayedSessions: om(mm.points, Zm),
-                         percentLongSessions: om(mm.points, km),
-                         medianMinute: -1 === xm ? mm.maxBucketMinute : xm
+                       function RU(UU) {
+                         const pU = UU.points.findIndex((UU => UU.percent <= 50));
+                         return {
+                           percentStayedSessions: lU(UU.points, WU),
+                           percentLongSessions: lU(UU.points, qU),
+                           medianMinute: -1 === pU ? UU.maxBucketMinute : pU
+                         }
```

#### 1969. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32305-L32307` → after: `L33163-L33165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33163-L33165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33163-L33165) · [Before (L32305-L32307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32305-L32307)

```diff
-                     function Tm(mm) {
-                       return `${Math.round(mm)}%`
-                     }
+                       function FU(UU) {
+                         return `${Math.round(UU)}%`
+                       }
```

#### 1970. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32309-L32311` → after: `L33167-L33169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33167-L33169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33167-L33169) · [Before (L32309-L32311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32309-L32311)

```diff
-                     function rm(mm) {
-                       return `${mm.toFixed(1)}%`
-                     }
+                       function PU(UU) {
+                         return `${UU.toFixed(1)}%`
+                       }
```

#### 1971. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32313-L32315` → after: `L33171-L33173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33171-L33173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33171-L33173) · [Before (L32313-L32315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32313-L32315)

```diff
-                     function dm(mm, xm) {
-                       return mm >= xm ? `${mm}m+` : `${mm}m`
-                     }
+                       function IU(UU, pU) {
+                         return UU >= pU ? `${UU}m+` : `${UU}m`
+                       }
```

#### 1972. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32317-L32319` → after: `L33175-L33177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33175-L33177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33175-L33177) · [Before (L32317-L32319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32317-L32319)

```diff
-                     function sm(mm) {
-                       return Math.round(mm).toLocaleString("en-US")
-                     }
+                       function ZU(UU) {
+                         return Math.round(UU).toLocaleString("en-US")
+                       }
```

#### 1973. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32321-L32325` → after: `L33179-L33184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33179-L33184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33179-L33184) · [Before (L32321-L32325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32321-L32325)

```diff
-                     function Gm(mm) {
-                       return {
-                         avgDailyPlays: 0 === mm.activeDays ? null : mm.plays / mm.activeDays,
-                         avgSessionMs: Om(mm.totalDurationMs, mm.playtimeSamples),
-                         sessionsPerPlayer: 0 === mm.uniquePlayers ? null : mm.plays / mm.uniquePlayers
+                       function xU(UU) {
+                         return {
+                           avgDailyPlays: 0 === UU.activeDays ? null : UU.plays / UU.activeDays,
+                           avgSessionMs: XU(UU.totalDurationMs, UU.playtimeSamples),
+                           sessionsPerPlayer: 0 === UU.uniquePlayers ? null : UU.plays / UU.uniquePlayers
+                         }
```

#### 1974. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32329-L32337` → after: `L33187-L33196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33187-L33196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33187-L33196) · [Before (L32329-L32337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32329-L32337)

```diff
-                     function fm(mm, xm) {
-                       if (null === mm || null === xm || 0 === xm) return null;
-                       const Qm = Math.round((mm - xm) / xm * 100);
-                       return 0 === Qm ? {
-                         direction: "unchanged",
-                         percent: 0
-                       } : {
-                         direction: Qm > 0 ? "up" : "down",
-                         percent: Math.abs(Qm)
+                       function zU(UU, pU) {
+                         if (null === UU || null === pU || 0 === pU) return null;
+                         const aU = Math.round((UU - pU) / pU * 100);
+                         return 0 === aU ? {
+                           direction: "unchanged",
+                           percent: 0
+                         } : {
+                           direction: aU > 0 ? "up" : "down",
+                           percent: Math.abs(aU)
+                         }
```

#### 1975. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32341-L32358` → after: `L33199-L33216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33199-L33216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33199-L33216) · [Before (L32341-L32358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32341-L32358)

```diff
-                     function hm(mm) {
-                       const xm = Math.round(mm / 1e3);
-                       if (xm < 60) return `${xm}s`;
-                       const Qm = Math.floor(xm / 60);
-                       if (Qm < 60) return `${Qm}m ${xm%60}s`;
-                       return `${Math.floor(Qm/60)}h ${Qm%60}m`
-                     }
-                   }, 10268: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       c: () => Om
-                     });
-                     const am = Array.from({
-                       length: 256
-                     }, ((mm, xm) => {
-                       let Qm = xm;
-                       for (let am = 0; am < 8; am++) Qm = 1 & Qm ? 3988292384 ^ Qm >>> 1 : Qm >>> 1;
- ... (2 more removed lines; see GitHub link above)
+                       function BU(UU) {
+                         const pU = Math.round(UU / 1e3);
+                         if (pU < 60) return `${pU}s`;
+                         const aU = Math.floor(pU / 60);
+                         if (aU < 60) return `${aU}m ${pU%60}s`;
+                         return `${Math.floor(aU/60)}h ${aU%60}m`
+                       }
+                     }, 10447: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => XU
+                       });
+                       const EU = Array.from({
+                         length: 256
+                       }, ((UU, pU) => {
+                         let aU = pU;
+                         for (let EU = 0; EU < 8; EU++) aU = 1 & aU ? 3988292384 ^ aU >>> 1 : aU >>> 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 1976. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32360-L32364` → after: `L33218-L33222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33218-L33222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33218-L33222) · [Before (L32360-L32364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32360-L32364)

```diff
-                     function Xm(mm) {
-                       let xm = 4294967295;
-                       for (const Qm of mm) xm = am[255 & (xm ^ Qm)] ^ xm >>> 8;
-                       return (4294967295 ^ xm) >>> 0
-                     }
+                       function cU(UU) {
+                         let pU = 4294967295;
+                         for (const aU of UU) pU = EU[255 & (pU ^ aU)] ^ pU >>> 8;
+                         return (4294967295 ^ pU) >>> 0
+                       }
```

#### 1977. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32366-L32368` → after: `L33224-L33286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33224-L33286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33224-L33286) · [Before (L32366-L32368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32366-L32368)

```diff
-                     function Om(mm) {
-                       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-                       const Qm = new TextEncoder,
+                       function XU(UU) {
+                         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+                         const aU = new TextEncoder,
+                           EU = {
+                             time: (XU = pU).getHours() << 11 | XU.getMinutes() << 5 | Math.floor(XU.getSeconds() / 2),
+                             date: Math.max(1980, XU.getFullYear()) - 1980 << 9 | XU.getMonth() + 1 << 5 | XU.getDate()
+                           };
+                         var XU;
+                         const dU = [],
+                           HU = [];
+                         let sU = 0;
+                         for (const nU of UU) {
+                           const UU = aU.encode(nU.name),
+                             pU = aU.encode(nU.text),
+                             XU = cU(pU),
+                             hU = new DataView(new ArrayBuffer(30));
+ ... (47 more added lines; see GitHub link above)
```

#### 1978. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32370-L32371` → after: `L33288-L33294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33288-L33294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33288-L33294) · [Before (L32370-L32371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32370-L32371)

```diff
-                           time: (Om = xm).getHours() << 11 | Om.getMinutes() << 5 | Math.floor(Om.getSeconds() / 2),
-                           date: Math.max(1980, Om.getFullYear()) - 1980 << 9 | Om.getMonth() + 1 << 5 | Om.getDate()
+                           defaultGamemode: "survival",
+                           mapType: "default",
+                           plugins: {
+                             dayNight: !0,
+                             fallDamage: !1,
+                             survivalGuns: !1
+                           }
```

#### 1979. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32439-L32441` → after: `L33297-L33299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33297-L33299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33297-L33299) · [Before (L32439-L32441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32439-L32441)

```diff
-                     function bm(mm) {
-                       return Km.includes(mm)
-                     }
+                       function MU(UU) {
+                         return DU.includes(UU)
+                       }
```

#### 1980. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32443-L32470` → after: `L33301-L33324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33301-L33324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33301-L33324) · [Before (L32443-L32470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32443-L32470)

```diff
-                     function Vm(mm) {
-                       return ym.includes(mm)
-                     }
-                     const Dm = ["global", "perLobby", "none"]
-                   }, 10177: () => {}, 10329: () => {}, 10243: () => {}, 10127: mm => {
-                     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSu … [truncated]
-                   }, 10129: mm => {
-                     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAw … [truncated]
-                   }, 10137: mm => {
-                     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2Pj … [truncated]
-                   }, 8762: (mm, xm, Qm) => {
-                     Qm.d(xm, {
-                       e: () => gm,
-                       h: () => nm,
-                       j: () => am,
-                       l: () => Vm,
- ... (12 more removed lines; see GitHub link above)
+                       function KU(UU) {
+                         return vU.includes(UU)
+                       }
+                       const VU = ["global", "perLobby", "none"]
+                     }, 10354: () => {}, 10504: () => {}, 10415: () => {}, 10318: UU => {
+                       UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTk … [truncated]
+                     }, 10325: UU => {
+                       UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMj … [truncated]
+                     }, 10330: UU => {
+                       UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2 … [truncated]
+                     }, 8907: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         B: () => nU,
+                         d: () => HU,
+                         e: () => dU,
+                         i: () => EU,
+ ... (8 more added lines; see GitHub link above)
```

#### 1981. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32472-L32477` → after: `L33326-L33328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33326-L33328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33326-L33328) · [Before (L32472-L32477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32472-L32477)

```diff
-                     function Om(mm) {
-                       return [...mm.features]
-                     }
-                     const nm = 262144,
-                       gm = 256,
-                       Ym = 256;
+                       function cU(UU) {
+                         return UU === EU
+                       }
```

#### 1982. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32479-L32487` → after: `L33330-L33331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33330-L33331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33330-L33331) · [Before (L32479-L32487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32479-L32487)

```diff
-                     function cm(mm) {
-                       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
-                       const xm = [];
-                       for (const [Qm, am] of Object.entries(mm)) {
-                         if ("string" !== typeof am) return `${Qm} isn't text.`;
-                         xm.push({
-                           path: Qm,
-                           source: am
-                         })
+                       function XU(UU) {
+                         return [...UU.features]
```

#### 1983. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32489-L32501` → after: `L33333-L33342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33333-L33342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33333-L33342) · [Before (L32489-L32501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32489-L32501)

```diff
-                       return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
-                         function(mm) {
-                           if (0 === mm.length) return "The pack has no .wgsl files.";
-                           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
-                           const xm = new Set;
-                           for (const {
-                               path: Qm
-                             }
-                             of mm) {
-                             const mm = Fm(Qm);
-                             if (null !== mm) return mm;
-                             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
-                             xm.add(Qm)
+                       const dU = 262144,
+                         HU = 256,
+                         sU = 256;
+ 
+                       function hU(UU) {
+                         if (0 === UU.length) return "The pack has no .wgsl files.";
+                         if (UU.length > HU) return `The pack has more than ${HU} .wgsl files.`;
+                         const pU = new Set;
+                         for (const {
+                             path: aU
```

#### 1984. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32503-L32505` → after: `L33344-L33351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33344-L33351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33344-L33351) · [Before (L32503-L32505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32503-L32505)

```diff
-                           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
-                         }(xm) ?? xm
-                     }
+                           of UU) {
+                           const UU = MU(aU);
+                           if (null !== UU) return UU;
+                           if (pU.has(aU)) return `The pack has two files at ${aU}.`;
+                           pU.add(aU)
+                         }
+                         return nU(UU) > dU ? `The pack's .wgsl files are over ${dU/1024} KB in total.` : null
+                       }
```

#### 1985. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32507-L32511` → after: `L33353-L33364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33353-L33364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33353-L33364) · [Before (L32507-L32511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32507-L32511)

```diff
-                     function Km(mm) {
-                       const xm = {};
-                       for (const Qm of mm) xm[Qm.path] = Qm.source;
-                       return xm
-                     }
+                       function DU(UU) {
+                         if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return "The pack has no files.";
+                         const pU = [];
+                         for (const [aU, EU] of Object.entries(UU)) {
+                           if ("string" !== typeof EU) return `${aU} isn't text.`;
+                           pU.push({
+                             path: aU,
+                             source: EU
+                           })
+                         }
+                         return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
+                       }
```

#### 1986. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32513-L32515` → after: `L33366-L33370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33366-L33370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33366-L33370) · [Before (L32513-L32515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32513-L32515)

```diff
-                     function ym(mm, xm) {
-                       return mm < xm ? -1 : mm > xm ? 1 : 0
-                     }
+                       function vU(UU) {
+                         const pU = {};
+                         for (const aU of UU) pU[aU.path] = aU.source;
+                         return pU
+                       }
```

#### 1987. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32517-L32525` → after: `L33372-L33374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33372-L33374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33372-L33374) · [Before (L32517-L32525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32517-L32525)

```diff
-                     function em(mm) {
-                       const xm = new TextEncoder;
-                       let Qm = 0;
-                       for (const {
-                           source: am
-                         }
-                         of mm) Qm += xm.encode(am).byteLength;
-                       return Qm
-                     }
+                       function AU(UU, pU) {
+                         return UU < pU ? -1 : UU > pU ? 1 : 0
+                       }
```

#### 1988. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32527-L32533` → after: `L33376-L33384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33376-L33384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33376-L33384) · [Before (L32527-L32533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32527-L32533)

```diff
-                     function Fm(mm) {
-                       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-                       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
-                       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-                       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
-                     }
-                     const bm = /^(.*)\[rot\[([1-4])$/;
+                       function nU(UU) {
+                         const pU = new TextEncoder;
+                         let aU = 0;
+                         for (const {
+                             source: EU
+                           }
+                           of UU) aU += pU.encode(EU).byteLength;
+                         return aU
+                       }
```

#### 1989. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32535-L32549` → after: `L33386-L33390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33386-L33390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33386-L33390) · [Before (L32535-L32549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32535-L32549)

```diff
-                     function Vm(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-                       const am = new Map;
-                       xm.forEach(((mm, xm) => {
-                         let {
-                           numAnimStates: Qm,
-                           animStartIdx: Xm
-                         } = mm;
-                         for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
-                       }));
-                       const Xm = Object.entries(mm),
-                         Om = new Map;
-                       for (const [Vm, Dm] of Xm) {
-                         const mm = bm.exec(Vm);
-                         "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
+                       function MU(UU) {
+                         if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
+                         if (UU.length > sU) return `A file path is over ${sU} characters.`;
+                         if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
+                         return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
```

#### 1990. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32551` → after: `L33392-L33406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33392-L33406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33392-L33406) · [Before (L32551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32551)

```diff
-                       const nm = mm => {
+                       const KU = /^(.*)\[rot\[([1-4])$/;
+ 
+                       function VU(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+                         const EU = new Map;
+                         pU.forEach(((UU, pU) => {
+                           let {
+                             numAnimStates: aU,
+                             animStartIdx: cU
+                           } = UU;
+                           for (let XU = 1; XU < aU; XU++) EU.set(cU + XU - 1, pU)
+                         }));
+                         const cU = Object.entries(UU),
+                           XU = new Map;
+                         for (const [MU, VU] of cU) {
```

#### 1991. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32553-L32594` → after: `L33408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33408) · [Before (L32553-L32594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32553-L32594)

```diff
-                           return xm && Om.has(xm[1]) ? {
-                             root: xm[1],
-                             rotation: Number(xm[2]) - 1
-                           } : null
-                         },
-                         gm = new Set(Xm.map((mm => {
-                           let [xm] = mm;
-                           return nm(xm)?.root ?? xm
-                         }))),
-                         Ym = (mm, Qm) => {
-                           const am = mm.replace(/_?0$/, "");
-                           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
-                         },
-                         cm = new Map;
-                       for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
-                       const Km = Xm.reduce(((mm, xm) => {
- ... (26 more removed lines; see GitHub link above)
+                           "1" === UU?.[2] && XU.set(UU[1], VU + 1)
```

#### 1992. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32596-L32627` → after: `L33410-L33453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33410-L33453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33410-L33453) · [Before (L32596-L32627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32596-L32627)

```diff
-                         const Qm = cm.get(Vm),
-                           Xm = mm?.root ?? bm;
-                         if (Qm !== Xm && Fm.set(Xm, {
-                             name: Xm,
-                             texture: Qm,
-                             kind: "frame"
-                           }), mm) {
-                           const xm = Om.get(mm.root);
-                           ym[Vm] = {
-                             id: xm,
-                             rotation: mm.rotation
-                           }, em.set(Qm, xm), Fm.set(bm, {
-                             name: bm,
-                             texture: Qm,
-                             kind: "rotation"
-                           })
- ... (16 more removed lines; see GitHub link above)
+                         const dU = UU => {
+                             const pU = KU.exec(UU);
+                             return pU && XU.has(pU[1]) ? {
+                               root: pU[1],
+                               rotation: Number(pU[2]) - 1
+                             } : null
+                           },
+                           HU = new Set(cU.map((UU => {
+                             let [pU] = UU;
+                             return dU(pU)?.root ?? pU
+                           }))),
+                           sU = (UU, aU) => {
+                             const EU = UU.replace(/_?0$/, "");
+                             return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
+                           },
+                           hU = new Map;
+ ... (28 more added lines; see GitHub link above)
```

#### 1993. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32629-L32631` → after: `L33455-L33491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33455-L33491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33455-L33491) · [Before (L32629-L32631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32629-L32631)

```diff
-                         })),
-                         aliases: [...Fm.values()],
-                         layers: ym
+                           const aU = hU.get(KU),
+                             cU = UU?.root ?? MU;
+                           if (aU !== cU && nU.set(cU, {
+                               name: cU,
+                               texture: aU,
+                               kind: "frame"
+                             }), UU) {
+                             const pU = XU.get(UU.root);
+                             vU[KU] = {
+                               id: pU,
+                               rotation: UU.rotation
+                             }, AU.set(aU, pU), nU.set(MU, {
+                               name: MU,
+                               texture: aU,
+                               kind: "rotation"
+                             })
+ ... (21 more added lines; see GitHub link above)
```

#### 1994. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L32634-L32636` → after: `L33494-L33495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR33494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L33494-L33495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L33494-L33495) · [Before (L32634-L32636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L32634-L32636)

```diff
-                   }
-                 };Object.freeze(modules);
-                 for (const mm in modules) Object.freeze(modules[mm]);
+                   };Object.freeze(modules);
+                   for (const UU in modules) Object.freeze(modules[UU]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/121.js#L4)

```diff
-   8491: (mm, xm, Qm) => {
+   8649: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L3875` → after: `L3875-L3878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R3875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L3875-L3878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/121.js#L3875-L3878) · [Before (L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/121.js#L3875)

```diff
- 	/** Overrides \`canAutoStep\` for particular blocks, by block name. Unlisted blocks use \`canAutoStep\`. */
+ 	/**
+ 	 * Overrides \`canAutoStep\` for particular blocks, by block name. A name also covers the block's
+ 	 * variants (upside down, open, lit), unless a variant's full name has a value. Unlisted blocks use \`canAutoStep\`.
+ 	 */
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L3903` → after: `L3906-L3907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R3906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L3906-L3907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/121.js#L3906-L3907) · [Before (L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/121.js#L3903)

```diff
- 	 * value furthest from \`1\` wins.
+ 	 * value furthest from \`1\` wins. A name also covers the block's variants (upside down, open, lit),
+ 	 * unless a variant's full name has a value.
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L4)

```diff
-   8570: (mm, xm, Qm) => {
+   8711: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L7)

```diff
-       c: () => Dm,
-       g: () => um
+       b: () => VU,
+       d: () => bU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L9)

```diff
-     var am = Qm(1349),
+     var EU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L11-L17) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L11-L17)

```diff
-       Om = Qm(54),
-       nm = Qm(1469),
-       gm = Qm(8578),
-       Ym = Qm(2653),
-       cm = Qm(5067),
-       Km = Qm(8583),
-       ym = Qm(1375);
+       XU = aU(76),
+       dU = aU(1609),
+       HU = aU(8716),
+       sU = aU(2716),
+       hU = aU(5093),
+       DU = aU(8721),
+       vU = aU(1455);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L35)

```diff
-           "--word-delay": `${xm.delayMs}ms`
+           "--word-delay": `${pU.delayMs}ms`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L37-L38) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L37-L38)

```diff
-         children: (0, ym.jsx)(gm.b, {
-           text: "icon" === xm.kind ? `[[${xm.icon}]]` : xm.text
+         children: (0, vU.jsx)(HU.e, {
+           text: "icon" === pU.kind ? `[[${pU.icon}]]` : pU.text
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L49)

```diff
-       } = (0, nm.A)(), am = (0, Om.useMemo)((() => (0, Km.e)((0, Km.i)(xm).plan.pieces)), [xm, Qm.code]);
+       } = (0, dU.J)(), EU = (0, XU.useMemo)((() => (0, DU.b)((0, DU.d)(pU).plan.pieces)), [pU, aU.code]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L54)

```diff
-         children: [xm.speakerName && (0, ym.jsx)(Ym.b, {
+         children: [pU.speakerName && (0, vU.jsx)(sU.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L69)

```diff
-       const mm = (0, cm.j)("dialogue");
+       const UU = (0, hU.h)("dialogue");
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L82)

```diff
-   8578: (mm, xm, Qm) => {
+   8716: (UU, pU, aU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L84)

```diff
-       b: () => gm
+       e: () => HU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L86-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L86-L89) · [Before (L86-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L86-L89)

```diff
-     var am = Qm(54),
-       Xm = Qm(454),
-       Om = Qm(2873),
-       nm = Qm(1375);
+     var EU = aU(76),
+       cU = aU(467),
+       XU = aU(2926),
+       dU = aU(1455);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L97-L98) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L97-L98)

```diff
-       return (0, Xm.Nc)(xm).forEach(((mm, xm) => {
-         if ("string" === typeof mm || !(0, Om.g)(mm.icon)) return void(gm += "string" === typeof mm ? mm : mm.icon);
+       return (0, cU.Fc)(pU).forEach(((UU, pU) => {
+         if ("string" === typeof UU || !(0, XU.h)(UU.icon)) return void(HU += "string" === typeof UU ? UU : UU.icon);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L119)

```diff
-   8498: (mm, xm, Qm) => {
+   8652: (UU, pU, aU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L121-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L121-L122) · [Before (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L121-L122)

```diff
-       e: () => Pm,
-       b: () => um
+       f: () => CU,
+       d: () => bU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L124-L128` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L124-L128) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L124-L128)

```diff
-     var am = Qm(54),
-       Xm = Qm(1920),
-       Om = Qm(2653),
-       nm = Qm(8502),
-       gm = Qm(1375);
+     var EU = aU(76),
+       cU = aU(2010),
+       XU = aU(2716),
+       dU = aU(8655),
+       HU = aU(1455);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L138)

```diff
-         ym = xm.RO,
+         vU = pU.ZX,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L142-L143) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L142-L143)

```diff
-         } = null !== xm && void 0 !== xm ? xm : {},
-         bm = (0, nm.f)();
+         } = null !== pU && void 0 !== pU ? pU : {},
+         MU = (0, dU.c)();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L168)

```diff
-               "--rotation": `${Fm}deg`
+               "--rotation": `${nU}deg`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L179)

```diff
-             children: (0, gm.jsx)(Om.b, {
+             children: (0, HU.jsx)(XU.c, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L186)

```diff
-             children: (0, gm.jsx)(Om.b, {
+             children: (0, HU.jsx)(XU.c, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L193)

```diff
-     var cm = Qm(1349),
+     var hU = aU(1423),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L205) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L205)

```diff
-           Fm = xm.xn,
+           nU = pU.BX,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L209-L211` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L209-L211) · [Before (L209-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L209-L211)

```diff
-             Qn: Dm
-           } = null !== xm && void 0 !== xm ? xm : {},
-           um = (0, nm.f)();
+             uX: VU
+           } = null !== pU && void 0 !== pU ? pU : {},
+           bU = (0, dU.c)();
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L218-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L218-L219) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L218-L219)

```diff
-               nm = null !== (mm = Om.timeRemaining) && void 0 !== mm ? mm : 0,
-               gm = null !== (xm = Om.mn) && void 0 !== xm ? xm : 1,
+               dU = null !== (UU = XU.timeRemaining) && void 0 !== UU ? UU : 0,
+               HU = null !== (pU = XU.zX) && void 0 !== pU ? pU : 1,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L221) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L221)

```diff
-             Xm.current.style.strokeDashoffset = `${cm}`, Qm.current && (Qm.current.style.opacity = nm > 0 ? "1" : "0"), Ym.current && Fm && (Ym.current.textContent = `${(nm/1e3).toFixed(1)}s`)
+             cU.current.style.strokeDashoffset = `${hU}`, aU.current && (aU.current.style.opacity = dU > 0 ? "1" : "0"), sU.current && nU && (sU.current.textContent = `${(dU/1e3).toFixed(1)}s`)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L234) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L234)

```diff
-               "--rotation": `${Vm}deg`
+               "--rotation": `${KU}deg`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L262)

```diff
-               children: (0, gm.jsx)(Om.b, {
+               children: (0, HU.jsx)(XU.c, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L273) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L273)

```diff
-             children: [(0, gm.jsx)(Om.b, {
+             children: [(0, HU.jsx)(XU.c, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L293)

```diff
-           em = (0, nm.f)();
+           AU = (0, dU.c)();
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L300-L301) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L300-L301)

```diff
-               const mm = 100 * (xm.catchZonePosition - xm.nn / 2);
-               Qm.current.style.left = `${mm}%`, Qm.current.style.width = 100 * xm.nn + "%", xm.isCatching !== cm.current && (cm.current = xm.isCatching, xm.isCatching ? Qm.current.classList.add("catching") : Qm.current.classList.remove("catching"))
+               const UU = 100 * (pU.catchZonePosition - pU.NX / 2);
+               aU.current.style.left = `${UU}%`, aU.current.style.width = 100 * pU.NX + "%", pU.isCatching !== hU.current && (hU.current = pU.isCatching, pU.isCatching ? aU.current.classList.add("catching") : aU.current.classList.remove("catching"))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L312) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L312)

```diff
-             children: (0, gm.jsx)(Om.b, {
+             children: (0, HU.jsx)(XU.c, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L328) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L328)

```diff
-                 children: ym && (0, gm.jsx)(Om.b, {
+                 children: vU && (0, HU.jsx)(XU.c, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L341) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L341)

```diff
-     var bm = Qm(447);
+     var MU = aU(455);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L348) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L348)

```diff
-           Ym = xm.Fn,
+           sU = pU.QX,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L353)

```diff
-           } = null !== xm && void 0 !== xm ? xm : {},
+           } = null !== pU && void 0 !== pU ? pU : {},
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L356)

```diff
-           Vm = (0, nm.f)();
+           KU = (0, dU.c)();
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L370) · [Before (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L370)

```diff
-             ...!(0, bm.F)(Km) && {
+             ...!(0, MU.I)(DU) && {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L373-L374` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L373-L374) · [Before (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L373-L374)

```diff
-             ...!(0, bm.F)(ym) && {
-               "--rotation": `${ym}deg`
+             ...!(0, MU.I)(vU) && {
+               "--rotation": `${vU}deg`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L377) · [Before (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L377)

```diff
-           children: [cm && (0, gm.jsx)(Om.b, {
+           children: [hU && (0, HU.jsx)(XU.c, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L387-L388) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L387-L388)

```diff
-                 left: `${em}%`,
-                 width: `${Fm}%`
+                 left: `${AU}%`,
+                 width: `${nU}%`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L396) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L396)

```diff
-             children: (0, gm.jsx)(Om.b, {
+             children: (0, HU.jsx)(XU.c, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L407)

```diff
-           [Xm, Ym] = (0, am.useState)((() => new Array(xm.Vn).fill("pending"))),
+           [cU, sU] = (0, EU.useState)((() => new Array(pU.JX).fill("pending"))),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L409-L410` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L409-L410) · [Before (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L409-L410)

```diff
-             const mm = xm.Pn;
-             return (0, bm.F)(mm) || mm <= 0 ? [] : new Array(mm).fill("pending")
+             const UU = pU.oX;
+             return (0, MU.I)(UU) || UU <= 0 ? [] : new Array(UU).fill("pending")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L419) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L419)

```diff
-           um = (0, nm.f)();
+           bU = (0, dU.c)();
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L443) · [Before (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L443)

```diff
-               for (let am = 0; am < xm.Vn; am++) Qm[am] = am < xm.successes ? "success" : "pending";
+               for (let EU = 0; EU < pU.JX; EU++) aU[EU] = EU < pU.successes ? "success" : "pending";
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L483) · [Before (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L483)

```diff
-               children: (0, gm.jsx)(Om.b, {
+               children: (0, HU.jsx)(XU.c, {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L497)

```diff
-             children: (0, gm.jsx)(Om.b, {
+             children: (0, HU.jsx)(XU.c, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L540) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L540)

```diff
-       return (0, Xm.d)("qteStateUpdated", (mm => {
+       return (0, cU.c)("qteStateUpdated", (UU => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L551) · [Before (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L551)

```diff
-   8502: (mm, xm, Qm) => {
+   8655: (UU, pU, aU) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L553-L554` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L553-L554) · [Before (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L553-L554)

```diff
-       c: () => gm,
-       f: () => Ym
+       b: () => HU,
+       c: () => sU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L556-L558` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L556-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L556-L558) · [Before (L556-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L556-L558)

```diff
-     var am = Qm(54),
-       Xm = Qm(1588),
-       Om = Qm(8510);
+     var EU = aU(76),
+       cU = aU(1715),
+       XU = aU(8658);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L560-L561` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L560-L561) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L560-L561)

```diff
-         getState: () => Om.c.getCurrentState(),
-         onFrame: Xm.ib
+         getState: () => XU.e.getCurrentState(),
+         onFrame: cU.ob
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L569)

```diff
-   8583: (mm, xm, Qm) => {
+   8721: (UU, pU, aU) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L571-L572` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L571-L572) · [Before (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L571-L572)

```diff
-       e: () => Um,
-       i: () => hm
+       b: () => YU,
+       d: () => uU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L574-L575` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L574-L575) · [Before (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L574-L575)

```diff
-     var am = Qm(8591),
-       Xm = Qm(454);
+     var EU = aU(8728),
+       cU = aU(467);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L586-L588` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L586-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L586-L588) · [Before (L586-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L586-L588)

```diff
-       Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
-       Dm = new RegExp(`[?\uff1f]${bm}$`),
-       um = new RegExp(`[!\uff01]${bm}$`),
+       KU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${MU}$`),
+       VU = new RegExp(`[?\uff1f]${MU}$`),
+       bU = new RegExp(`[!\uff01]${MU}$`),
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L591-L592) · [Before (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L591-L592)

```diff
-       Jm = new RegExp(`[${tm}]`),
-       Am = new RegExp(`[${tm}]|[^${tm}]+`, "g"),
+       TU = new RegExp(`[${rU}]`),
+       fU = new RegExp(`[${rU}]|[^${rU}]+`, "g"),
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L607) · [Before (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L607)

```diff
-       const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
+       const cU = null !== (pU = aU.match(WU)) && void 0 !== pU ? pU : [];
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L610) · [Before (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L610)

```diff
-         const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
+         const UU = null !== (XU = null === (dU = aU.match(/\p{L}/gu)) || void 0 === dU ? void 0 : dU.length) && void 0 !== XU ? XU : 0;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L627-L667` → after: `L627-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L627-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L627-L643) · [Before (L627-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L627-L667)

```diff
-     function rm(mm, xm) {
-       var Qm;
-       const Fm = xm && (0, am.l)(xm),
-         bm = null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.syllableMs) && void 0 !== Qm ? Qm : am.c,
-         tm = function(mm) {
-           const xm = [];
-           for (const am of (0, Xm.Nc)(mm))
-             if ("string" === typeof am)
-               for (const mm of am.split(/(\s+)/)) {
-                 if ("" === mm) continue;
-                 if (/^\s+$/.test(mm)) {
-                   xm.push({
-                     kind: "space",
-                     text: mm
-                   });
-                   continue
- ... (25 more removed lines; see GitHub link above)
+     function PU(UU) {
+       const pU = [];
+       for (const EU of (0, cU.Fc)(UU))
+         if ("string" === typeof EU)
+           for (const UU of EU.split(/(\s+)/)) {
+             if ("" === UU) continue;
+             if (/^\s+$/.test(UU)) {
+               pU.push({
+                 kind: "space",
+                 text: UU
+               });
+               continue
+             }
+             if (!TU.test(UU)) {
+               pU.push({
+                 kind: "word",
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L670-L671` → after: `L646-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L646-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L646-L673) · [Before (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L670-L671)

```diff
-           return xm
-         }(mm),
+               continue
+             }
+             let EU = !0;
+             for (const cU of null !== (aU = UU.match(fU)) && void 0 !== aU ? aU : []) {
+               var aU;
+               const UU = pU.at(-1);
+               EU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || TU.test(cU) || /[\p{L}\p{N}]/u.test(cU) ? (EU || pU.push({
+                 kind: "space",
+                 text: "\u200b"
+               }), pU.push({
+                 kind: "word",
+                 text: cU,
+                 delayMs: 0
+               }), EU = !1) : UU.text += cU
+             }
+           } else pU.push({
+ ... (12 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L680` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L682) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L680)

```diff
-         const mm = null !== (Gm = null === (fm = am.at(-1)) || void 0 === fm ? void 0 : fm.text) && void 0 !== Gm ? Gm : "",
+         const UU = null !== (IU = null === (ZU = EU.at(-1)) || void 0 === ZU ? void 0 : ZU.text) && void 0 !== IU ? IU : "",
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L694` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L696) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L694)

```diff
-             nm += km(`${Sm(um.text)}|${Xm}`) * Om.variationSemitones;
+             MU += qU(`${RU(bU.text)}|${XU}`) * dU.variationSemitones;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L706` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L708) · [Before (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L706)

```diff
-           sm += am * bm + (Vm.test(um.text) ? nm : Pm.test(um.text) ? Om : 0)
+           WU += EU * nU + (KU.test(bU.text) ? dU : CU.test(bU.text) ? XU : 0)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L710` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L712) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L710)

```diff
-         pieces: tm.map((mm => "space" === mm.kind ? mm : "icon" === mm.kind ? {
+         pieces: MU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L722-L724` → after: `L724-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L724-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L724-L726) · [Before (L722-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L722-L724)

```diff
-     var dm = Qm(1469),
-       sm = Qm(1501),
-       Gm = Qm(2703);
+     var ZU = aU(1609),
+       xU = aU(1628),
+       zU = aU(2766);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L728-L729` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L730-L731) · [Before (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L728-L729)

```diff
-       const xm = sm.g.get().getCurrentLanguageCode();
-       return (0, dm.s)(xm, mm.translationKey, (0, dm.q)(mm.params, Gm.e.shown))
+       const pU = xU.f.get().getCurrentLanguageCode();
+       return (0, ZU.A)(pU, UU.translationKey, (0, ZU.w)(UU.params, zU.c.shown))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L733-L734` → after: `L735-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L735-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L735-L736) · [Before (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L733-L734)

```diff
-       const xm = void 0 === mm.voice ? null : (0, am.p)(mm.voice),
-         Qm = xm && (0, am.l)(xm);
+       const pU = void 0 === UU.voice ? null : (0, EU.m)(UU.voice),
+         aU = pU && (0, EU.k)(pU);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L751` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L753) · [Before (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L751)

```diff
-   8510: (mm, xm, Qm) => {
+   8658: (UU, pU, aU) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L753-L754` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L755-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L755-L756) · [Before (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L753-L754)

```diff
-       c: () => Jm,
-       d: () => um
+       e: () => TU,
+       i: () => bU
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L756-L763` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L758-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L758-L765) · [Before (L756-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L756-L763)

```diff
-     var am = Qm(1724),
-       Xm = Qm(23);
-     var Om = Qm(135);
-     var nm = Qm(447);
-     var gm = Qm(5031),
-       Ym = Qm(8514),
-       cm = Qm(8541),
-       Km = Qm(8336);
+     var EU = aU(1824),
+       cU = aU(31);
+     var XU = aU(153);
+     var dU = aU(455);
+     var HU = aU(5061),
+       sU = aU(8660),
+       hU = aU(8678),
+       DU = aU(8477);
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L774` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L776) · [Before (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L774)

```diff
-         if (!nm) throw console.error(`No QTE implementation registered for type: ${xm}`), new Error(`No QTE implementation registered for type: ${xm}`);
+         if (!dU) throw console.error(`No QTE implementation registered for type: ${pU}`), new Error(`No QTE implementation registered for type: ${pU}`);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L780` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L782) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L780)

```diff
-         this.mouseSub = Xm.k.subscribe("QTEMouseState", (mm => {
+         this.mouseSub = cU.n.subscribe("QTEMouseState", (UU => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L785-L787` → after: `L787-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L787-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L787-L789) · [Before (L785-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L785-L787)

```diff
-         })), this.stopInputActions = (0, cm.f)((mm => {
-           this.isCompleted || !em.has(mm.action) && !(0, cm.d)(mm) || this.implementation.handleMouseInput(mm.down)
-         })), this.tickSub = Xm.k.subscribe("noaTick", (mm => {
+         })), this.stopInputActions = (0, hU.i)((UU => {
+           this.isCompleted || !AU.has(UU.action) && !(0, hU.f)(UU) || this.implementation.handleMouseInput(UU.down)
+         })), this.tickSub = cU.n.subscribe("noaTick", (UU => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L791-L792` → after: `L793-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L793-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L793-L794) · [Before (L791-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L791-L792)

```diff
-         })), this.stopShellTicks = (0, Ym.q)((() => {
-           this.isCompleted || this.implementation.handleTick(gm.p / 1e3)
+         })), this.stopShellTicks = (0, sU.C)((() => {
+           this.isCompleted || this.implementation.handleTick(HU.o / 1e3)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L797` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L799) · [Before (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L797)

```diff
-         this.mouseSub && (Xm.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (mm = this.stopInputActions) || void 0 === mm || mm.call(this), this.stopInputActions = null, null === (xm = this.stopShellTicks) || void 0 === xm || xm.call(this), this.stopShellTicks = nu … [truncated]
+         this.mouseSub && (cU.n.unsubscribe(this.mouseSub), this.mouseSub = null), null === (UU = this.stopInputActions) || void 0 === UU || UU.call(this), this.stopInputActions = null, null === (pU = this.stopShellTicks) || void 0 === pU || pU.call(this), this.stopShellTicks = nu … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L809` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L811) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L809)

```diff
-     const bm = new am.b,
+     const MU = new EU.d,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L816` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L818) · [Before (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L816)

```diff
-           this.resolveRequest = xm, this.tearDownNotification = Qm, this.progress = 0, this.zO = void 0, this.LO = void 0, this.CO = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           this.resolveRequest = pU, this.tearDownNotification = aU, this.progress = 0, this.FX = void 0, this.PX = void 0, this.IX = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L818` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L820) · [Before (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L818)

```diff
-           this.zO = null !== (am = gm.zO) && void 0 !== am ? am : .075, this.LO = null !== (Xm = gm.LO) && void 0 !== Xm ? Xm : 1, this.progress = null !== (Om = gm.qO) && void 0 !== Om ? Om : 30, this.CO = null !== (nm = gm.CO) && void 0 !== nm && nm, this.parameters = gm
+           this.FX = null !== (EU = HU.FX) && void 0 !== EU ? EU : .075, this.PX = null !== (cU = HU.PX) && void 0 !== cU ? cU : 1, this.progress = null !== (XU = HU.RX) && void 0 !== XU ? XU : 30, this.IX = null !== (dU = HU.IX) && void 0 !== dU && dU, this.parameters = HU
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L821` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L823) · [Before (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L821)

```diff
-           mm && !this.isCompleted && (this.clickCount++, this.progress += this.LO, this.progress >= 100 && this.complete(!0))
+           UU && !this.isCompleted && (this.clickCount++, this.progress += this.PX, this.progress >= 100 && this.complete(!0))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L825` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L827) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L825)

```diff
-             if (this.progress -= this.zO, this.CO && this.progress <= 0) this.complete(!1);
+             if (this.progress -= this.FX, this.IX && this.progress <= 0) this.complete(!1);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L850` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L852) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L850)

```diff
-           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (am = this.parameters.mn) && void … [truncated]
+           this.resolveRequest = pU, this.tearDownNotification = aU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (EU = this.parameters.zX) && void … [truncated]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L871` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L873) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L871)

```diff
-               mn: this.timeWindowMs
+               zX: this.timeWindowMs
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L887-L888` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L889-L890) · [Before (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L887-L888)

```diff
-             nn: Om.c.clamp(Xm.nn, .05, 1)
-           }, this.progress = null !== (am = Xm.qO) && void 0 !== am ? am : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+             NX: XU.e.clamp(cU.NX, .05, 1)
+           }, this.progress = null !== (EU = cU.RX) && void 0 !== EU ? EU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L899` → after: `L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L901) · [Before (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L899)

```diff
-           this.moverPosition += mm * this.parameters.gn * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+           this.moverPosition += UU * this.parameters.LX * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L905` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L907) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L905)

```diff
-           const mm = Om.c.clamp(1 - .7 * this.parameters.Yn, 0, 1.4);
+           const UU = XU.e.clamp(1 - .7 * this.parameters.GX, 0, 1.4);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L909-L910` → after: `L911-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L911-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L911-L912) · [Before (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L909-L910)

```diff
-           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.vn : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Om.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
-           const mm = this.parameters.nn / 2,
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.SX : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = XU.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const UU = this.parameters.NX / 2,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L916` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L918) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L916)

```diff
-           const mm = this.parameters.nn / 2;
+           const UU = this.parameters.NX / 2;
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L920` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L922) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L920)

```diff
-           this.isMoverInCatchZone() ? this.progress += this.parameters.cn * mm : this.progress -= this.parameters.Kn * mm, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.CO && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
+           this.isMoverInCatchZone() ? this.progress += this.parameters.iX * UU : this.progress -= this.parameters.jX * UU, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.IX && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L931` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L933) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L931)

```diff
-               nn: this.parameters.nn,
+               NX: this.parameters.NX,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L946` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L948) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L946)

```diff
-           this.resolveRequest = xm, this.tearDownNotification = Qm, this.startTime = void 0, this.speed = void 0, this.Fn = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           this.resolveRequest = pU, this.tearDownNotification = aU, this.startTime = void 0, this.speed = void 0, this.QX = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L950-L952` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L952-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L952-L954) · [Before (L950-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L950-L952)

```diff
-             speed: null !== (am = cm.speed) && void 0 !== am ? am : .5,
-             Fn: Om.c.clamp(cm.Fn, .05, 1),
-             label: null !== (Xm = cm.label) && void 0 !== Xm ? Xm : [{
+             speed: null !== (EU = hU.speed) && void 0 !== EU ? EU : .5,
+             QX: XU.e.clamp(hU.QX, .05, 1),
+             label: null !== (cU = hU.label) && void 0 !== cU ? cU : [{
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L955-L958` → after: `L957-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L957-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L957-L960) · [Before (L955-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L955-L958)

```diff
-             icon: null !== (nm = cm.icon) && void 0 !== nm ? nm : null,
-             scale: null !== (gm = cm.scale) && void 0 !== gm ? gm : 1,
-             rotation: null !== (Ym = cm.rotation) && void 0 !== Ym ? Ym : 0
-           }, this.speed = this.parameters.speed, this.Fn = this.parameters.Fn, this.startTime = Date.now()
+             icon: null !== (dU = hU.icon) && void 0 !== dU ? dU : null,
+             scale: null !== (HU = hU.scale) && void 0 !== HU ? HU : 1,
+             rotation: null !== (sU = hU.rotation) && void 0 !== sU ? sU : 0
+           }, this.speed = this.parameters.speed, this.QX = this.parameters.QX, this.startTime = Date.now()
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L963` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L965) · [Before (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L963)

```diff
-             const mm = Math.abs(this.markerPosition - .5) <= this.Fn / 2;
+             const UU = Math.abs(this.markerPosition - .5) <= this.QX / 2;
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L972` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L974) · [Before (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L972)

```diff
-           this.markerPosition = mm <= .5 ? 2 * mm : 2 - 2 * mm
+           this.markerPosition = UU <= .5 ? 2 * UU : 2 - 2 * UU
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L998-L999` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1000-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1000-L1001) · [Before (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L998-L999)

```diff
-           if (xm <= this.parameters.un && xm >= -this.parameters.un) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Vn) return void this.complete(!0)
+           if (pU <= this.parameters.kX && pU >= -this.parameters.kX) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.JX) return void this.complete(!0)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1004` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1006) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1004)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, nm.F)(this.parameters.Pn) && this.misses > this.parameters.Pn ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, dU.I)(this.parameters.oX) && this.misses > this.parameters.oX ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1008` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1010) · [Before (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1008)

```diff
-           this.getOuterCircleProgress() < -this.parameters.un && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.kX && this.handleMiss()
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1011` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1013) · [Before (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1011)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Dn
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.yX
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1023` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1025) · [Before (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1023)

```diff
-               Vn: this.parameters.Vn,
+               JX: this.parameters.JX,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1037` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1039) · [Before (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1037)

```diff
-       (0, Km.e)(gm.t.Qte, Dm ? gm.t.Qte : 0), Dm ? Xm.k.LK("qteStateUpdated", Dm.getState()) : Xm.k.LK("qteStateUpdated", {
+       (0, DU.i)(HU.s.Qte, VU ? HU.s.Qte : 0), VU ? cU.n.Ov("qteStateUpdated", VU.getState()) : cU.n.Ov("qteStateUpdated", {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1104` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1106) · [Before (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1104)

```diff
-   8591: (mm, xm, Qm) => {
+   8728: (UU, pU, aU) => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1106-L1107` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1108) · [Before (L1106-L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1106-L1107)

```diff
-       c: () => Xm,
-       g: () => am,
+       e: () => cU,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1109-L1110` → after: `L1110-L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1110-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1110-L1112) · [Before (L1109-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1109-L1110)

```diff
-       l: () => Ym,
-       p: () => nm
+       j: () => XU,
+       k: () => sU,
+       m: () => dU
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L1254` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/122.js#L1256) · [Before (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/122.js#L1254)

```diff
-       return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
+       return "string" !== typeof UU ? UU : Object.hasOwn(XU, UU) ? XU[UU] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L4)

```diff
-   8528: (mm, xm, Qm) => {
+   8668: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L6-L19` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L6-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L14) · [Before (L6-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L19)

```diff
-       $: () => am.N,
-       $b: () => Em,
-       $c: () => am.jc,
-       $d: () => Bm,
-       Ab: () => Km,
-       Ac: () => am.Sb,
-       Ad: () => am.Kc,
-       B: () => om,
-       C: () => am.v,
-       Cb: () => am.kb,
-       Ce: () => Um,
-       Dc: () => am.Vb,
-       De: () => Ym,
-       Ed: () => am.Nc,
+       $: () => EU.M,
+       $d: () => EU.Sc,
+       $e: () => LU,
+       Bc: () => hp,
+       Bd: () => EU.uc,
+       Be: () => kU,
+       C: () => FU,
+       Cb: () => jU,
+       Ec: () => TU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L22-L25` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L20-L21) · [Before (L22-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L22-L25)

```diff
-       Gb: () => ax,
-       H: () => sm,
-       Hc: () => am.Yb,
-       Hd: () => Qx,
+       Gd: () => EU.zc,
+       Hc: () => cU.g,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L27` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L23) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L27)

```diff
-       I: () => nm,
+       I: () => EU.F,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L29-L33` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L25-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L25-L27) · [Before (L29-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L29-L33)

```diff
-       Ie: () => Jx,
-       J: () => hm,
-       Lb: () => am.nb,
-       Lc: () => am.fc,
-       Ld: () => am.Tc,
+       Kd: () => EU.Fc,
+       Lc: () => CU,
+       Ld: () => EU.Ic,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L35-L38` → after: `L29-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L29-L32) · [Before (L35-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L35-L38)

```diff
-       N: () => ux,
-       Nb: () => Xx,
-       O: () => Hm,
-       Ob: () => nx,
+       M: () => Vp,
+       Mb: () => EU.pb,
+       Md: () => EU.Kc,
+       Ne: () => fU,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L40-L41` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L34) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L40-L41)

```diff
-       Od: () => Om,
-       Pb: () => am.rb,
+       Oe: () => oU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L43-L52` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L36-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L36-L52) · [Before (L43-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L43-L52)

```diff
-       R: () => am.I,
-       Rc: () => bx,
-       Sb: () => Fx,
-       Sd: () => yx,
-       U: () => cm,
-       Vc: () => Yx,
-       Wb: () => am.yb,
-       Wd: () => pm,
-       X: () => am.L,
-       Xb: () => Xm.e,
+       Q: () => ZU,
+       Qb: () => tU,
+       Qc: () => EU.Wb,
+       Qe: () => NU,
+       Rb: () => ap,
+       Rd: () => PU,
+       Re: () => YU,
+       S: () => dU,
+       Ub: () => mU,
+       Uc: () => EU.Yb,
+       Ud: () => EU.Lc,
+       Ue: () => uU,
+       Vb: () => EU.xb,
+       W: () => BU,
+       X: () => bp,
+       Xc: () => EU.$b,
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L54-L64` → after: `L54-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L54-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L54-L67) · [Before (L54-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L54-L64)

```diff
-       Z: () => xx,
-       Zc: () => am.gc,
-       _b: () => Sm,
-       _c: () => am.ic,
-       ab: () => Cm,
-       ae: () => jm,
-       bc: () => Gm,
-       c: () => am.b,
-       cb: () => am.Z,
-       dd: () => mx,
-       eb: () => am.$,
+       Ye: () => sU,
+       Zb: () => Ep,
+       _: () => wU,
+       _c: () => EU.ac,
+       ac: () => Xp,
+       bb: () => hU,
+       bc: () => EU.Bb,
+       bd: () => EU.cc,
+       bf: () => Tp,
+       c: () => EU.e,
+       d: () => EU.g,
+       de: () => XU,
+       e: () => EU.i,
+       eb: () => EU.Q,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L66-L73` → after: `L69-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L69-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L69-L73) · [Before (L66-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L66-L73)

```diff
-       ed: () => am.oc,
-       ee: () => im,
-       f: () => am.e,
-       gc: () => am.Bb,
-       gd: () => am.rc,
-       h: () => am.h,
-       hc: () => fm,
-       hd: () => am.vc,
+       f: () => EU.m,
+       fd: () => EU.jc,
+       ff: () => MU,
+       gb: () => Up,
+       hc: () => EU.Jb,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L75-L77` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L75-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L75-L78) · [Before (L75-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L75-L77)

```diff
-       ib: () => am.bb,
-       jc: () => Zm,
-       k: () => am.i,
+       i: () => cp,
+       id: () => Cp,
+       kb: () => EU.U,
+       kc: () => cU.e,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L81-L86` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L83-L84) · [Before (L81-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L81-L86)

```diff
-       ld: () => am.Cc,
-       m: () => Ox,
-       mb: () => tm,
-       mc: () => Jm,
-       me: () => Kx,
-       n: () => Dm,
+       ld: () => Mp,
+       nb: () => EU.cb,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L88` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L86-L87) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L88)

```diff
-       ob: () => am.eb,
+       o: () => EU.q,
+       ob: () => EU.gb,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L90-L95` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L89-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L89-L93) · [Before (L90-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L90-L95)

```diff
-       oe: () => Am,
-       p: () => am.m,
-       pd: () => am.Fc,
-       q: () => am.n,
-       qb: () => am.gb,
-       qc: () => Xm.j,
+       pd: () => Hp,
+       pe: () => eU,
+       qb: () => EU.kb,
+       qc: () => xU,
+       r: () => EU.s,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L97-L102` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L95-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L95-L98) · [Before (L97-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L97-L102)

```diff
-       re: () => Lm,
-       s: () => Vm,
-       sd: () => am.Jc,
-       tc: () => gx,
-       u: () => ex,
-       ub: () => lm,
+       sc: () => EU.Nb,
+       sd: () => EU.lc,
+       tb: () => vU,
+       te: () => SU,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L104-L106` → after: `L100-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L100-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L100-L105) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L104-L106)

```diff
-       vc: () => am.Nb,
-       wd: () => em,
-       xb: () => vx,
+       v: () => KU,
+       vb: () => rU,
+       vd: () => EU.mc,
+       wc: () => zU,
+       wd: () => EU.oc,
+       xb: () => EU.lb,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L109` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L108-L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L109)

```diff
-       yc: () => am.Qb,
+       yb: () => EU.mb,
+       yc: () => WU,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L112-L114` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L112-L114) · [Before (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L112-L114)

```diff
-     var am = Qm(8532),
-       Xm = Qm(5031);
-     const Om = Math.round(1e3 / am.Tc),
+     var EU = aU(8673),
+       cU = aU(5061);
+     const XU = Math.round(1e3 / EU.Sc),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L130` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L130-L131) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L130)

```diff
-         StopForSends: 4
+         StopForSends: 4,
+         Covered: 8
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L373` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L374) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L373)

```diff
-       for (const [xm, Qm] of Object.entries(am.I))
+       for (const [pU, aU] of Object.entries(EU.M))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L375` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L376) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L375)

```diff
-       return `Unknown${mm}`
+       return `Unknown${UU}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L380-L388` → after: `L381-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L381-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L381-L389) · [Before (L380-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L380-L388)

```diff
-         status: mm[am.gb.Status],
-         lastError: mm[am.gb.LastError],
-         lastErrorDetail: mm[am.gb.LastErrorDetail],
-         errorCount: mm[am.gb.ErrorCount],
-         frameIndex: mm[am.gb.FrameIndex],
-         tickIndex: mm[am.gb.TickIndex],
-         renderPending: mm[am.gb.RenderPending],
-         firstView: mm[am.gb.FirstView],
-         chunksCancelled: mm[am.gb.ChunksCancelled]
+         status: UU[EU.mb.Status],
+         lastError: UU[EU.mb.LastError],
+         lastErrorDetail: UU[EU.mb.LastErrorDetail],
+         errorCount: UU[EU.mb.ErrorCount],
+         frameIndex: UU[EU.mb.FrameIndex],
+         tickIndex: UU[EU.mb.TickIndex],
+         renderPending: UU[EU.mb.RenderPending],
+         firstView: UU[EU.mb.FirstView],
+         chunksCancelled: UU[EU.mb.ChunksCancelled]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L392` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L393) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L392)

```diff
-   8522: (mm, xm, Qm) => {
+   8662: (UU, pU, aU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L395` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L396) · [Before (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L395)

```diff
-       g: () => Om,
+       h: () => XU,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L398` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L399) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L398)

```diff
-     var am = Qm(8528);
+     var EU = aU(8668);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L407` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L408) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L407)

```diff
-         case am.ib.Drawn:
+         case EU.qb.Drawn:
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L409` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/123.js#L410) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/123.js#L409)

```diff
-         case am.ib.Paced:
+         case EU.qb.Paced:
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   8532: (mm, xm, Qm) => {
+   8673: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L6)

```diff
-       $: () => nm,
+       $b: () => JU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L9-L10)

```diff
-       Cc: () => Hm,
-       Db: () => cm,
+       Dc: () => Ep,
+       Eb: () => vU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L13-L15` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L13-L17) · [Before (L13-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L13-L15)

```diff
-       Hb: () => Tm,
-       I: () => Yx,
-       Jc: () => Qx,
+       G: () => CU,
+       Gb: () => DU,
+       H: () => bU,
+       Ic: () => Up,
+       Jb: () => sU,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L18-L19` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L20-L21) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L18-L19)

```diff
-       Lb: () => Sm,
-       N: () => Im,
+       Lc: () => GU,
+       M: () => Hp,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L21-L22` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L23-L24) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L21-L22)

```diff
-       Nc: () => Bm,
-       P: () => gx,
+       Oc: () => SU,
+       Q: () => MU,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L24-L25` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L26) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L24-L25)

```diff
-       R: () => Dm,
-       Rc: () => nx,
+       Qc: () => Xp,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L28` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L30) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L28)

```diff
-       V: () => wm,
+       U: () => LU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L30` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L32-L34) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L30)

```diff
-       Wc: () => cx,
+       W: () => dp,
+       Wb: () => eU,
+       X: () => VU,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L32` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L36) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L32)

```diff
-       Z: () => Nm,
+       _: () => NU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L34-L36` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L38-L39) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L34-L36)

```diff
-       b: () => om,
-       bb: () => gm,
-       bc: () => ax,
+       cb: () => YU,
+       cc: () => yU,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L55` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L54-L56) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L55)

```diff
-       rb: () => Fm,
+       pb: () => BU,
+       q: () => rU,
+       qc: () => PU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L58-L59` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L59-L60) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L58-L59)

```diff
-       t: () => sm,
-       ub: () => ym,
+       tb: () => Dp,
+       uc: () => jU,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L62-L64` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L63-L64) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L62-L64)

```diff
-       wb: () => Km,
-       x: () => Pm,
-       yb: () => Ym,
+       xb: () => AU,
+       z: () => xU,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L693) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L693)

```diff
-   39642: (mm, xm, Qm) => {
+   40236: (UU, pU, aU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L696-L697` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L697) · [Before (L696-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L696-L697)

```diff
-       g: () => Km,
-       j: () => nm
+       f: () => dU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L699-L701` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L699-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L699-L701) · [Before (L699-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L699-L701)

```diff
-     var am = Qm(89),
-       Xm = Qm(785),
-       Om = Qm(6702);
+     var EU = aU(106),
+       cU = aU(840),
+       XU = aU(6844);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L710) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L710)

```diff
-         "webgl" === mm && Qm && (0, Xm.C)(Qm);
+         "webgl" === UU && aU && (0, cU.B)(aU);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L715) · [Before (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L715)

```diff
-           return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
+           return (0, EU.seedGpuVendor)(UU), (0, cU.G)(UU, pU), (0, XU.s)(pU), {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L720) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L720)

```diff
-         Qm && (0, Xm.F)(String(Qm.getParameter(Qm.VENDOR)), String(Qm.getParameter(Qm.RENDERER)))
+         aU && (0, cU.G)(String(aU.getParameter(aU.VENDOR)), String(aU.getParameter(aU.RENDERER)))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L722) · [Before (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L722)

```diff
-       return (0, Om.x)(), null
+       return (0, XU.C)(), null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L749` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L749) · [Before (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L749)

```diff
-   39655: (mm, xm, Qm) => {
+   40254: (UU, pU, aU) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L751-L753` → after: `L751-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L751-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L751-L753) · [Before (L751-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L751-L753)

```diff
-       b: () => cm,
-       d: () => em,
-       f: () => ym
+       c: () => hU,
+       g: () => MU,
+       k: () => nU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L755-L759` → after: `L755-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L755-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L755-L759) · [Before (L755-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L755-L759)

```diff
-     var am = Qm(941),
-       Xm = Qm(6586),
-       Om = Qm(89),
-       nm = Qm(779),
-       gm = Qm(1036);
+     var EU = aU(996),
+       cU = aU(6698),
+       XU = aU(106),
+       dU = aU(832),
+       HU = aU(1088);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L768-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L768-L769) · [Before (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L768-L769)

```diff
-         if ((0, gm.c)("webgl_default")) return;
-         return mm => "qualcomm" === (0, Om.normaliseGpuVendor)((0, nm.b)(mm).vendor)
+         if ((0, HU.b)("webgl_default")) return;
+         return UU => "qualcomm" === (0, XU.normaliseGpuVendor)((0, dU.e)(UU).vendor)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L772-L783` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L772) · [Before (L772-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L772-L783)

```diff
-       return null !== Qm && mm.has(Qm) ? mm => (0, am.q)((0, nm.b)(mm).vendor, Qm) : "compat" === (0, Xm.h)() ? function(mm) {
-         if (null !== mm && Xm.e.has(mm)) return;
-         return xm => {
-           const {
-             vendor: Qm,
-             architecture: gm
-           } = (0, nm.b)(xm);
-           return null !== mm ? function(mm, xm) {
-             return (0, am.q)(mm, xm) || (0, am.j)(mm, "") === xm
-           }(Qm, mm) : !Km.has((0, Om.normaliseGpuVendor)(Qm)) && !Xm.e.has((0, am.j)(Qm, gm))
-         }
-       }(Qm) : void 0
+       return null !== aU && UU.has(aU) ? UU => (0, EU.s)((0, dU.e)(UU).vendor, aU) : "compat" === (0, cU.f)() ? AU(aU) : void 0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L795` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L798) · [Before (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L795)

```diff
-         const Qm = await (0, nm.p)(xm, {
+         const aU = await (0, dU.s)(pU, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L799` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/124.js#L802) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/124.js#L799)

```diff
-         return "string" !== typeof Qm && Qm.compatibility && !(0, nm.i)(Qm.adapter)
+         return "string" !== typeof aU && aU.compatibility && !(0, dU.l)(aU.adapter)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L4)

```diff
-   8532: (mm, xm, Qm) => {
+   8673: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L6)

```diff
-       $: () => nm,
+       $b: () => JU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L9-L10)

```diff
-       Cc: () => Hm,
-       Db: () => cm,
+       Dc: () => Ep,
+       Eb: () => vU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L13-L15` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L13-L17) · [Before (L13-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L13-L15)

```diff
-       Hb: () => Tm,
-       I: () => Yx,
-       Jc: () => Qx,
+       G: () => CU,
+       Gb: () => DU,
+       H: () => bU,
+       Ic: () => Up,
+       Jb: () => sU,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L18-L19` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L20-L21) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L18-L19)

```diff
-       Lb: () => Sm,
-       N: () => Im,
+       Lc: () => GU,
+       M: () => Hp,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L21-L22` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L23-L24) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L21-L22)

```diff
-       Nc: () => Bm,
-       P: () => gx,
+       Oc: () => SU,
+       Q: () => MU,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L24-L25` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L26) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L24-L25)

```diff
-       R: () => Dm,
-       Rc: () => nx,
+       Qc: () => Xp,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L28` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L30) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L28)

```diff
-       V: () => wm,
+       U: () => LU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L30` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L32-L34) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L30)

```diff
-       Wc: () => cx,
+       W: () => dp,
+       Wb: () => eU,
+       X: () => VU,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L32` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L36) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L32)

```diff
-       Z: () => Nm,
+       _: () => NU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L34-L36` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L38-L39) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L34-L36)

```diff
-       b: () => om,
-       bb: () => gm,
-       bc: () => ax,
+       cb: () => YU,
+       cc: () => yU,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L55` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L54-L56) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L55)

```diff
-       rb: () => Fm,
+       pb: () => BU,
+       q: () => rU,
+       qc: () => PU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L58-L59` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/125.js#L59-L60) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/125.js#L58-L59)

```diff
-       t: () => sm,
-       ub: () => ym,
+       tb: () => Dp,
+       uc: () => jU,
```
