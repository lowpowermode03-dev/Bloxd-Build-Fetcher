# Changed — Bundle Modifications Report (Part 120 / 140)

- **Updated at**: `2026-12-30T13:02 JST`
- **Part**: `120 / 140` (**386** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 119](part-119.md) · [Part 121 →](part-121.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playGameSources.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/playGameSources.js` (374 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c)

#### 350. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2726-L2731` → after: `L2726-L2731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2726-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2726-L2731) · [Before (L2726-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2726-L2731)

```diff
-       })), (0, Lh.f)(lh.Mc.OverShopInfo, (hh => {
-         const bh = (0, Gh.f)(hh);
-         (0, Gh.b)(bh) && oh.i.OW("overShopInfo", bh.info, !0)
-       })), (0, Lh.f)(lh.Mc.ShowShopTutorial, (() => {
-         oh.i.OW("showShopTutorial", null, !0)
-       }))), DB || (DB = !0, (0, Lh.d)((() => {
+       })), (0, hK.g)(qK.Qc.OverShopInfo, (KK => {
+         const wK = (0, SK.i)(KK);
+         (0, SK.e)(wK) && UK.m.OU("overShopInfo", wK.info, !0)
+       })), (0, hK.g)(qK.Qc.ShowShopTutorial, (() => {
+         UK.m.OU("showShopTutorial", null, !0)
+       }))), Si || (Si = !0, (0, hK.c)((() => {
```

#### 351. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2733-L2740` → after: `L2733-L2740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2733-L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2733-L2740) · [Before (L2733-L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2733-L2740)

```diff
-         (0, sB.resetLeaveEvents)(), null === (hh = jB) || void 0 === hh || hh(), jB = (0, Lh.b)() ? (0, zB.u)(Lh.b) : null, (0, Lh.b)() || oh.i.iK()
-       })), (0, Lh.f)(lh.Mc.SetCookie, (hh => {
-         const bh = (0, Gh.f)(hh),
-           Bh = (0, rb.c)().gameNameWithVariation;
-         (0, Gh.b)(bh) && "string" === typeof bh.key && null !== Bh && (0, qB.setCookie)(Bh, bh.key, bh.value)
-       })), (0, Lh.f)(lh.Mc.LeaveValues, (hh => {
-         const bh = (0, Gh.f)(hh);
-         if ((0, Gh.b)(bh) && "string" === typeof bh.leaveEventType) {
+         (0, Zi.resetLeaveEvents)(), null === (KK = mi) || void 0 === KK || KK(), mi = (0, hK.b)() ? (0, yi.r)(hK.b) : null, (0, hK.b)() || UK.m.aY()
+       })), (0, hK.g)(qK.Qc.SetCookie, (KK => {
+         const wK = (0, SK.i)(KK),
+           iK = (0, Ew.b)().gameNameWithVariation;
+         (0, SK.e)(wK) && "string" === typeof wK.key && null !== iK && (0, xi.setCookie)(iK, wK.key, wK.value)
+       })), (0, hK.g)(qK.Qc.LeaveValues, (KK => {
+         const wK = (0, SK.i)(KK);
+         if ((0, SK.e)(wK) && "string" === typeof wK.leaveEventType) {
```

#### 352. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2754-L2756` → after: `L2754-L2756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2754-L2756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2754-L2756) · [Before (L2754-L2756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2754-L2756)

```diff
-       })), (0, Lh.f)(lh.Mc.CustomAnalyticsEvent, (hh => {
-         const bh = (0, Gh.f)(hh);
-         if ((0, Gh.b)(bh) && "string" === typeof bh.cat1) {
+       })), (0, hK.g)(qK.Qc.CustomAnalyticsEvent, (KK => {
+         const wK = (0, SK.i)(KK);
+         if ((0, SK.e)(wK) && "string" === typeof wK.cat1) {
```

#### 353. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2770-L2772` → after: `L2770-L2772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2770-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2770-L2772) · [Before (L2770-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2770-L2772)

```diff
-       })), (0, Lh.f)(lh.Mc.ProgressionEvent, (hh => {
-         const bh = (0, Gh.f)(hh);
-         if ((0, Gh.b)(bh)) {
+       })), (0, hK.g)(qK.Qc.ProgressionEvent, (KK => {
+         const wK = (0, SK.i)(KK);
+         if ((0, SK.e)(wK)) {
```

#### 354. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2788-L2790` → after: `L2788-L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2788-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2788-L2790) · [Before (L2788-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2788-L2790)

```diff
-       })), (0, Lh.f)(lh.Mc.ResourceEvent, (hh => {
-         const bh = (0, Gh.f)(hh);
-         if ((0, Gh.b)(bh)) {
+       })), (0, hK.g)(qK.Qc.ResourceEvent, (KK => {
+         const wK = (0, SK.i)(KK);
+         if ((0, SK.e)(wK)) {
```

#### 355. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2806-L2808` → after: `L2806-L2808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2806-L2808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2806-L2808) · [Before (L2806-L2808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2806-L2808)

```diff
-       })), (0, Lh.f)(lh.Mc.LeaderboardResponse, (hh => {
-         const bh = (0, Gh.f)(hh);
-         if ((0, Gh.b)(bh)) {
+       })), (0, hK.g)(qK.Qc.LeaderboardResponse, (KK => {
+         const wK = (0, SK.i)(KK);
+         if ((0, SK.e)(wK)) {
```

#### 356. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2815` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2815) · [Before (L2815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2815)

```diff
-           oh.i.OW("leaderboardResponse", {
+           UK.m.OU("leaderboardResponse", {
```

#### 357. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2822-L2829` → after: `L2822-L2829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2822-L2829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2822-L2829) · [Before (L2822-L2829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2822-L2829)

```diff
-       })), (0, Lh.f)(jh.x, (hh => {
-         const bh = (0, Gh.c)(jh.x, hh);
-         "string" === typeof bh && (0, cB.b)(hh.conn, bh)
-       })), (0, Lh.f)(jh.y, (hh => {
-         const bh = (0, Gh.c)(jh.y, hh);
-         "string" === typeof bh && console.error(`[logErrorToConsole]: ${bh}`)
-       }))), Uh(), (0, EB.d)(), Ab || (Ab = !0, (0, Lh.f)(jh.i, (hh => {
-         const bh = (0, Gh.c)(jh.i, hh);
+       })), (0, hK.g)(yK.B, (KK => {
+         const wK = (0, SK.g)(yK.B, KK);
+         "string" === typeof wK && (0, zi.d)(KK.conn, wK)
+       })), (0, hK.g)(yK.F, (KK => {
+         const wK = (0, SK.g)(yK.F, KK);
+         "string" === typeof wK && console.error(`[logErrorToConsole]: ${wK}`)
+       }))), EK(), (0, wp.c)(), lw || (lw = !0, (0, hK.g)(yK.f, (KK => {
+         const wK = (0, SK.g)(yK.f, KK);
```

#### 358. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2834` → after: `L2834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2834) · [Before (L2834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2834)

```diff
-   42189: (hh, bh, Bh) => {
+   42187: (KK, wK, iK) => {
```

#### 359. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2836-L2837` → after: `L2836-L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2836-L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2836-L2837) · [Before (L2836-L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2836-L2837)

```diff
-       d: () => Oh,
-       g: () => vh
+       c: () => XK,
+       d: () => VK
```

#### 360. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2839` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2839) · [Before (L2839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2839)

```diff
-     var xh = Bh(42191);
+     var pK = iK(42192);
```

#### 361. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2844` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2844) · [Before (L2844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2844)

```diff
-       return Vh ??= Bh.e(87).then((() => Bh(45051))).catch((hh => {
+       return aK ??= iK.e(87).then((() => iK(45065))).catch((KK => {
```

#### 362. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2850` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2850) · [Before (L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2850)

```diff
-       return kh ??= Promise.all([Oh(), (0, xh.f)()]).then((hh => {
+       return AK ??= Promise.all([XK(), (0, pK.g)()]).then((KK => {
```

#### 363. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2858` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2858) · [Before (L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2858)

```diff
-   10281: (hh, bh, Bh) => {
+   10580: (KK, wK, iK) => {
```

#### 364. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2870-L2871` → after: `L2870-L2871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2870-L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2870-L2871) · [Before (L2870-L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2870-L2871)

```diff
-       e: () => kh,
-       g: () => xh
+       c: () => AK,
+       d: () => pK
```

#### 365. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2899) · [Before (L2899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2899)

```diff
-   42960: (hh, bh, Bh) => {
+   42947: (KK, wK, iK) => {
```

#### 366. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2902-L2905` → after: `L2902-L2905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2902-L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2902-L2905) · [Before (L2902-L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2902-L2905)

```diff
-       d: () => Vh,
-       e: () => kh,
-       g: () => vh,
-       i: () => Zh
+       c: () => aK,
+       f: () => AK,
+       i: () => VK,
+       k: () => rK
```

#### 367. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2907` → after: `L2907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2907) · [Before (L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2907)

```diff
-     var xh = Bh(747);
+     var pK = iK(722);
```

#### 368. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2916` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2916) · [Before (L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2916)

```diff
-       return (0, xh.I)(bh) ? {
+       return (0, pK.J)(wK) ? {
```

#### 369. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2921) · [Before (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2921)

```diff
-   10438: (hh, bh, Bh) => {
+   10752: (KK, wK, iK) => {
```

#### 370. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L2923) · [Before (L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L2923)

```diff
-       c: () => xh
+       e: () => pK
```

#### 371. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3085` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L3085) · [Before (L3085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L3085)

```diff
-   39803: (hh, bh, Bh) => {
+   39829: (KK, wK, iK) => {
```

#### 372. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3087-L3088` → after: `L3087-L3088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3087-L3088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L3087-L3088) · [Before (L3087-L3088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L3087-L3088)

```diff
-       c: () => xh,
-       f: () => Vh
+       d: () => pK,
+       g: () => aK
```

#### 373. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3093` → after: `L3093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L3093) · [Before (L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L3093)

```diff
-   8430: (hh, bh, Bh) => {
+   8681: (KK, wK, iK) => {
```

#### 374. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3095` → after: `L3095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playGameSources.js#L3095) · [Before (L3095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playGameSources.js#L3095)

```diff
-       e: () => xh
+       d: () => pK
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playerCountDebug.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/playerCountDebug.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a)

#### 1. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4)

```diff
-   56053: (hh, bh, Bh) => {
+   56108: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9)

```diff
-     var xh = Bh(44799),
-       Vh = Bh(2275);
+     var pK = iK(44826),
+       aK = iK(2373);
```

#### 3. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14)

```diff
-       Oh || (Oh = !0, (0, xh.d)((hh => {
+       XK || (XK = !0, (0, pK.c)((KK => {
```

#### 4. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L21)

```diff
-       0 !== hh && hh !== kh && (kh = hh, (0, Vh.h)("playercount", `players ${hh}`))
+       0 !== KK && KK !== AK && (AK = KK, (0, aK.l)("playercount", `players ${KK}`))
```

#### 5. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24)

```diff
-   44799: (hh, bh, Bh) => {
+   44826: (KK, wK, iK) => {
```

#### 6. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26)

```diff
-       d: () => Wh,
+       c: () => vK,
```

#### 7. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L28)

```diff
-       h: () => nh
+       j: () => WK
```

#### 8. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L30-L34` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34)

```diff
-     var xh = Bh(2647),
-       Vh = Bh(1587),
-       kh = Bh(44411),
-       Oh = Bh(44414),
-       vh = Bh(44431);
+     var pK = iK(2745),
+       aK = iK(1612),
+       AK = iK(44434),
+       XK = iK(44436),
+       VK = iK(44453);
```

#### 9. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46)

```diff
-         for (const xh of hh.WO) {
-           let hh = this.members.get(xh.HO);
+         for (const pK of KK.aX) {
+           let KK = this.members.get(pK.AX);
```

#### 10. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51)

```diff
-             }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
-             const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
+             }, this.members.set(pK.AX, KK), wK.added.push(pK.AX)), null !== pK.XX && (KK.name = pK.XX), null !== pK.VX || pK.rX.length > 0) {
+             const iK = null === pK.VX ? {} : JSON.parse(pK.VX);
```

#### 11. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53)

```diff
-             for (const bh of xh.XO) delete hh.settings[bh], Bh[bh] = void 0;
+             for (const wK of pK.rX) delete KK.settings[wK], iK[wK] = void 0;
```

#### 12. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55)

```diff
-               playerId: xh.HO,
+               playerId: pK.AX,
```

#### 13. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60)

```diff
-         for (const xh of hh.KO) {
+         for (const pK of KK.QX) {
```

#### 14. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65)

```diff
-             name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
+             name: null !== (iK = KK.name) && void 0 !== iK ? iK : void 0
```

#### 15. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78)

```diff
-         return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
+         return null !== (wK = null === (iK = this.members.get(KK)) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : void 0
```

#### 16. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106) · [Before (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106)

```diff
-     }(0, vh.f)(kh.bb, (hh => {
-       const bh = (0, Oh.c)(kh.bb, hh);
+     }(0, VK.g)(AK.fb, (KK => {
+       const wK = (0, XK.g)(AK.fb, KK);
```

#### 17. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108)

```diff
-       const Bh = bh.WO.some((hh => {
+       const iK = wK.aX.some((KK => {
```

#### 18. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L110-L111)

```diff
-             HO: bh,
-             tO: Bh
+             AX: wK,
+             XX: iK
```

#### 19. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L131)

```diff
-         xh.e.replaceAll(hh)
+         pK.b.replaceAll(KK)
```

#### 20. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L137-L138) · [Before (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L137-L138)

```diff
-     })), (0, vh.f)(kh.N, (hh => {
-       const bh = (0, Oh.c)(kh.N, hh);
+     })), (0, VK.g)(AK.S, (KK => {
+       const wK = (0, XK.g)(AK.S, KK);
```

#### 21. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L141-L143` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L141-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L141-L143) · [Before (L141-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L141-L143)

```diff
-             ZV: hh,
-             RV: Bh,
-             nV: xh
+             Ka: KK,
+             wa: iK,
+             ia: pK
```

#### 22. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L154-L155) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L154-L155)

```diff
-     })), (0, vh.d)((() => {
-       Zh.clear(), Rh = {}, xh.e.clear(), Th({
+     })), (0, VK.c)((() => {
+       rK.clear(), QK = {}, pK.b.clear(), sK({
```

#### 23. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/playerCountDebug.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/playerCountDebug.js#L159)

```diff
-     })), (0, vh.e)((() => {
+     })), (0, VK.f)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (219 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 1. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L4)

```diff
-   8110: (hh, bh, Bh) => {
+   8316: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L6)

```diff
-       e: () => nh
+       d: () => WK
```

#### 3. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L8-L11)

```diff
-     var xh = Bh(19),
-       Vh = Bh(23),
-       kh = Bh(1578),
-       Oh = Bh(2275);
+     var pK = iK(26),
+       aK = iK(29),
+       AK = iK(1610),
+       XK = iK(2373);
```

#### 4. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === xh.d.get("gameState") && (0, kh.E)()
+       return "visible" === document.visibilityState && "inGame" === pK.e.get("gameState") && (0, AK.z)()
```

#### 5. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L20)

```diff
-       (0, Oh.o)() || function(hh, bh, Bh) {
+       (0, XK.r)() || function(KK, wK, iK) {
```

#### 6. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L27)

```diff
-           hh(`saved for the player after ${vh/1e3} s of play`), (0, Oh.G)(), Vh.i.OW("chat", {
+           KK(`saved for the player after ${VK/1e3} s of play`), (0, XK.E)(), aK.m.OU("chat", {
```

#### 7. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L39)

```diff
-   8104: (hh, bh, Bh) => {
+   8313: (KK, wK, iK) => {
```

#### 8. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L46-L48` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48) · [Before (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48)

```diff
-     var xh = Bh(2329),
-       Vh = Bh(8110),
-       kh = Bh(2275);
+     var pK = iK(2434),
+       aK = iK(8316),
+       AK = iK(2373);
```

#### 9. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L68-L69) · [Before (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L68-L69)

```diff
-         return bh + (1 === (22 >>> hh & 1) ? 4 - Bh : Bh) & 3
-       }(Vh, Zh(xh), bh), Oh = Vh >>> 1, [Th, Hh] = Rh(Bh), th = 1 === kh || 2 === kh ? Th : 0, fh = kh >= 2 ? Hh : 0, Xh = [63 & Bh, Bh >>> 6 & 63, Bh >>> 12 & 63], Kh = [...Xh];
+         return wK + (1 === (22 >>> KK & 1) ? 4 - iK : iK) & 3
+       }(aK, rK(pK), wK), XK = aK >>> 1, [sK, jK] = QK(iK), tK = 1 === AK || 2 === AK ? sK : 0, RK = AK >= 2 ? jK : 0, cK = [63 & iK, iK >>> 6 & 63, iK >>> 12 & 63], PK = [...cK];
```

#### 10. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L83)

```diff
-             xh[Zh] = Bh[Zh] + (xh[Zh] > Bh[Zh] ? vh : Oh)
+             pK[rK] = iK[rK] + (pK[rK] > iK[rK] ? VK : XK)
```

#### 11. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L85)

```diff
-           if (hh >>> 22 & 1) xh[bh >>> 1] += 0 === (1 & bh) ? nh : -nh;
+           if (KK >>> 22 & 1) pK[wK >>> 1] += 0 === (1 & wK) ? WK : -WK;
```

#### 12. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L88)

```diff
-             xh[bh] = Bh[bh] + (xh[bh] > Bh[bh] ? Wh : oh)
+             pK[wK] = iK[wK] + (pK[wK] > iK[wK] ? vK : UK)
```

#### 13. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L112)

```diff
-         kh.push(Oh === bh ? `[${Bh}]` : Bh)
+         AK.push(XK === wK ? `[${iK}]` : iK)
```

#### 14. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L116)

```diff
-     var Kh = Bh(8114);
+     var PK = iK(8323);
```

#### 15. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L119)

```diff
-         this.print = hh, this.now = bh, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.ZW = [], this.dropped = 0
+         this.print = KK, this.now = wK, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.fU = [], this.dropped = 0
```

#### 16. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L124)

```diff
-         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${hh} (the last line here: the rest go to bloxdDebug.save())` : hh)
+         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${KK} (the last line here: the rest go to bloxdDebug.save())` : KK)
```

#### 17. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L130) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L130)

```diff
-         this.ZW.push(`${new Date(Date.now()).toISOString()} ${hh}`), this.ZW.length > 2e4 && (this.ZW.shift(), this.dropped++)
+         this.fU.push(`${new Date(Date.now()).toISOString()} ${KK}`), this.fU.length > 2e4 && (this.fU.shift(), this.dropped++)
```

#### 18. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L133)

```diff
-         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.ZW].join("\n")
+         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.fU].join("\n")
```

#### 19. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L141) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L141)

```diff
-           (0, kh.h)("render", hh)
+           (0, AK.l)("render", KK)
```

#### 20. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L143)

```diff
-         (0, kh.f)("render", (() => hh.dump())), wh = hh
+         (0, AK.h)("render", (() => KK.dump())), YK = KK
```

#### 21. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L158)

```diff
-       return hh.length <= bh ? hh : `${hh.slice(0,bh)}... (${hh.length-bh} more characters)`
+       return KK.length <= wK ? KK : `${KK.slice(0,wK)}... (${KK.length-wK} more characters)`
```

#### 22. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L162) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L162)

```diff
-       const Oh = Kh.H.pendingCheck;
+       const XK = PK.P.pendingCheck;
```

#### 23. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L169)

```diff
-           eW: Vh,
+           bv: aK,
```

#### 24. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L180)

```diff
-             xh = Math.min(16, hh.getParameter(Kh.j.MAX_VERTEX_ATTRIBS));
+             pK = Math.min(16, KK.getParameter(PK.f.MAX_VERTEX_ATTRIBS));
```

#### 25. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L182-L189` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L182-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L182-L189) · [Before (L182-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L182-L189)

```diff
-             if (!hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
-             const xh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
-               kh = hh.getVertexAttribOffset(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_POINTER),
-               Oh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_STRIDE),
-               vh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_SIZE),
-               Zh = hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_TYPE),
-               Rh = "VERTEX_ATTRIB_ARRAY_INTEGER" in hh && hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_INTEGER),
-               nh = "VERTEX_ATTRIB_ARRAY_DIVISOR" in hh ? hh.getVertexAttrib(Vh, Kh.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
+             if (!KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
+             const pK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
+               AK = KK.getVertexAttribOffset(aK, PK.f.VERTEX_ATTRIB_ARRAY_POINTER),
+               XK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_STRIDE),
+               VK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_SIZE),
+               rK = KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_TYPE),
+               QK = "VERTEX_ATTRIB_ARRAY_INTEGER" in KK && KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_INTEGER),
+               WK = "VERTEX_ATTRIB_ARRAY_DIVISOR" in KK ? KK.getVertexAttrib(aK, PK.f.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
```

#### 26. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L194)

```diff
-             }), bh.push(`@${Vh} buf#${(0,Kh.I)(xh)} +${kh} stride ${Oh} ${vh}x0x${Zh.toString(16)}${Rh?" int":""} div ${nh}`)
+             }), wK.push(`@${aK} buf#${(0,PK.Q)(pK)} +${AK} stride ${XK} ${VK}x0x${rK.toString(16)}${QK?" int":""} div ${WK}`)
```

#### 27. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L206-L208` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L206-L208) · [Before (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L206-L208)

```diff
-             const xh = bh.get(Kh.c),
-               Vh = hh.getVertexAttrib(Kh.c, Kh.j.CURRENT_VERTEX_ATTRIB),
-               kh = xh ? `+${xh.offset}` : Vh ? Array.from(Vh).slice(0, 3).join(",") : "?";
+             const pK = wK.get(PK.b),
+               aK = KK.getVertexAttrib(PK.b, PK.f.CURRENT_VERTEX_ATTRIB),
+               AK = pK ? `+${pK.offset}` : aK ? Array.from(aK).slice(0, 3).join(",") : "?";
```

#### 28. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L216) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L216)

```diff
-           for (const hh of [Kh.A, Kh.o]) {
+           for (const KK of [PK.J, PK.n]) {
```

#### 29. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L224) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L224)

```diff
-             const vh = xh.get(Kh.A),
+             const VK = pK.get(PK.J),
```

#### 30. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L226-L227) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L226-L227)

```diff
-             if (void 0 === Zh && Oh.parts.size >= Kh.p) return;
-             const Rh = Math.min(Vh, Kh.w, Kh.s - (null !== Zh && void 0 !== Zh ? Zh : 0));
+             if (void 0 === rK && XK.parts.size >= PK.r) return;
+             const QK = Math.min(aK, PK.D, PK.v - (null !== rK && void 0 !== rK ? rK : 0));
```

#### 31. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L238) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L238)

```diff
-                     Kh.H.inProbe = !0;
+                     PK.P.inProbe = !0;
```

#### 32. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L243) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L243)

```diff
-                       Kh.H.inProbe = !1
+                       PK.P.inProbe = !1
```

#### 33. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L248) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L248)

```diff
-                     hh.drawArraysInstanced(Kh.j.POINTS, 0, 1, bh)
+                     KK.drawArraysInstanced(PK.f.POINTS, 0, 1, wK)
```

#### 34. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L254) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L254)

```diff
-               hh.drawArraysInstanced(Kh.j.POINTS, 0, 4, Rh)
+               KK.drawArraysInstanced(PK.f.POINTS, 0, 4, QK)
```

#### 35. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L257) · [Before (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L257)

```diff
-             Oh.parts.set(kh, (null !== Zh && void 0 !== Zh ? Zh : 0) + Rh);
+             XK.parts.set(AK, (null !== rK && void 0 !== rK ? rK : 0) + QK);
```

#### 36. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L262)

```diff
-               Hh && (Oh.fed.records++, Bh.some(((hh, Bh) => hh !== bh[Bh])) && (Oh.fed.differing++, Oh.fed.first.length < 8 && Oh.fed.first.push(`part ${kh} instance ${fh}: fed ${Bh.map(ch).join(" ")} buffer ${bh.map(ch).join(" ")}`)));
+               jK && (XK.fed.records++, iK.some(((KK, iK) => KK !== wK[iK])) && (XK.fed.differing++, XK.fed.first.length < 8 && XK.fed.first.push(`part ${AK} instance ${RK}: fed ${iK.map(ZK).join(" ")} buffer ${wK.map(ZK).join(" ")}`)));
```

#### 37. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L282)

```diff
-             if (kh.parts.size >= Kh.p) return;
+             if (AK.parts.size >= PK.r) return;
```

#### 38. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L285)

```diff
-             let vh = 6 * Kh.s;
+             let VK = 6 * PK.v;
```

#### 39. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L288) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L288)

```diff
-               const hh = Math.min(Hh, vh, Math.max(6, 6 * Math.floor(Kh.s / Vh.length)));
+               const KK = Math.min(jK, VK, Math.max(6, 6 * Math.floor(PK.v / aK.length)));
```

#### 40. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L296)

```diff
-                 for (const [bh, Bh] of Zh) hh.drawArrays(Kh.j.POINTS, bh, Bh)
+                 for (const [wK, iK] of rK) KK.drawArrays(PK.f.POINTS, wK, iK)
```

#### 41. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L303)

```diff
-                 Vh = sh(hh, xh, Kh.h, bh, Bh);
+                 aK = eK(KK, pK, PK.e, wK, iK);
```

#### 42. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L308) · [Before (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L308)

```diff
-                 kh.parts.set(Vh[Bh + 3], (null !== (Wh = kh.parts.get(Vh[Bh + 3])) && void 0 !== Wh ? Wh : 0) + (hh % 6 === 0 ? 1 : 0)), kh.vertices.push({
+                 AK.parts.set(aK[iK + 3], (null !== (vK = AK.parts.get(aK[iK + 3])) && void 0 !== vK ? vK : 0) + (KK % 6 === 0 ? 1 : 0)), AK.vertices.push({
```

#### 43. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L310) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L310)

```diff
-                   slot: Kh.g[hh % 6],
+                   slot: PK.d[KK % 6],
```

#### 44. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L319)

```diff
-         Ch(`decode probe failed on program ${(0,Kh.Q)(Bh)}: ${String(nh)}`)
+         gK(`decode probe failed on program ${(0,PK.W)(iK)}: ${String(WK)}`)
```

#### 45. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L325) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L325)

```diff
-       Bh.probe = null, Kh.H.inProbe = !0;
+       iK.probe = null, PK.P.inProbe = !0;
```

#### 46. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L328) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L328)

```diff
-           return ph(hh, (0, Kh.M)(bh.vertex), bh.fragment, Kh.t, `program ${(0,Kh.Q)(bh)}'s twin`)
+           return NK(KK, (0, PK.V)(wK.vertex), wK.fragment, PK.z, `program ${(0,PK.W)(wK)}'s twin`)
```

#### 47. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L331) · [Before (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L331)

```diff
-         Kh.H.inProbe = !1
+         PK.P.inProbe = !1
```

#### 48. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L337)

```diff
-       const kh = [hh.createShader(Kh.j.VERTEX_SHADER), hh.createShader(Kh.j.FRAGMENT_SHADER)],
+       const AK = [KK.createShader(PK.f.VERTEX_SHADER), KK.createShader(PK.f.FRAGMENT_SHADER)],
```

#### 49. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L342) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L342)

```diff
-       hh.transformFeedbackVaryings(Oh, [xh], Kh.j.INTERLEAVED_ATTRIBS), hh.linkProgram(Oh);
+       KK.transformFeedbackVaryings(XK, [pK], PK.f.INTERLEAVED_ATTRIBS), KK.linkProgram(XK);
```

#### 50. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L345) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L345)

```diff
-       return hh.getProgramParameter(Oh, Kh.j.LINK_STATUS) ? Oh : (Ch(`decode probe: ${Vh} failed to link: ${Yh(null!==(vh=hh.getProgramInfoLog(Oh))&&void 0!==vh?vh:"",300)}`), hh.deleteProgram(Oh), null)
+       return KK.getProgramParameter(XK, PK.f.LINK_STATUS) ? XK : (gK(`decode probe: ${aK} failed to link: ${LK(null!==(VK=KK.getProgramInfoLog(XK))&&void 0!==VK?VK:"",300)}`), KK.deleteProgram(XK), null)
```

#### 51. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L349) · [Before (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L349)

```diff
-       const xh = hh.getProgramParameter(bh, Kh.j.ACTIVE_UNIFORM_BLOCKS);
+       const pK = KK.getProgramParameter(wK, PK.f.ACTIVE_UNIFORM_BLOCKS);
```

#### 52. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L352-L353) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L352-L353)

```diff
-           Vh = null === xh ? Kh.j.INVALID_INDEX : hh.getUniformBlockIndex(Bh, xh);
-         Vh !== Kh.j.INVALID_INDEX && hh.uniformBlockBinding(Bh, Vh, hh.getActiveUniformBlockParameter(bh, vh, Kh.j.UNIFORM_BLOCK_BINDING))
+           aK = null === pK ? PK.f.INVALID_INDEX : KK.getUniformBlockIndex(iK, pK);
+         aK !== PK.f.INVALID_INDEX && KK.uniformBlockBinding(iK, aK, KK.getActiveUniformBlockParameter(wK, VK, PK.f.UNIFORM_BLOCK_BINDING))
```

#### 53. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L355) · [Before (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L355)

```diff
-       const Vh = hh.getParameter(Kh.j.CURRENT_PROGRAM);
+       const aK = KK.getParameter(PK.f.CURRENT_PROGRAM);
```

#### 54. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L357-L358) · [Before (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L357-L358)

```diff
-       const kh = hh.getProgramParameter(bh, Kh.j.ACTIVE_UNIFORMS),
-         Oh = hh.getActiveUniforms(bh, [...Array(kh).keys()], Kh.j.UNIFORM_BLOCK_INDEX);
+       const AK = KK.getProgramParameter(wK, PK.f.ACTIVE_UNIFORMS),
+         XK = KK.getActiveUniforms(wK, [...Array(AK).keys()], PK.f.UNIFORM_BLOCK_INDEX);
```

#### 55. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L364) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L364)

```diff
-           const Oh = xh.size > 1 ? `${Vh}[${kh}]` : xh.name,
+           const XK = pK.size > 1 ? `${aK}[${AK}]` : pK.name,
```

#### 56. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L376) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L376)

```diff
-         case Kh.j.FLOAT:
+         case PK.f.FLOAT:
```

#### 57. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L378) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L378)

```diff
-         case Kh.j.FLOAT_VEC2:
+         case PK.f.FLOAT_VEC2:
```

#### 58. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L380)

```diff
-         case Kh.j.FLOAT_VEC3:
+         case PK.f.FLOAT_VEC3:
```

#### 59. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L382) · [Before (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L382)

```diff
-         case Kh.j.FLOAT_VEC4:
+         case PK.f.FLOAT_VEC4:
```

#### 60. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L384) · [Before (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L384)

```diff
-         case Kh.j.FLOAT_MAT3:
+         case PK.f.FLOAT_MAT3:
```

#### 61. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L386) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L386)

```diff
-         case Kh.j.FLOAT_MAT4:
+         case PK.f.FLOAT_MAT4:
```

#### 62. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L388) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L388)

```diff
-         case Kh.j.UNSIGNED_INT:
+         case PK.f.UNSIGNED_INT:
```

#### 63. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L390) · [Before (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L390)

```diff
-         case Kh.j.UNSIGNED_INT_VEC2:
+         case PK.f.UNSIGNED_INT_VEC2:
```

#### 64. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L392) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L392)

```diff
-         case Kh.j.UNSIGNED_INT_VEC3:
+         case PK.f.UNSIGNED_INT_VEC3:
```

#### 65. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L394) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L394)

```diff
-         case Kh.j.UNSIGNED_INT_VEC4:
+         case PK.f.UNSIGNED_INT_VEC4:
```

#### 66. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L396) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L396)

```diff
-         case Kh.j.INT_VEC2:
+         case PK.f.INT_VEC2:
```

#### 67. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L398) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L398)

```diff
-         case Kh.j.INT_VEC3:
+         case PK.f.INT_VEC3:
```

#### 68. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L400) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L400)

```diff
-         case Kh.j.INT_VEC4:
+         case PK.f.INT_VEC4:
```

#### 69. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L409-L413` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L409-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L409-L413) · [Before (L409-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L409-L413)

```diff
-       const kh = hh.getParameter(Kh.j.CURRENT_PROGRAM),
-         Oh = hh.getParameter(Kh.j.TRANSFORM_FEEDBACK_BINDING),
-         vh = hh.getParameter(Kh.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
-         Zh = hh.getParameter(Kh.j.COPY_READ_BUFFER_BINDING),
-         Rh = hh.isEnabled(Kh.j.RASTERIZER_DISCARD),
+       const AK = KK.getParameter(PK.f.CURRENT_PROGRAM),
+         XK = KK.getParameter(PK.f.TRANSFORM_FEEDBACK_BINDING),
+         VK = KK.getParameter(PK.f.TRANSFORM_FEEDBACK_BUFFER_BINDING),
+         rK = KK.getParameter(PK.f.COPY_READ_BUFFER_BINDING),
+         QK = KK.isEnabled(PK.f.RASTERIZER_DISCARD),
```

#### 70. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L416) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L416)

```diff
-       Kh.H.inProbe = !0;
+       PK.P.inProbe = !0;
```

#### 71. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L419) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L419)

```diff
-         kh !== Kh.j.NO_ERROR && Ch(`GL error 0x${kh.toString(16)} pending before the decode probe (the renderer's)`), hh.useProgram(bh), hh.bindTransformFeedback(Kh.j.TRANSFORM_FEEDBACK, nh), hh.bindBuffer(Kh.j.TRANSFORM_FEEDBACK_BUFFER, oh), hh.bufferData(Kh.j.TRANSFORM_FEEDBACK … [truncated]
+         AK !== PK.f.NO_ERROR && gK(`GL error 0x${AK.toString(16)} pending before the decode probe (the renderer's)`), KK.useProgram(wK), KK.bindTransformFeedback(PK.f.TRANSFORM_FEEDBACK, WK), KK.bindBuffer(PK.f.TRANSFORM_FEEDBACK_BUFFER, UK), KK.bufferData(PK.f.TRANSFORM_FEEDBACK … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L421) · [Before (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L421)

```diff
-         if (Oh !== Kh.j.NO_ERROR) return Ch(`${Vh}: GL error 0x${Oh.toString(16)} on the feedback draw`), null;
+         if (XK !== PK.f.NO_ERROR) return gK(`${aK}: GL error 0x${XK.toString(16)} on the feedback draw`), null;
```

#### 73. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L423) · [Before (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L423)

```diff
-         return hh.bindBuffer(Kh.j.COPY_READ_BUFFER, oh), hh.getBufferSubData(Kh.j.COPY_READ_BUFFER, 0, vh), vh
+         return KK.bindBuffer(PK.f.COPY_READ_BUFFER, UK), KK.getBufferSubData(PK.f.COPY_READ_BUFFER, 0, VK), VK
```

#### 74. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L425) · [Before (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L425)

```diff
-         Rh || hh.disable(Kh.j.RASTERIZER_DISCARD), hh.bindTransformFeedback(Kh.j.TRANSFORM_FEEDBACK, Oh), hh.bindBuffer(Kh.j.TRANSFORM_FEEDBACK_BUFFER, vh), hh.bindBuffer(Kh.j.COPY_READ_BUFFER, Zh), hh.deleteTransformFeedback(nh), hh.deleteBuffer(oh), hh.useProgram(kh), Kh.H.inPr … [truncated]
+         QK || KK.disable(PK.f.RASTERIZER_DISCARD), KK.bindTransformFeedback(PK.f.TRANSFORM_FEEDBACK, XK), KK.bindBuffer(PK.f.TRANSFORM_FEEDBACK_BUFFER, VK), KK.bindBuffer(PK.f.COPY_READ_BUFFER, rK), KK.deleteTransformFeedback(WK), KK.deleteBuffer(UK), KK.useProgram(AK), PK.P.inPr … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L430) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L430)

```diff
-       const Vh = hh.getParameter(Kh.j.COPY_READ_BUFFER_BINDING),
+       const aK = KK.getParameter(PK.f.COPY_READ_BUFFER_BINDING),
```

#### 76. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L432) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L432)

```diff
-       return hh.bindBuffer(Kh.j.COPY_READ_BUFFER, bh), hh.getBufferSubData(Kh.j.COPY_READ_BUFFER, Bh, kh), hh.bindBuffer(Kh.j.COPY_READ_BUFFER, Vh), kh
+       return KK.bindBuffer(PK.f.COPY_READ_BUFFER, wK), KK.getBufferSubData(PK.f.COPY_READ_BUFFER, iK, AK), KK.bindBuffer(PK.f.COPY_READ_BUFFER, aK), AK
```

#### 77. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L434) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L434)

```diff
-     const ah = `#version 300 es\nlayout(location = ${Kh.A}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
+     const MK = `#version 300 es\nlayout(location = ${PK.J}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
```

#### 78. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L439-L440) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L439-L440)

```diff
-       const xh = hh.getProgramParameter(bh, Kh.j.ACTIVE_UNIFORMS),
-         Vh = hh.getParameter(Kh.j.ACTIVE_TEXTURE);
+       const pK = KK.getProgramParameter(wK, PK.f.ACTIVE_UNIFORMS),
+         aK = KK.getParameter(PK.f.ACTIVE_TEXTURE);
```

#### 79. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L444)

```diff
-           if ((null === xh || void 0 === xh ? void 0 : xh.type) !== Kh.j.UNSIGNED_INT_SAMPLER_2D) continue;
+           if ((null === pK || void 0 === pK ? void 0 : pK.type) !== PK.f.UNSIGNED_INT_SAMPLER_2D) continue;
```

#### 80. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L448-L450` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L448-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L448-L450) · [Before (L448-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L448-L450)

```diff
-           hh.activeTexture(Kh.j.TEXTURE0 + Oh);
-           const vh = hh.getParameter(Kh.j.TEXTURE_BINDING_2D);
-           if (vh && Kh.D.get(vh) === Bh) return vh
+           KK.activeTexture(PK.f.TEXTURE0 + XK);
+           const VK = KK.getParameter(PK.f.TEXTURE_BINDING_2D);
+           if (VK && PK.M.get(VK) === iK) return VK
```

#### 81. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L460) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L460)

```diff
-         Oh = hh.getParameter(Kh.j.READ_FRAMEBUFFER_BINDING),
+         XK = KK.getParameter(PK.f.READ_FRAMEBUFFER_BINDING),
```

#### 82. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L462) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L462)

```diff
-       hh.bindFramebuffer(Kh.j.READ_FRAMEBUFFER, vh), hh.framebufferTexture2D(Kh.j.READ_FRAMEBUFFER, Kh.j.COLOR_ATTACHMENT0, Kh.j.TEXTURE_2D, bh, 0);
+       KK.bindFramebuffer(PK.f.READ_FRAMEBUFFER, VK), KK.framebufferTexture2D(PK.f.READ_FRAMEBUFFER, PK.f.COLOR_ATTACHMENT0, PK.f.TEXTURE_2D, wK, 0);
```

#### 83. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L469) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L469)

```diff
-           hh.readPixels(vh, Math.floor(Oh / Bh), Zh, 1, Kh.j.RGBA_INTEGER, Kh.j.UNSIGNED_INT, kh.subarray(4 * bh, 4 * (bh + Zh))), bh += Zh
+           KK.readPixels(VK, Math.floor(XK / iK), rK, 1, PK.f.RGBA_INTEGER, PK.f.UNSIGNED_INT, AK.subarray(4 * wK, 4 * (wK + rK))), wK += rK
```

#### 84. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L472) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L472)

```diff
-         hh.bindFramebuffer(Kh.j.READ_FRAMEBUFFER, Oh), hh.deleteFramebuffer(vh)
+         KK.bindFramebuffer(PK.f.READ_FRAMEBUFFER, XK), KK.deleteFramebuffer(VK)
```

#### 85. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L480) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L480)

```diff
-       for (let Zh = 0; Zh < bh.bytes.length; Zh += Kh.m) {
+       for (let rK = 0; rK < wK.bytes.length; rK += PK.j) {
```

#### 86. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L482) · [Before (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L482)

```diff
-         const hh = Math.min(Zh + Kh.m, bh.bytes.length);
+         const KK = Math.min(rK + PK.j, wK.bytes.length);
```

#### 87. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L485) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L485)

```diff
-       const kh = `${hh} ${bh.bytes.length} B cpu ${fh(bh.bytes).toString(16)} gpu ${fh(Bh).toString(16)}, ${Vh}/${xh} blocks differ${bh.missed?`, ${bh.missed} GPU-side writes uncopied`:""}`;
+       const AK = `${KK} ${wK.bytes.length} B cpu ${RK(wK.bytes).toString(16)} gpu ${RK(iK).toString(16)}, ${aK}/${pK} blocks differ${wK.missed?`, ${wK.missed} GPU-side writes uncopied`:""}`;
```

#### 88. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L501) · [Before (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L501)

```diff
-       return ih([`${kh}: ${Oh} bytes differ`, ...vh.map((hh => `  +${hh}: cpu ${Xh(bh.bytes,hh)} | gpu ${Xh(Bh,hh)}`))].join("\n")), `${kh}: ${Oh} bytes differ, first at ${vh.join(", ")} (context in the saved file)`
+       return IK([`${AK}: ${XK} bytes differ`, ...VK.map((KK => `  +${KK}: cpu ${cK(wK.bytes,KK)} | gpu ${cK(iK,KK)}`))].join("\n")), `${AK}: ${XK} bytes differ, first at ${VK.join(", ")} (context in the saved file)`
```

#### 89. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L505) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L505)

```diff
-       if (0 === hh.vertices.length) return void Ch(`decode probe (${hh.reason}): no terrain draw probed (${hh.draws.length} seen)`);
+       if (0 === KK.vertices.length) return void gK(`decode probe (${KK.reason}): no terrain draw probed (${KK.draws.length} seen)`);
```

#### 90. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L545)

```diff
-               Bh.byBand[Rh] = (null !== (Vh = Bh.byBand[Rh]) && void 0 !== Vh ? Vh : 0) + 1, Bh.first.length < th && Bh.first.push({
+               iK.byBand[QK] = (null !== (aK = iK.byBand[QK]) && void 0 !== aK ? aK : 0) + 1, iK.first.length < tK && iK.first.push({
```

#### 91. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L553) · [Before (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L553)

```diff
-         Bh = bh.byDirection.map(((hh, bh) => hh ? `${Oh[bh]} ${hh}` : "")).filter(Boolean).join(" "),
+         iK = wK.byDirection.map(((KK, wK) => KK ? `${XK[wK]} ${KK}` : "")).filter(Boolean).join(" "),
```

#### 92. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L556) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L556)

```diff
-           return `${bh}: ${Bh}`
+           return `${wK}: ${iK}`
```

#### 93. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L558-L560` → after: `L558-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L558-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L558-L560) · [Before (L558-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L558-L560)

```diff
-       if (Ch(`decode probe (${hh.reason}): ${bh.mismatches}/${bh.vertices} vertices differ from the CPU decode over ${hh.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (bh.mismatches ? ` by direction [${Bh}] diagonal [0: ${bh … [truncated]
-         Ch(`decode probe input: ${hh.fed.differing}/${hh.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (hh.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (hh.fed.fa … [truncated]
-         for (const bh of hh.fed.first) Ch(`  ${bh}`)
+       if (gK(`decode probe (${KK.reason}): ${wK.mismatches}/${wK.vertices} vertices differ from the CPU decode over ${KK.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (wK.mismatches ? ` by direction [${iK}] diagonal [0: ${wK … [truncated]
+         gK(`decode probe input: ${KK.fed.differing}/${KK.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (KK.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (KK.fed.fa … [truncated]
+         for (const wK of KK.fed.first) gK(`  ${wK}`)
```

#### 94. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L564)

```diff
-         Ch(`  mismatch part ${Vh.group} r0 ${hh.toString(16)} r1 ${bh.toString(16)} r2 ${Bh.toString(16)} slot ${Vh.slot} (${Oh[vh(Bh)]}): expected ${Vh.expected.map(Dh).join(",")} gpu ${Vh.gpu.map(Dh).join(",")}`)
+         gK(`  mismatch part ${aK.group} r0 ${KK.toString(16)} r1 ${wK.toString(16)} r2 ${iK.toString(16)} slot ${aK.slot} (${XK[VK(iK)]}): expected ${aK.expected.map(xK).join(",")} gpu ${aK.gpu.map(xK).join(",")}`)
```

#### 95. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L566)

```diff
-       ih(`decode probe translations: ${[...bh.translations].map((hh=>{let[bh,Bh]=hh;return`${bh}: ${Bh.map(Dh).join(",")}`})).join("; ")}`)
+       IK(`decode probe translations: ${[...wK.translations].map((KK=>{let[wK,iK]=KK;return`${wK}: ${iK.map(xK).join(",")}`})).join("; ")}`)
```

#### 96. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L578) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L578)

```diff
-       return null !== Kh.H.pendingCheck ? Promise.resolve() : new Promise((bh => {
+       return null !== PK.P.pendingCheck ? Promise.resolve() : new Promise((wK => {
```

#### 97. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L594) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L594)

```diff
-         Kh.H.pendingCheck = xh;
+         PK.P.pendingCheck = pK;
```

#### 98. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L596) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L596)

```diff
-             Kh.H.pendingCheck = null;
+             PK.P.pendingCheck = null;
```

#### 99. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L599) · [Before (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L599)

```diff
-                 Ch(`draw ranges (${hh.reason}): ${hh.terrainDraws} terrain draws in the frame, the first ${hh.draws.length} here`);
+                 gK(`draw ranges (${KK.reason}): ${KK.terrainDraws} terrain draws in the frame, the first ${KK.draws.length} here`);
```

#### 100. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L601) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L601)

```diff
-                   const hh = bh.eW.slice(0, 8).map((hh => {
+                   const KK = wK.bv.slice(0, 8).map((KK => {
```

#### 101. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L603)

```diff
-                       return `${bh}+${Bh}`
+                       return `${wK}+${iK}`
```

#### 102. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L605-L606` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L605-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L605-L606) · [Before (L605-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L605-L606)

```diff
-                     Bh = bh.eW.length > 8 ? ` (+${bh.eW.length-8} ranges)` : "";
-                   Ch(`  ${(0,Kh.Q)(bh.program)} ${bh.program.terrain} ${bh.call} ${hh}${Bh} x${bh.instances}${bh.group>=0?` part ${bh.group} chunk ${bh.chunk}`:""} | ${bh.attributes.join(" | ")}`)
+                     iK = wK.bv.length > 8 ? ` (+${wK.bv.length-8} ranges)` : "";
+                   gK(`  ${(0,PK.W)(wK.program)} ${wK.program.terrain} ${wK.call} ${KK}${iK} x${wK.instances}${wK.group>=0?` part ${wK.group} chunk ${wK.chunk}`:""} | ${wK.attributes.join(" | ")}`)
```

#### 103. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L622) · [Before (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L622)

```diff
-                   const hh = Kh.S.get(xh);
+                   const KK = PK.Z.get(pK);
```

#### 104. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L624)

```diff
-                     bh.push(`${Vh.kind}#${(0,Kh.I)(xh)}: no CPU copy (${Kh.H.uncopied} pages over the copy budget)`);
+                     wK.push(`${aK.kind}#${(0,PK.Q)(pK)}: no CPU copy (${PK.P.uncopied} pages over the copy budget)`);
```

#### 105. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L628) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L628)

```diff
-                     bh.push(qh(`buf#${hh.id}`, hh, Sh(kh, Vh.buffer, 0, hh.bytes.length)));
+                     wK.push(oK(`buf#${KK.id}`, KK, JK(AK, aK.buffer, 0, KK.bytes.length)));
```

#### 106. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L633) · [Before (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L633)

```diff
-                   bh.push(qh(`tex#${hh.id} (${16===hh.texelBytes?"records":"light"})`, hh, Oh))
+                   wK.push(oK(`tex#${KK.id} (${16===KK.texelBytes?"records":"light"})`, KK, XK))
```

#### 107. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L635) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L635)

```diff
-                 for (const xh of bh) Ch(`page readback ${xh}`)
+                 for (const pK of wK) gK(`page readback ${pK}`)
```

#### 108. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L638)

```diff
-               Ch(`check failed: ${String(hh)}`)
+               gK(`check failed: ${String(KK)}`)
```

#### 109. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L651) · [Before (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L651)

```diff
-     var eh = Bh(8122);
+     var zK = iK(8330);
```

#### 110. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L687)

```diff
-         kh = Bh ? Bh * xh : hh.byteLength - bh * xh;
+         AK = iK ? iK * pK : KK.byteLength - wK * pK;
```

#### 111. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L694-L707` → after: `L694-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L694-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L694-L707) · [Before (L694-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L694-L707)

```diff
-           case Kh.j.ARRAY_BUFFER:
-             return Kh.j.ARRAY_BUFFER_BINDING;
-           case Kh.j.ELEMENT_ARRAY_BUFFER:
-             return Kh.j.ELEMENT_ARRAY_BUFFER_BINDING;
-           case Kh.j.COPY_READ_BUFFER:
-             return Kh.j.COPY_READ_BUFFER_BINDING;
-           case Kh.j.COPY_WRITE_BUFFER:
-             return Kh.j.COPY_WRITE_BUFFER_BINDING;
-           case Kh.j.UNIFORM_BUFFER:
-             return Kh.j.UNIFORM_BUFFER_BINDING;
-           case Kh.j.PIXEL_UNPACK_BUFFER:
-             return Kh.j.PIXEL_UNPACK_BUFFER_BINDING;
-           case Kh.j.TRANSFORM_FEEDBACK_BUFFER:
-             return Kh.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
+           case PK.f.ARRAY_BUFFER:
+             return PK.f.ARRAY_BUFFER_BINDING;
+           case PK.f.ELEMENT_ARRAY_BUFFER:
+             return PK.f.ELEMENT_ARRAY_BUFFER_BINDING;
+           case PK.f.COPY_READ_BUFFER:
+             return PK.f.COPY_READ_BUFFER_BINDING;
+           case PK.f.COPY_WRITE_BUFFER:
+             return PK.f.COPY_WRITE_BUFFER_BINDING;
+           case PK.f.UNIFORM_BUFFER:
+             return PK.f.UNIFORM_BUFFER_BINDING;
+           case PK.f.PIXEL_UNPACK_BUFFER:
+             return PK.f.PIXEL_UNPACK_BUFFER_BINDING;
+           case PK.f.TRANSFORM_FEEDBACK_BUFFER:
+             return PK.f.TRANSFORM_FEEDBACK_BUFFER_BINDING;
```

#### 112. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L716-L717` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L716-L717) · [Before (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L716-L717)

```diff
-       const bh = Kh.S.get(hh);
-       bh && (Kh.H.shadowBytes -= bh.bytes.length, Kh.S.delete(hh))
+       const wK = PK.Z.get(KK);
+       wK && (PK.P.shadowBytes -= wK.bytes.length, PK.Z.delete(KK))
```

#### 113. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L724-L725` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L724-L725) · [Before (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L724-L725)

```diff
-       bb(hh), Kh.H.shadowBytes + bh > Kh.C ? Kh.H.uncopied++ : (Kh.H.shadowBytes += bh, Kh.S.set(hh, {
-         id: (0, Kh.I)(hh),
+       ww(KK), PK.P.shadowBytes + wK > PK.L ? PK.P.uncopied++ : (PK.P.shadowBytes += wK, PK.Z.set(KK, {
+         id: (0, PK.Q)(KK),
```

#### 114. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L737) · [Before (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L737)

```diff
-         return Bh[0] && bb(Bh[0]), (0, eh.g)(hh, this, Bh)
+         return iK[0] && ww(iK[0]), (0, zK.h)(KK, this, iK)
```

#### 115. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L741) · [Before (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L741)

```diff
-         return Bh[0] && "string" === typeof Bh[1] && yh.set(Bh[0], Bh[1]), (0, eh.g)(hh, this, Bh)
+         return iK[0] && "string" === typeof iK[1] && mK.set(iK[0], iK[1]), (0, zK.h)(KK, this, iK)
```

#### 116. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L745-L746` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L745-L746) · [Before (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L745-L746)

```diff
-           Oh = null !== (bh = Ph.get(kh)) && void 0 !== bh ? bh : [];
-         return Oh.push(xh[1]), Ph.set(kh, Oh), (0, eh.g)(hh, this, xh)
+           XK = null !== (wK = TK.get(AK)) && void 0 !== wK ? wK : [];
+         return XK.push(pK[1]), TK.set(AK, XK), (0, zK.h)(KK, this, pK)
```

#### 117. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L749-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L749-L750) · [Before (L749-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L749-L750)

```diff
-         const Vh = (0, eh.g)(hh, this, Bh);
-         return Kh.H.inProbe || function(hh, bh) {
+         const aK = (0, zK.h)(KK, this, iK);
+         return PK.P.inProbe || function(KK, wK) {
```

#### 118. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L756) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L756)

```diff
-               Uh.lost < eh.e && (Uh.lost++, Ch(`${bh}${"statusMessage"in hh?`: ${String(hh.statusMessage)}`:""}`))
+               EK.lost < zK.b && (EK.lost++, gK(`${wK}${"statusMessage"in KK?`: ${String(KK.statusMessage)}`:""}`))
```

#### 119. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L759-L760` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L759-L760) · [Before (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L759-L760)

```diff
-           Kh.H.context ??= hh;
-           const kh = null !== (Bh = Ph.get(bh)) && void 0 !== Bh ? Bh : [];
+           PK.P.context ??= KK;
+           const AK = null !== (iK = TK.get(wK)) && void 0 !== iK ? iK : [];
```

#### 120. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L765-L766` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L765-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L765-L766) · [Before (L765-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L765-L766)

```diff
-             const hh = null !== (Zh = yh.get(nh)) && void 0 !== Zh ? Zh : "";
-             /\bgl_Position\b/.test(hh) ? Oh = hh : vh = hh
+             const KK = null !== (rK = mK.get(WK)) && void 0 !== rK ? rK : "";
+             /\bgl_Position\b/.test(KK) ? XK = KK : VK = KK
```

#### 121. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L769-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770) · [Before (L769-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L769-L770)

```diff
-             id: (0, Kh.I)(bh),
-             name: null !== (xh = null === (Vh = Kh.y.exec(Oh)) || void 0 === Vh ? void 0 : Vh[1]) && void 0 !== xh ? xh : null,
+             id: (0, PK.Q)(wK),
+             name: null !== (pK = null === (aK = PK.G.exec(XK)) || void 0 === aK ? void 0 : aK[1]) && void 0 !== pK ? pK : null,
```

#### 122. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L778) · [Before (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L778)

```diff
-           if (rh.set(bh, Rh), Kh.K.push([bh, Rh]), null !== Rh.terrain) {
+           if (GK.set(wK, QK), PK.U.push([wK, QK]), null !== QK.terrain) {
```

#### 123. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L781) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L781)

```diff
-               return null !== (Bh = hh.getShaderInfoLog(bh)) && void 0 !== Bh ? Bh : ""
+               return null !== (iK = KK.getShaderInfoLog(wK)) && void 0 !== iK ? iK : ""
```

#### 124. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L783) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L783)

```diff
-             bh.length > 0 && ih(`program ${(0,Kh.Q)(Rh)} (${Rh.terrain}) shader logs:\n${Yh(bh.join("\n"))}`)
+             wK.length > 0 && IK(`program ${(0,PK.W)(QK)} (${QK.terrain}) shader logs:\n${LK(wK.join("\n"))}`)
```

#### 125. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L788-L789` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L788-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L788-L789) · [Before (L788-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L788-L789)

```diff
-         const Vh = (0, eh.g)(hh, this, Bh);
-         if (!Kh.H.inProbe) {
+         const aK = (0, zK.h)(KK, this, iK);
+         if (!PK.P.inProbe) {
```

#### 126. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L793) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L793)

```diff
-             const bh = "number" === typeof Bh[1] ? null : uh(Bh[1], null !== (kh = Bh[3]) && void 0 !== kh ? kh : 0, null !== (Oh = Bh[4]) && void 0 !== Oh ? Oh : 0);
+             const wK = "number" === typeof iK[1] ? null : BK(iK[1], null !== (AK = iK[3]) && void 0 !== AK ? AK : 0, null !== (XK = iK[4]) && void 0 !== XK ? XK : 0);
```

#### 127. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L795) · [Before (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L795)

```diff
-             if (Bb(hh, "number" === typeof Bh[1] ? Bh[1] : null !== (vh = null === bh || void 0 === bh ? void 0 : bh.length) && void 0 !== vh ? vh : 0), bh) null === (Zh = Kh.S.get(hh)) || void 0 === Zh || Zh.bytes.set(bh)
+             if (iw(KK, "number" === typeof iK[1] ? iK[1] : null !== (VK = null === wK || void 0 === wK ? void 0 : wK.length) && void 0 !== VK ? VK : 0), wK) null === (rK = PK.Z.get(KK)) || void 0 === rK || rK.bytes.set(wK)
```

#### 128. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L801-L802` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L801-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L801-L802) · [Before (L801-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L801-L802)

```diff
-         const Vh = (0, eh.g)(hh, this, Bh);
-         if (!Kh.H.inProbe) {
+         const aK = (0, zK.h)(KK, this, iK);
+         if (!PK.P.inProbe) {
```

#### 129. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L805-L806` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L805-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L805-L806) · [Before (L805-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L805-L806)

```diff
-             bh = hh ? Kh.S.get(hh) : void 0,
-             xh = uh(Bh[2], null !== (kh = Bh[3]) && void 0 !== kh ? kh : 0, null !== (Oh = Bh[4]) && void 0 !== Oh ? Oh : 0);
+             wK = KK ? PK.Z.get(KK) : void 0,
+             pK = BK(iK[2], null !== (AK = iK[3]) && void 0 !== AK ? AK : 0, null !== (XK = iK[4]) && void 0 !== XK ? XK : 0);
```

#### 130. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L815-L817` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L815-L817) · [Before (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L815-L817)

```diff
-         const Vh = (0, eh.g)(hh, this, Bh);
-         if (!Kh.H.inProbe) {
-           const [hh, bh, xh, Vh, kh] = Bh, Oh = hb(this, hh), vh = hb(this, bh), Zh = Oh ? Kh.S.get(Oh) : void 0, Rh = vh ? Kh.S.get(vh) : void 0;
+         const aK = (0, zK.h)(KK, this, iK);
+         if (!PK.P.inProbe) {
+           const [KK, wK, pK, aK, AK] = iK, XK = Kw(this, KK), VK = Kw(this, wK), rK = XK ? PK.Z.get(XK) : void 0, QK = VK ? PK.Z.get(VK) : void 0;
```

#### 131. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L823) · [Before (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L823)

```diff
-         const Vh = (0, eh.g)(hh, this, Bh),
+         const aK = (0, zK.h)(KK, this, iK),
```

#### 132. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L825-L828` → after: `L825-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L825-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L825-L828) · [Before (L825-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L825-L828)

```diff
-         if (!Kh.H.inProbe && (kh === Kh.j.RGBA32UI || kh === Kh.j.RGBA16UI)) {
-           const hh = this.getParameter(Kh.j.TEXTURE_BINDING_2D),
-             bh = kh === Kh.j.RGBA32UI ? 16 : 8;
-           hh && (Kh.D.set(hh, bh), Bb(hh, Oh * vh * bh, Oh, vh, bh))
+         if (!PK.P.inProbe && (AK === PK.f.RGBA32UI || AK === PK.f.RGBA16UI)) {
+           const KK = this.getParameter(PK.f.TEXTURE_BINDING_2D),
+             wK = AK === PK.f.RGBA32UI ? 16 : 8;
+           KK && (PK.M.set(KK, wK), iw(KK, XK * VK * wK, XK, VK, wK))
```

#### 133. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L833-L834` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L833-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L833-L834) · [Before (L833-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L833-L834)

```diff
-         const Vh = (0, eh.g)(hh, this, Bh);
-         return !Kh.H.inProbe && Bh.length >= 9 && Bh[0] === Kh.j.TEXTURE_2D && 0 === Bh[1] && function(hh, bh) {
+         const aK = (0, zK.h)(KK, this, iK);
+         return !PK.P.inProbe && iK.length >= 9 && iK[0] === PK.f.TEXTURE_2D && 0 === iK[1] && function(KK, wK) {
```

#### 134. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L836-L837` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L836-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L836-L837) · [Before (L836-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L836-L837)

```diff
-           const xh = hh.getParameter(Kh.j.TEXTURE_BINDING_2D),
-             Vh = xh ? Kh.S.get(xh) : void 0;
+           const pK = KK.getParameter(PK.f.TEXTURE_BINDING_2D),
+             aK = pK ? PK.Z.get(pK) : void 0;
```

#### 135. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L840) · [Before (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L840)

```diff
-           let Rh = uh(bh[8], null !== (Bh = bh[9]) && void 0 !== Bh ? Bh : 0);
+           let QK = BK(wK[8], null !== (iK = wK[9]) && void 0 !== iK ? iK : 0);
```

#### 136. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L842-L843` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L842-L843) · [Before (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L842-L843)

```diff
-             const Bh = hb(hh, Kh.j.PIXEL_UNPACK_BUFFER),
-               xh = Bh ? Kh.S.get(Bh) : void 0;
+             const iK = Kw(KK, PK.f.PIXEL_UNPACK_BUFFER),
+               pK = iK ? PK.Z.get(iK) : void 0;
```

#### 137. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L847-L849` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L849) · [Before (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L847-L849)

```diff
-           const nh = hh.getParameter(Kh.j.UNPACK_ROW_LENGTH) || vh,
-             oh = hh.getParameter(Kh.j.UNPACK_SKIP_ROWS),
-             Wh = hh.getParameter(Kh.j.UNPACK_SKIP_PIXELS),
+           const WK = KK.getParameter(PK.f.UNPACK_ROW_LENGTH) || VK,
+             UK = KK.getParameter(PK.f.UNPACK_SKIP_ROWS),
+             vK = KK.getParameter(PK.f.UNPACK_SKIP_PIXELS),
```

#### 138. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L860-L862` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L860-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L860-L862) · [Before (L860-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L860-L862)

```diff
-         const Vh = Bh[0] === Kh.j.TEXTURE_2D ? this.getParameter(Kh.j.TEXTURE_BINDING_2D) : null,
-           kh = Vh ? Kh.S.get(Vh) : void 0;
-         return kh && kh.missed++, (0, eh.g)(hh, this, Bh)
+         const aK = iK[0] === PK.f.TEXTURE_2D ? this.getParameter(PK.f.TEXTURE_BINDING_2D) : null,
+           AK = aK ? PK.Z.get(aK) : void 0;
+         return AK && AK.missed++, (0, zK.h)(KK, this, iK)
```

#### 139. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L866-L867` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L866-L867) · [Before (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L866-L867)

```diff
-         const kh = (0, eh.g)(hh, this, xh);
-         return Kh.H.inProbe || vb(this, Bh, xh), kh
+         const AK = (0, zK.h)(KK, this, pK);
+         return PK.P.inProbe || Vw(this, iK, pK), AK
```

#### 140. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L871) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L871)

```diff
-         const Vh = (0, eh.g)(hh, this, Bh);
+         const aK = (0, zK.h)(KK, this, iK);
```

#### 141. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L883-L884` → after: `L883-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L883-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L883-L884) · [Before (L883-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L883-L884)

```diff
-               const vh = (0, eh.g)(bh, Bh, kh);
-               return Kh.H.inProbe || vb(hh, Vh, kh), vh
+               const VK = (0, zK.h)(wK, iK, AK);
+               return PK.P.inProbe || Vw(KK, aK, AK), VK
```

#### 142. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L892) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L892)

```diff
-       Mh[hh] += xh, Eh < 32 && bh.bytes.length >= 1 << 20 && (Eh++, ih(`upload ${hh} #${bh.id} +${Bh} ${xh} B`))
+       lK[KK] += pK, nK < 32 && wK.bytes.length >= 1 << 20 && (nK++, IK(`upload ${KK} #${wK.id} +${iK} ${pK} B`))
```

#### 143. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L904-L905` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L904-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L904-L905) · [Before (L904-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L904-L905)

```diff
-       const Vh = hh.getProgramParameter(bh, Kh.j.LINK_STATUS),
-         kh = (null !== (xh = hh.getProgramInfoLog(bh)) && void 0 !== xh ? xh : "").trim();
+       const aK = KK.getProgramParameter(wK, PK.f.LINK_STATUS),
+         AK = (null !== (pK = KK.getProgramInfoLog(wK)) && void 0 !== pK ? pK : "").trim();
```

#### 144. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L907) · [Before (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L907)

```diff
-       null === Bh.terrain && Vh || (Ch(`program ${(0,Kh.Q)(Bh)} ${null!==(Oh=Bh.terrain)&&void 0!==Oh?Oh:"other"} link ${Vh?"ok":"FAILED"}${kh?`: ${Yh(kh,300)}`:""}`), kh && ih(`program ${(0,Kh.Q)(Bh)} link log:\n${Yh(kh)}`))
+       null === iK.terrain && aK || (gK(`program ${(0,PK.W)(iK)} ${null!==(XK=iK.terrain)&&void 0!==XK?XK:"other"} link ${aK?"ok":"FAILED"}${AK?`: ${LK(AK,300)}`:""}`), AK && IK(`program ${(0,PK.W)(iK)} link log:\n${LK(AK)}`))
```

#### 145. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L912) · [Before (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L912)

```diff
-       const Vh = hh.getParameter(Kh.j.CURRENT_PROGRAM),
+       const aK = KK.getParameter(PK.f.CURRENT_PROGRAM),
```

#### 146. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L915) · [Before (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L915)

```diff
-       const Oh = null !== (xh = kh.terrain) && void 0 !== xh ? xh : "other",
+       const XK = null !== (pK = AK.terrain) && void 0 !== pK ? pK : "other",
```

#### 147. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L917) · [Before (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L917)

```diff
-           eW: vh,
+           bv: VK,
```

#### 148. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L923) · [Before (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L923)

```diff
-                 eW: [
+                 bv: [
```

#### 149. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L930) · [Before (L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L930)

```diff
-                 eW: [
+                 bv: [
```

#### 150. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L936) · [Before (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L936)

```diff
-                 eW: [
+                 bv: [
```

#### 151. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L943) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L943)

```diff
-                 eW: [
+                 bv: [
```

#### 152. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L955) · [Before (L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L955)

```diff
-                 eW: kh,
+                 bv: AK,
```

#### 153. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L961) · [Before (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L961)

```diff
-                 eW: [], instances: 0
+                 bv: [], instances: 0
```

#### 154. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L965) · [Before (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L965)

```diff
-         Rh = "inst" === kh.terrain ? Zh : vh.reduce(((hh, bh) => {
+         QK = "inst" === AK.terrain ? rK : VK.reduce(((KK, wK) => {
```

#### 155. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L970) · [Before (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L970)

```diff
-       if (Kh.H.context = hh, !kh.firstDraw) {
+       if (PK.P.context = KK, !AK.firstDraw) {
```

#### 156. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L973) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L973)

```diff
-           const Bh = hh.getParameter(Kh.j.DEPTH_FUNC),
+           const iK = KK.getParameter(PK.f.DEPTH_FUNC),
```

#### 157. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L983) · [Before (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L983)

```diff
-           if ("DRAW_FRAMEBUFFER" in hh && hh.getParameter(Kh.j.DRAW_FRAMEBUFFER_BINDING)) {
+           if ("DRAW_FRAMEBUFFER" in KK && KK.getParameter(PK.f.DRAW_FRAMEBUFFER_BINDING)) {
```

#### 158. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L985) · [Before (L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L985)

```diff
-             Vh = bh.getFramebufferAttachmentParameter(Kh.j.DRAW_FRAMEBUFFER, Kh.j.DEPTH_ATTACHMENT, Kh.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(bh.getFramebufferAttachmentParameter(Kh.j.DRAW_FRAMEBUFFER,Kh.j.DEPTH_ATTACHMENT,Kh.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
+             aK = wK.getFramebufferAttachmentParameter(PK.f.DRAW_FRAMEBUFFER, PK.f.DEPTH_ATTACHMENT, PK.f.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(wK.getFramebufferAttachmentParameter(PK.f.DRAW_FRAMEBUFFER,PK.f.DEPTH_ATTACHMENT,PK.f.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
```

#### 159. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L987-L988` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L987-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L987-L988) · [Before (L987-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L987-L988)

```diff
-           const kh = hh.getParameter(Kh.j.DEPTH_CLEAR_VALUE);
-           return `depth ${null!==(bh=xh[Bh])&&void 0!==bh?bh:`0x${Bh.toString(16)}`} clear ${kh}${516===Bh||518===Bh?" (reverse-Z)":""}, samples ${String(hh.getParameter(Kh.j.SAMPLES))}, ${Vh}`
+           const AK = KK.getParameter(PK.f.DEPTH_CLEAR_VALUE);
+           return `depth ${null!==(wK=pK[iK])&&void 0!==wK?wK:`0x${iK.toString(16)}`} clear ${AK}${516===iK||518===iK?" (reverse-Z)":""}, samples ${String(KK.getParameter(PK.f.SAMPLES))}, ${aK}`
```

#### 160. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L991) · [Before (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L991)

```diff
-         Bh !== Kh.j.NO_ERROR && Uh.gl < eh.e && (Uh.gl++, Ch(`GL error 0x${Bh.toString(16)} after program ${(0,Kh.Q)(kh)}'s first terrain draw (${bh})`))
+         iK !== PK.f.NO_ERROR && EK.gl < zK.b && (EK.gl++, gK(`GL error 0x${iK.toString(16)} after program ${(0,PK.W)(AK)}'s first terrain draw (${wK})`))
```

#### 161. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L993-L994` → after: `L993-L994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L993-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L993-L994) · [Before (L993-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L993-L994)

```diff
-       const nh = Kh.H.pendingCheck;
-       null !== nh && (nh.terrainDraws++, nh.draws.length < eh.f && Qh(hh, Vh, kh, bh, vh, Zh))
+       const WK = PK.P.pendingCheck;
+       null !== WK && (WK.terrainDraws++, WK.draws.length < zK.e && HK(KK, aK, AK, wK, VK, rK))
```

#### 162. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L998-L999) · [Before (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L998-L999)

```diff
-     var nb = Bh(7456),
-       ob = Bh(8126);
+     var Ww = iK(7649),
+       Uw = iK(8342);
```

#### 163. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1028-L1030` → after: `L1028-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1028-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1028-L1030) · [Before (L1028-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1028-L1030)

```diff
-       const Bh = null !== hh && void 0 !== hh ? hh : {},
-         xh = null !== bh && void 0 !== bh ? bh : Object.keys(Object.getPrototypeOf(Bh)).concat(Object.keys(Bh));
-       return [...new Set(xh)].filter((hh => "number" === typeof Bh[hh])).map((hh => `${hh} ${String(Bh[hh])}`)).join(", ")
+       const iK = null !== KK && void 0 !== KK ? KK : {},
+         pK = null !== wK && void 0 !== wK ? wK : Object.keys(Object.getPrototypeOf(iK)).concat(Object.keys(iK));
+       return [...new Set(pK)].filter((KK => "number" === typeof iK[KK])).map((KK => `${KK} ${String(iK[KK])}`)).join(", ")
```

#### 164. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1035) · [Before (L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1035)

```diff
-       const xh = null !== (Bh = bh.vertex) && void 0 !== Bh ? Bh : {};
+       const pK = null !== (iK = wK.vertex) && void 0 !== iK ? iK : {};
```

#### 165. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1038) · [Before (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1038)

```diff
-         const Bh = String(null !== (Vh = xh.entryPoint) && void 0 !== Vh ? Vh : "");
+         const iK = String(null !== (aK = pK.entryPoint) && void 0 !== aK ? aK : "");
```

#### 166. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1042-L1045` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1042-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1042-L1045) · [Before (L1042-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1042-L1045)

```diff
-           const hh = null !== (kh = bh.depthStencil) && void 0 !== kh ? kh : {},
-             xh = null !== (Oh = bh.multisample) && void 0 !== Oh ? Oh : {},
-             Vh = String(null !== (vh = hh.depthCompare) && void 0 !== vh ? vh : "");
-           Ch(`WebGPU terrain pipeline ${Bh}: depth ${String(null!==(Zh=hh.format)&&void 0!==Zh?Zh:"none")} ${Vh}${Vh.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Rh=xh.count)&&void 0!==Rh?Rh:1)}`)
+           const KK = null !== (AK = wK.depthStencil) && void 0 !== AK ? AK : {},
+             pK = null !== (XK = wK.multisample) && void 0 !== XK ? XK : {},
+             aK = String(null !== (VK = KK.depthCompare) && void 0 !== VK ? VK : "");
+           gK(`WebGPU terrain pipeline ${iK}: depth ${String(null!==(rK=KK.format)&&void 0!==rK?rK:"none")} ${aK}${aK.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(QK=pK.count)&&void 0!==QK?QK:1)}`)
```

#### 167. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1053) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1053)

```diff
-         return fb.set(this, Bh[0]), (0, eh.g)(hh, this, Bh)
+         return Rw.set(this, iK[0]), (0, zK.h)(KK, this, iK)
```

#### 168. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1059) · [Before (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1059)

```diff
-         return void 0 !== xh && pb(bh, xh, kh), (0, eh.g)(hh, this, kh)
+         return void 0 !== pK && bw(wK, pK, AK), (0, zK.h)(KK, this, AK)
```

#### 169. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1065-L1066` → after: `L1065-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1065-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1065-L1066) · [Before (L1065-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1065-L1066)

```diff
-       (lb.draws++, "draw" === hh || "drawIndexed" === hh) && (lb.faces += Bh[0] * (null !== (xh = Bh[1]) && void 0 !== xh ? xh : 1) / 6);
-       if (null !== wb && wb.length < eh.f) {
+       (gw.draws++, "draw" === KK || "drawIndexed" === KK) && (gw.faces += iK[0] * (null !== (pK = iK[1]) && void 0 !== pK ? pK : 1) / 6);
+       if (null !== qw && qw.length < zK.e) {
```

#### 170. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1069)

```diff
-           return `${bh} ${String(null!==Vh&&void 0!==Vh?Vh:"instances"===bh?1:0)}`
+           return `${wK} ${String(null!==aK&&void 0!==aK?aK:"instances"===wK?1:0)}`
```

#### 171. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1071) · [Before (L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1071)

```diff
-         wb.push(`  ${bh} ${hh} ${xh.join(" ")}`)
+         qw.push(`  ${wK} ${KK} ${pK.join(" ")}`)
```

#### 172. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1079) · [Before (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1079)

```diff
-         return (0, eh.g)(hh, this, Bh).then((hh => {
+         return (0, zK.h)(KK, this, iK).then((KK => {
```

#### 173. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1083-L1085` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1083-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1083-L1085) · [Before (L1083-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1083-L1085)

```diff
-             const Bh = null !== (bh = hh.info) && void 0 !== bh ? bh : {};
-             Ch(`WebGPU adapter ${["vendor","architecture","device","description"].map((hh=>{var bh;return`${hh} "${String(null!==(bh=Bh[hh])&&void 0!==bh?bh:"")}"`})).join(" ")}${hh.isFallbackAdapter?" (fallback)":""}`), Ch(`WebGPU adapter features ${ib(hh.features)}`), Ch(`WebGP … [truncated]
-           }(hh) : Ch(`WebGPU requestAdapter(${JSON.stringify(null!==(bh=Bh[0])&&void 0!==bh?bh:{})}) gave none`);
+             const iK = null !== (wK = KK.info) && void 0 !== wK ? wK : {};
+             gK(`WebGPU adapter ${["vendor","architecture","device","description"].map((KK=>{var wK;return`${KK} "${String(null!==(wK=iK[KK])&&void 0!==wK?wK:"")}"`})).join(" ")}${KK.isFallbackAdapter?" (fallback)":""}`), gK(`WebGPU adapter features ${Lw(KK.features)}`), gK(`WebGP … [truncated]
+           }(KK) : gK(`WebGPU requestAdapter(${JSON.stringify(null!==(wK=iK[0])&&void 0!==wK?wK:{})}) gave none`);
```

#### 174. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090-L1092` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1090-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1090-L1092) · [Before (L1090-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1090-L1092)

```diff
-         return (0, eh.g)(hh, this, Bh).then((hh => (function(hh) {
-           Ch(`WebGPU device features ${ib(hh.features)}`), Ch(`WebGPU device limits ${Yb(hh.limits,Wb)}`), hh.addEventListener("uncapturederror", (hh => {
-             if (Xb.uncaptured < eh.e) {
+         return (0, zK.h)(KK, this, iK).then((KK => (function(KK) {
+           gK(`WebGPU device features ${Lw(KK.features)}`), gK(`WebGPU device limits ${Hw(KK.limits,vw)}`), KK.addEventListener("uncapturederror", (KK => {
+             if (Pw.uncaptured < zK.b) {
```

#### 175. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1096) · [Before (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1096)

```diff
-               Ch(`WebGPU uncaptured ${null!==(bh=null===Vh||void 0===Vh||null===(Bh=Vh.constructor)||void 0===Bh?void 0:Bh.name)&&void 0!==bh?bh:"error"}: ${Yh(String(null!==(xh=null===Vh||void 0===Vh?void 0:Vh.message)&&void 0!==xh?xh:""),600)}`)
+               gK(`WebGPU uncaptured ${null!==(wK=null===aK||void 0===aK||null===(iK=aK.constructor)||void 0===iK?void 0:iK.name)&&void 0!==wK?wK:"error"}: ${LK(String(null!==(pK=null===aK||void 0===aK?void 0:aK.message)&&void 0!==pK?pK:""),600)}`)
```

#### 176. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-             Ch(`WebGPU device lost (${String(hh.reason)}): ${Yh(String(null!==(bh=hh.message)&&void 0!==bh?bh:""),600)}`)
+             gK(`WebGPU device lost (${String(KK.reason)}): ${LK(String(null!==(wK=KK.message)&&void 0!==wK?wK:""),600)}`)
```

#### 177. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1105) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1105)

```diff
-           throw Ch(`WebGPU requestDevice failed: ${String(hh)}`), hh
+           throw gK(`WebGPU requestDevice failed: ${String(KK)}`), KK
```

#### 178. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1111` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1111) · [Before (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1111)

```diff
-         const Oh = (0, eh.g)(hh, this, Vh);
+         const XK = (0, zK.h)(KK, this, aK);
```

#### 179. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-               bh[String(Bh.type)] = (null !== (xh = bh[String(Bh.type)]) && void 0 !== xh ? xh : 0) + 1
+               wK[String(iK.type)] = (null !== (pK = wK[String(iK.type)]) && void 0 !== pK ? pK : 0) + 1
```

#### 180. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1123-L1124` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124) · [Before (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124)

```diff
-             const Vh = hh.messages.map((hh => `${String(hh.type)} ${String(hh.lineNum)}:${String(hh.linePos)} ${String(hh.message)}`)).join("\n");
-             Xb.compile < eh.e && (Xb.compile++, Ch(`WebGPU ${Bh?"terrain ":""}shader module compiled: ${JSON.stringify(bh)}${Vh?` first: ${Yh(Vh.split("\n")[0],300)}`:""}`)), Vh && ih(`WebGPU shader module messages:\n${Yh(Vh)}`)
+             const aK = KK.messages.map((KK => `${String(KK.type)} ${String(KK.lineNum)}:${String(KK.linePos)} ${String(KK.message)}`)).join("\n");
+             Pw.compile < zK.b && (Pw.compile++, gK(`WebGPU ${iK?"terrain ":""}shader module compiled: ${JSON.stringify(wK)}${aK?` first: ${LK(aK.split("\n")[0],300)}`:""}`)), aK && IK(`WebGPU shader module messages:\n${LK(aK)}`)
```

#### 181. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1126) · [Before (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1126)

```diff
-         }(Oh, String(null !== (bh = (null !== (Bh = Vh[0]) && void 0 !== Bh ? Bh : {}).code) && void 0 !== bh ? bh : "")), Oh
+         }(XK, String(null !== (wK = (null !== (iK = aK[0]) && void 0 !== iK ? iK : {}).code) && void 0 !== wK ? wK : "")), XK
```

#### 182. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1129-L1130` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1129-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1130) · [Before (L1129-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1130)

```diff
-         const kh = (0, eh.g)(hh, this, xh);
-         return Qb(kh, null !== (bh = xh[0]) && void 0 !== bh ? bh : {}), kh
+         const AK = (0, zK.h)(KK, this, pK);
+         return hw(AK, null !== (wK = pK[0]) && void 0 !== wK ? wK : {}), AK
```

#### 183. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1133) · [Before (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1133)

```diff
-         return (0, eh.g)(hh, this, Bh).then((hh => {
+         return (0, zK.h)(KK, this, iK).then((KK => {
```

#### 184. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1135) · [Before (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1135)

```diff
-           return Qb(hh, null !== (bh = Bh[0]) && void 0 !== bh ? bh : {}), hh
+           return hw(KK, null !== (wK = iK[0]) && void 0 !== wK ? wK : {}), KK
```

#### 185. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1140` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1140) · [Before (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1140)

```diff
-             if (Xb.rejected >= eh.e) return;
+             if (Pw.rejected >= zK.b) return;
```

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1145-L1147` → after: `L1145-L1147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147) · [Before (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147)

```diff
-             } = null !== bh && void 0 !== bh ? bh : {}, vh = String(null !== (Bh = (null !== (xh = hh.vertex) && void 0 !== xh ? xh : {}).entryPoint) && void 0 !== Bh ? Bh : "");
-             Ch(`WebGPU pipeline "${String(null!==(Vh=hh.label)&&void 0!==Vh?Vh:"")}" ${vh} rejected (${String(null!==kh&&void 0!==kh?kh:"no reason")}): ${Yh(String(null!==Oh&&void 0!==Oh?Oh:bh),600)}`)
-           }(null !== (bh = Bh[0]) && void 0 !== bh ? bh : {}, hh), hh
+             } = null !== wK && void 0 !== wK ? wK : {}, VK = String(null !== (iK = (null !== (pK = KK.vertex) && void 0 !== pK ? pK : {}).entryPoint) && void 0 !== iK ? iK : "");
+             gK(`WebGPU pipeline "${String(null!==(aK=KK.label)&&void 0!==aK?aK:"")}" ${VK} rejected (${String(null!==AK&&void 0!==AK?AK:"no reason")}): ${LK(String(null!==XK&&void 0!==XK?XK:wK),600)}`)
+           }(null !== (wK = iK[0]) && void 0 !== wK ? wK : {}, KK), KK
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1151) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1151)

```diff
-         const kh = null !== (bh = xh[0]) && void 0 !== bh ? bh : {};
+         const AK = null !== (wK = pK[0]) && void 0 !== wK ? wK : {};
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1153-L1154` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154) · [Before (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154)

```diff
-         Kb++ < 3 && Ch(`WebGPU canvas ${String(kh.format)} ${String(null!==(Oh=kh.colorSpace)&&void 0!==Oh?Oh:"srgb")} alpha ${String(null!==(vh=kh.alphaMode)&&void 0!==vh?vh:"opaque")}`);
-         return (0, eh.g)(hh, this, xh)
+         uw++ < 3 && gK(`WebGPU canvas ${String(AK.format)} ${String(null!==(XK=AK.colorSpace)&&void 0!==XK?XK:"srgb")} alpha ${String(null!==(VK=AK.alphaMode)&&void 0!==VK?VK:"opaque")}`);
+         return (0, zK.h)(KK, this, pK)
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1180-L1182` → after: `L1180-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182) · [Before (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182)

```diff
-         faceCull: "0" === (0, kh.i)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (hh = (0, kh.i)("adrenoProbe")) && void 0 !== hh ? hh : ""
-       }), Ch("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Gh || "undefined" === typeof window || (Gh = !0, "undefined" !== typeof WebGL2RenderingContext && xb(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, AK.m)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (KK = (0, AK.m)("adrenoProbe")) && void 0 !== KK ? KK : ""
+       }), gK("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), SK || "undefined" === typeof window || (SK = !0, "undefined" !== typeof WebGL2RenderingContext && pw(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1189-L1191` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191) · [Before (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191)

```diff
-       eb(), gb = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.backend) && void 0 !== bh ? bh : null;
-       const xh = `, renderer param ${null!==(Bh=(0,kh.i)("renderer"))&&void 0!==Bh?Bh:"none"}, faceCull ${"0"===sb.faceCull?"off (whole parts)":"on"}, adrenoProbe ${sb.adrenoProbe||"none"}`;
-       Ch(`${(0,ob.e)(hh)}${null===hh?"":xh}`)
+       Sw(), fw = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.backend) && void 0 !== wK ? wK : null;
+       const pK = `, renderer param ${null!==(iK=(0,AK.m)("renderer"))&&void 0!==iK?iK:"none"}, faceCull ${"0"===ow.faceCull?"off (whole parts)":"on"}, adrenoProbe ${ow.adrenoProbe||"none"}`;
+       gK(`${(0,Uw.b)(KK)}${null===KK?"":pK}`)
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197) · [Before (L1196-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-         bh = Pb(jb, Ib, Jb).then((bh => Ab(`${Math.round((performance.now()-hh)/1e3)} s after playable${bh?"":", no terrain drawn yet"}`)));
-       (0, Vh.e)(Ch, (async () => {
+         wK = Gw(zw, Dw, Jw).then((wK => lw(`${Math.round((performance.now()-KK)/1e3)} s after playable${wK?"":", no terrain drawn yet"}`)));
+       (0, aK.d)(gK, (async () => {
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215-L1216` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216)

```diff
-       (qb = !0, Ch(`renderer caps ${null!==(hh=sb.caps)&&void 0!==hh?hh:"(not noted)"}; terrain fetch ${null!==(bh=sb.fetch)&&void 0!==bh?bh:"(not noted)"}`), sb.adrenoProbe) && Ch(`adrenoProbe ${sb.adrenoProbe} asked; in force (storage fetch only): ${null!==(Bh=sb.probe)&&void 0 … [truncated]
-       const xh = Kh.H.context;
+       (Fw = !0, gK(`renderer caps ${null!==(KK=ow.caps)&&void 0!==KK?KK:"(not noted)"}; terrain fetch ${null!==(wK=ow.fetch)&&void 0!==wK?wK:"(not noted)"}`), ow.adrenoProbe) && gK(`adrenoProbe ${ow.adrenoProbe} asked; in force (storage fetch only): ${null!==(iK=ow.probe)&&void 0 … [truncated]
+       const pK = PK.P.context;
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1224) · [Before (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1224)

```diff
-             Bh.push(`GL ${String(hh.getParameter(hh.VERSION))} | ${String(hh.getParameter(hh.SHADING_LANGUAGE_VERSION))} | ${String(hh.getParameter(hh.VENDOR))} / ${String(hh.getParameter(hh.RENDERER))}`), Bh.push(`GL unmasked ${Vh} / ${kh}`);
+             iK.push(`GL ${String(KK.getParameter(KK.VERSION))} | ${String(KK.getParameter(KK.SHADING_LANGUAGE_VERSION))} | ${String(KK.getParameter(KK.VENDOR))} / ${String(KK.getParameter(KK.RENDERER))}`), iK.push(`GL unmasked ${aK} / ${AK}`);
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1234) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1234)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in hh && Oh.push(["MAX_UNIFORM_BLOCK_SIZE", hh.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", hh.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", hh.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", hh.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in KK && XK.push(["MAX_UNIFORM_BLOCK_SIZE", KK.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", KK.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", KK.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", KK.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1238) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1238)

```diff
-               return `${Bh} highp float ${xh?`${xh.rangeMin}/${xh.rangeMax}/${xh.precision}`:"?"} int ${Vh?`${Vh.rangeMin}/${Vh.rangeMax}/${Vh.precision}`:"?"}`
+               return `${iK} highp float ${pK?`${pK.rangeMin}/${pK.rangeMax}/${pK.precision}`:"?"} int ${aK?`${aK.rangeMin}/${aK.rangeMax}/${aK.precision}`:"?"}`
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1240) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1240)

```diff
-             Bh.push(`GL precision ${vh(hh.VERTEX_SHADER,"VS")}, ${vh(hh.FRAGMENT_SHADER,"FS")}`);
+             iK.push(`GL precision ${VK(KK.VERTEX_SHADER,"VS")}, ${VK(KK.FRAGMENT_SHADER,"FS")}`);
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1242) · [Before (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1242)

```diff
-             return Bh.push(`GL context ${JSON.stringify(Zh)} drawingBuffer ${hh.drawingBufferWidth}x${hh.drawingBufferHeight}${"drawingBufferFormat"in hh?` format 0x${Number(hh.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in hh?` ${String(hh.drawingBufferColo … [truncated]
+             return iK.push(`GL context ${JSON.stringify(rK)} drawingBuffer ${KK.drawingBufferWidth}x${KK.drawingBufferHeight}${"drawingBufferFormat"in KK?` format 0x${Number(KK.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in KK?` ${String(KK.drawingBufferColo … [truncated]
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1245) · [Before (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1245)

```diff
-           if (!Kh.H.context) return;
+           if (!PK.P.context) return;
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1248-L1249` → after: `L1248-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249) · [Before (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249)

```diff
-           for (const [Bh, xh] of Kh.K) !xh.gl.isContextLost() && xh.gl.isProgram(Bh) && (bh++, Ob(xh.gl, Bh, xh), null !== xh.terrain && hh++);
-           Ch(`programs: ${bh} live of ${Kh.K.length} linked, ${hh} packed terrain; CPU page copies ${Math.round(Kh.H.shadowBytes/1048576)} MiB (${Kh.H.uncopied} over budget)`)
+           for (const [iK, pK] of PK.U) !pK.gl.isContextLost() && pK.gl.isProgram(iK) && (wK++, Xw(pK.gl, iK, pK), null !== pK.terrain && KK++);
+           gK(`programs: ${wK} live of ${PK.U.length} linked, ${KK} packed terrain; CPU page copies ${Math.round(PK.P.shadowBytes/1048576)} MiB (${PK.P.uncopied} over budget)`)
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1262` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1262) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1262)

```diff
-                 wb = null, Ch(`WebGPU draw ranges (${hh}): ${bh.length} terrain draws recorded in a second (first ${eh.f}; bundles replay without new ones)`);
+                 qw = null, gK(`WebGPU draw ranges (${KK}): ${wK.length} terrain draws recorded in a second (first ${zK.e}; bundles replay without new ones)`);
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1268) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1268)

```diff
-             if (await (0, nb.g)(sb, "slotCheck", ["1"], ab, Nb), "1" === sb.slotCheck) return void Ch(`slot check: no answer in ${ab} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, Ww.h)(ow, "slotCheck", ["1"], Ow, dw), "1" === ow.slotCheck) return void gK(`slot check: no answer in ${Ow} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1271) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1271)

```diff
-         Ch(`check (${hh}) done: bloxdDebug.save() downloads it all`)
+         gK(`check (${KK}) done: bloxdDebug.save() downloads it all`)
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1273) · [Before (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1273)

```diff
-         Ch(`check (${hh}) failed: ${String(bh)}`)
+         gK(`check (${KK}) failed: ${String(wK)}`)
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1317-L1318` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318) · [Before (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318)

```diff
-       const Vh = "webgpu" === gb ? [`terrain ${hh(bh.draws)} draws ${hh(bh.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((hh => Bh[hh].draws > 0)).map((bh => `${bh} ${hh(Bh[bh].draws)} draws ${hh(Bh[bh].faces)} faces a frame`));
-       Ch(`${cb} frames: ${Vh.join(", ")||"no draws"}; uploaded ${Math.round(xh.buffer/1024)} KiB to buffers, ${Math.round(xh.texture/1024)} KiB to data textures`), cb = 0
+       const aK = "webgpu" === fw ? [`terrain ${KK(wK.draws)} draws ${KK(wK.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((KK => iK[KK].draws > 0)).map((wK => `${wK} ${KK(iK[wK].draws)} draws ${KK(iK[wK].faces)} faces a frame`));
+       gK(`${xw} frames: ${aK.join(", ")||"no draws"}; uploaded ${Math.round(pK.buffer/1024)} KiB to buffers, ${Math.round(pK.texture/1024)} KiB to data textures`), xw = 0
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1321) · [Before (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-   8114: (hh, bh, Bh) => {
+   8323: (KK, wK, iK) => {
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1326-L1328` → after: `L1324-L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1324-L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1324-L1326) · [Before (L1326-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1326-L1328)

```diff
-       H: () => lh,
-       I: () => Yh,
-       K: () => Kh,
+       G: () => RK,
+       J: () => XK,
+       L: () => jK,
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1331-L1334` → after: `L1330-L1337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1330-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1330-L1337) · [Before (L1331-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1331-L1334)

```diff
-       S: () => mh,
-       c: () => Zh,
-       g: () => Rh,
-       h: () => nh,
+       U: () => PK,
+       V: () => AK,
+       W: () => cK,
+       Z: () => uK,
+       b: () => rK,
+       d: () => QK,
+       e: () => WK,
+       f: () => pK,
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1336-L1342` → after: `L1339-L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1339-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1339-L1342) · [Before (L1336-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1336-L1342)

```diff
-       m: () => th,
-       o: () => vh,
-       p: () => oh,
-       s: () => Wh,
-       t: () => Vh,
-       w: () => Th,
-       y: () => fh
+       n: () => VK,
+       r: () => UK,
+       v: () => vK,
+       z: () => aK
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1427` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1427) · [Before (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1427)

```diff
-       return hh.replace(`\nvec3 ${Vh} = vec3(0);\n`, `\nout vec3 ${Vh};\n`)
+       return KK.replace(`\nvec3 ${aK} = vec3(0);\n`, `\nout vec3 ${aK};\n`)
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1442) · [Before (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1442)

```diff
-       return null === hh.name ? `#${hh.id}` : `#${hh.id} ${hh.name}`
+       return null === KK.name ? `#${KK.id}` : `#${KK.id} ${KK.name}`
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1463) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1463)

```diff
-   8122: (hh, bh, Bh) => {
+   8330: (KK, wK, iK) => {
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1466-L1467` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1467) · [Before (L1466-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1466-L1467)

```diff
-       f: () => kh,
-       g: () => Oh,
+       h: () => XK,
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1470) · [Before (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1470)

```diff
-     var xh = Bh(8124);
+     var pK = iK(8333);
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1480) · [Before (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1480)

```diff
-         hh[bh] = kh, (0, xh.i)(kh, Vh)
+         KK[wK] = AK, (0, pK.k)(AK, aK)
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1484) · [Before (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1484)

```diff
-   8126: (hh, bh, Bh) => {
+   8342: (KK, wK, iK) => {
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1486) · [Before (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1486)

```diff
-       e: () => Vh
+       b: () => aK
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1488) · [Before (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1488)

```diff
-     var xh = Bh(6377);
+     var pK = iK(6533);
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1492)

```diff
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, xh.f)();
+       let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, pK.c)();
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1494-L1497` → after: `L1494-L1497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497) · [Before (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497)

```diff
-       const Vh = hh.adapter ? `${hh.adapter.vendor}/${hh.adapter.architecture}` : "none",
-         kh = null !== (bh = hh.featureLevel) && void 0 !== bh ? bh : hh.adapter ? "core" : "none",
-         Oh = null === Bh ? "" : `, android_compat_webgpu_v1 ${Bh}`;
-       return `backend ${hh.backend}: reason ${hh.reason}, source ${hh.source}, adapter ${Vh}, featureLevel ${kh}${Oh}`
+       const aK = KK.adapter ? `${KK.adapter.vendor}/${KK.adapter.architecture}` : "none",
+         AK = null !== (wK = KK.featureLevel) && void 0 !== wK ? wK : KK.adapter ? "core" : "none",
+         XK = null === iK ? "" : `, android_compat_webgpu_v1 ${iK}`;
+       return `backend ${KK.backend}: reason ${KK.reason}, source ${KK.source}, adapter ${aK}, featureLevel ${AK}${XK}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   56038: (hh, bh, Bh) => {
+   56093: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var xh = Bh(4033),
-       Vh = Bh(2510),
-       kh = Bh(6334),
-       Oh = Bh(777),
-       vh = Bh(8393),
-       Zh = Bh(44836),
-       Rh = Bh(8389),
-       nh = Bh(42209),
-       oh = Bh(42390),
-       Wh = Bh(42313),
-       Th = Bh(44682),
-       Hh = Bh(2275);
-     var th = Bh(7456),
-       fh = Bh(44696);
+     var pK = iK(4146),
+       aK = iK(2578),
+       AK = iK(6497),
+       XK = iK(746),
+       VK = iK(8645),
+       rK = iK(44858),
+       QK = iK(8638),
+       WK = iK(42202),
+       UK = iK(42387),
+       vK = iK(42303),
+       sK = iK(44704),
+       jK = iK(2373);
+     var tK = iK(7649),
+       RK = iK(44721);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === hh || hh === this.noted || bh - this.atMs < Bh ? null : (this.noted = hh, this.lines++, this.atMs = bh, `${this.label}: ${hh}`)
+         return void 0 === KK || KK === this.noted || wK - this.atMs < iK ? null : (this.noted = KK, this.lines++, this.atMs = wK, `${this.label}: ${KK}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L47)

```diff
-           "" !== Vh && this.text(`${Vh} ${hh}`, bh).length > 350 && (xh.push(this.logged(Vh, bh)), Vh = ""), Vh += "" === Vh ? hh : ` ${hh}`
+           "" !== aK && this.text(`${aK} ${KK}`, wK).length > 350 && (pK.push(this.logged(aK, wK)), aK = ""), aK += "" === aK ? KK : ` ${KK}`
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L56-L57` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L56-L57) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L56-L57)

```diff
-             bh = Number(null !== (Rh = null === hh || void 0 === hh ? void 0 : hh[1]) && void 0 !== Rh ? Rh : 1 / 0),
-             Bh = null !== (nh = null === hh || void 0 === hh ? void 0 : hh[2]) && void 0 !== nh ? nh : "";
+             wK = Number(null !== (QK = null === KK || void 0 === KK ? void 0 : KK[1]) && void 0 !== QK ? QK : 1 / 0),
+             iK = null !== (WK = null === KK || void 0 === KK ? void 0 : KK[2]) && void 0 !== WK ? WK : "";
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L60)

```diff
-         return Oh > 0 && kh(`+${Oh} under 250 ms${vh>0?`, ${vh} blocking ${Zh} ms`:""}`), "" !== Vh ? xh.push(this.logged(Vh, bh)) : Bh && this.stuckLines < 20 && (this.stuckLines++, xh.push(this.logged("none ended", bh))), xh
+         return XK > 0 && AK(`+${XK} under 250 ms${VK>0?`, ${VK} blocking ${rK} ms`:""}`), "" !== aK ? pK.push(this.logged(aK, wK)) : iK && this.stuckLines < 20 && (this.stuckLines++, pK.push(this.logged("none ended", wK))), pK
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L66) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L66)

```diff
-         return `compiles running ${null!==(bh=null===(Bh=/^running (\d+)/.exec(xh))||void 0===Bh?void 0:Bh[1])&&void 0!==bh?bh:"?"}${xh.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
+         return `compiles running ${null!==(wK=null===(iK=/^running (\d+)/.exec(pK))||void 0===iK?void 0:iK[1])&&void 0!==wK?wK:"?"}${pK.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L69)

```diff
-         return `webgpu compile times ${this.linesLogged+1}: ${hh}; ${bh}`
+         return `webgpu compile times ${this.linesLogged+1}: ${KK}; ${wK}`
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L83)

```diff
-         return this.linkLinesLogged = xh + Bh.length, Vh > 0 ? [`gl link lines: ${Vh} not logged`, ...kh] : kh
+         return this.linkLinesLogged = pK + iK.length, aK > 0 ? [`gl link lines: ${aK} not logged`, ...AK] : AK
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L89-L90) · [Before (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L89-L90)

```diff
-             const [Bh, xh] = hh.split(":"), Vh = null !== (bh = Xh.get(Bh.slice(-1))) && void 0 !== bh ? bh : "";
-             return `gl link failed: program row ${parseInt(Bh)}${Vh}, read ${xh} ms after issue`
+             const [iK, pK] = KK.split(":"), aK = null !== (wK = cK.get(iK.slice(-1))) && void 0 !== wK ? wK : "";
+             return `gl link failed: program row ${parseInt(iK)}${aK}, read ${pK} ms after issue`
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L95)

```diff
-         return this.heldLogged || void 0 === hh ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${hh}`)
+         return this.heldLogged || void 0 === KK ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${KK}`)
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L99)

```diff
-         return [Vh && `${Vh}; tab ${(0,fh.i)(xh)}`, this.programUse.line(bh, Bh)].filter((hh => null !== hh))
+         return [aK && `${aK}; tab ${(0,RK.f)(pK)}`, this.programUse.line(wK, iK)].filter((KK => null !== KK))
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L102-L103) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L102-L103)

```diff
-     var lh = Bh(8126),
-       Ch = Bh(13590);
+     var qK = iK(8342),
+       gK = iK(13854);
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L122) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L122)

```diff
-       return "first" === hh ? "the first frame" : "visibility" === hh ? "the first frame since the tab was hidden or shown" : "nested" === hh ? "inside another frame's call" : `${(0,Ch.b)(hh)} ms since the last frame's call${bh>0?` (${bh} animation frames skipped)`:""}`
+       return "first" === KK ? "the first frame" : "visibility" === KK ? "the first frame since the tab was hidden or shown" : "nested" === KK ? "inside another frame's call" : `${(0,gK.b)(KK)} ms since the last frame's call${wK>0?` (${wK} animation frames skipped)`:""}`
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L135) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L135)

```diff
-         return this.used++, this.used === this.max ? `${hh}; ${this.unlogged}` : hh
+         return this.used++, this.used === this.max ? `${KK}; ${this.unlogged}` : KK
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L166-L167)

```diff
-         Oh = null === Bh ? "" : `, view +${Math.round(Bh)}`;
-       return `slow frame +${Math.round(hh.enteredMs)} (${function(hh){switch(hh.caller){case"animationFrame":return hh.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(hh)}, … [truncated]
+         XK = null === iK ? "" : `, view +${Math.round(iK)}`;
+       return `slow frame +${Math.round(KK.enteredMs)} (${function(KK){switch(KK.caller){case"animationFrame":return KK.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(KK)}, … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L170) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L170)

```diff
-         return `; render split: sends ${(0,Ch.b)(hh.sendsUs/1e3)}, prep ${(0,Ch.b)(hh.prepUs/1e3)}, gl ${(0,Ch.b)(hh.drawUs/1e3)}, emit ${(0,Ch.b)(hh.emitUs/1e3)}, other ${(0,Ch.b)(bh/1e3)}`
+         return `; render split: sends ${(0,gK.b)(KK.sendsUs/1e3)}, prep ${(0,gK.b)(KK.prepUs/1e3)}, gl ${(0,gK.b)(KK.drawUs/1e3)}, emit ${(0,gK.b)(KK.emitUs/1e3)}, other ${(0,gK.b)(wK/1e3)}`
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L175) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L175)

```diff
-         return `; events split: read ${(0,Ch.b)(Bh)}, walk ${(0,Ch.b)(bh-hh.eventsReadMs)}, after ${(0,Ch.b)(hh.coreEndMs-bh)}`
+         return `; events split: read ${(0,gK.b)(iK)}, walk ${(0,gK.b)(wK-KK.eventsReadMs)}, after ${(0,gK.b)(KK.coreEndMs-wK)}`
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L196) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L196)

```diff
-       return `${Math.round(hh/1024)} KB`
+       return `${Math.round(KK/1024)} KB`
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L200-L201) · [Before (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L200-L201)

```diff
-       const bh = null === hh.draws ? "draws unread" : `${hh.draws} draws`;
-       if (null === hh.gl) return `${hh.kind} ${bh}, GL counts unread`;
+       const wK = null === KK.draws ? "draws unread" : `${KK.draws} draws`;
+       if (null === KK.gl) return `${KK.kind} ${wK}, GL counts unread`;
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L203)

```diff
-       return 0 === Bh.glCalls && null !== hh.draws && hh.draws > 0 ? `${hh.kind} ${bh}` : `${hh.kind} ${bh}, ${Bh.glCalls} GL calls, ${Bh.glBufferWrites} buffer writes ${Sh(Bh.glBufferBytes)}, ${Bh.glTextureUploads} texture uploads ${Sh(Bh.glTextureBytes)}, ${Bh.glPrograms} progr … [truncated]
+       return 0 === iK.glCalls && null !== KK.draws && KK.draws > 0 ? `${KK.kind} ${wK}` : `${KK.kind} ${wK}, ${iK.glCalls} GL calls, ${iK.glBufferWrites} buffer writes ${JK(iK.glBufferBytes)}, ${iK.glTextureUploads} texture uploads ${JK(iK.glTextureBytes)}, ${iK.glPrograms} progr … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L223)

```diff
-           return `stalled frame +${Math.round(hh.enteredMs)} (${hh.kind}): ${Vh}, call ${(0,Ch.b)(hh.coreEndMs-hh.enteredMs)} ms; the ${Bh.length} frames before, oldest first: ${kh}; itself: ${ah(xh)}; ${function(hh){let bh=0,Bh=0;for(const xh of hh)bh+=xh.gpuTimed,Bh+=xh.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(KK.enteredMs)} (${KK.kind}): ${aK}, call ${(0,gK.b)(KK.coreEndMs-KK.enteredMs)} ms; the ${iK.length} frames before, oldest first: ${AK}; itself: ${MK(pK)}; ${function(KK){let wK=0,iK=0;for(const pK of KK)wK+=pK.gpuTimed,iK+=pK.gpuUs;r … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L240)

```diff
-           draws: null === hh.census ? null : "drawn" === hh.kind ? (0, Zh.d)(hh.census) : 0,
+           draws: null === KK.census ? null : "drawn" === KK.kind ? (0, rK.e)(KK.census) : 0,
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L282)

```diff
-       return Bh >= 10 ? `${Math.round(Bh)}` : Bh.toFixed(1).replace(/\.0$/, "")
+       return iK >= 10 ? `${Math.round(iK)}` : iK.toFixed(1).replace(/\.0$/, "")
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L286) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L286)

```diff
-       return `${(hh/bh/1024).toFixed(1)} KiB`
+       return `${(KK/wK/1024).toFixed(1)} KiB`
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L303-L304) · [Before (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L303-L304)

```diff
-         xh = [`${Math.round(Bh)}s: ${hh.drawn} drawn (${(hh.drawn/Bh).toFixed(1)}/s), ${hh.paced} paced, ${hh.frames-hh.drawn-hh.paced} skipped`, `gap max ${Math.round(hh.gapMaxMs)} ms, ${hh.longGaps} over 50 ms`, ...null === bh.compiles ? [] : [bh.compiles], `render cpu ${hh.dra … [truncated]
-       null !== bh.gpu && xh.push(`gpu ${bh.gpu.timed?(bh.gpu.us/bh.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${bh.gpu.timed} timed`);
+         pK = [`${Math.round(iK)}s: ${KK.drawn} drawn (${(KK.drawn/iK).toFixed(1)}/s), ${KK.paced} paced, ${KK.frames-KK.drawn-KK.paced} skipped`, `gap max ${Math.round(KK.gapMaxMs)} ms, ${KK.longGaps} over 50 ms`, ...null === wK.compiles ? [] : [wK.compiles], `render cpu ${KK.dra … [truncated]
+       null !== wK.gpu && pK.push(`gpu ${wK.gpu.timed?(wK.gpu.us/wK.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${wK.gpu.timed} timed`);
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-       xh.push(null === Vh ? "draws none yet" : `draws ${(0,Zh.d)(Vh)} (terrain ${Vh.terrainOpaque}+${Vh.terrainTransparent}, pack ${Vh.terrainPack}, meshes ${Vh.regular+Vh.thin+Vh.line+Vh.text} (${Vh.text} text, ${Vh.thin} thin, ${Vh.line} line), sky ${Vh.earthSky+Vh.skyMeshes},  … [truncated]
+       pK.push(null === aK ? "draws none yet" : `draws ${(0,rK.e)(aK)} (terrain ${aK.terrainOpaque}+${aK.terrainTransparent}, pack ${aK.terrainPack}, meshes ${aK.regular+aK.thin+aK.line+aK.text} (${aK.text} text, ${aK.thin} thin, ${aK.line} line), sky ${aK.earthSky+aK.skyMeshes},  … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L317)

```diff
-           Oh.push(`${Zh} ${sh(hh,Bh)}${void 0===Rh?"":` of ${qh(bh,Bh)}`}`)
+           XK.push(`${rK} ${eK(KK,iK)}${void 0===QK?"":` of ${oK(wK,iK)}`}`)
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L319)

```diff
-         return `gl calls ${sh(Vh,Bh)} a drawn frame (${Oh.join(", ")}, other ${sh(kh,Bh)})`
+         return `gl calls ${eK(aK,iK)} a drawn frame (${XK.join(", ")}, other ${eK(AK,iK)})`
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L322-L323` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L322-L323) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L322-L323)

```diff
-       const Oh = null === bh.gpuBytesBefore ? "" : ` (${bh.gpuBytes>=bh.gpuBytesBefore?"+":"-"}${Fh(Math.abs(bh.gpuBytes-bh.gpuBytesBefore))})`;
-       return xh.push(`gpu mem ${Fh(bh.gpuBytes)} MiB${Oh}`), xh.push(`pending ${bh.pending}`, "terrain " + (bh.terrainDrawn ? "drawn" : "not drawn yet")), bh.eventsUnlogged > 0 && xh.push(`${bh.eventsUnlogged} events unlogged`), xh.join("; ")
+       const XK = null === wK.gpuBytesBefore ? "" : ` (${wK.gpuBytes>=wK.gpuBytesBefore?"+":"-"}${fK(Math.abs(wK.gpuBytes-wK.gpuBytesBefore))})`;
+       return pK.push(`gpu mem ${fK(wK.gpuBytes)} MiB${XK}`), pK.push(`pending ${wK.pending}`, "terrain " + (wK.terrainDrawn ? "drawn" : "not drawn yet")), wK.eventsUnlogged > 0 && pK.push(`${wK.eventsUnlogged} events unlogged`), pK.join("; ")
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L330) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L330)

```diff
-         return this.logged >= 20 || this.seen.has(hh) ? (this.unlogged++, null) : (this.seen.add(hh), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${hh}` : hh)
+         return this.logged >= 20 || this.seen.has(KK) ? (this.unlogged++, null) : (this.seen.add(KK), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${KK}` : KK)
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L339) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L339)

```diff
-       (0, Hh.h)("renderlite", hh)
+       (0, jK.l)("renderlite", KK)
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L347) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L347)

```diff
-             return Bh < 20 && hh.width * hh.height * 4 < 1048576 ? null : `image decode ${null===hh.url?"bytes":null!==(bh=hh.url.split("?")[0].split("/").pop())&&void 0!==bh?bh:hh.url} ${hh.width}x${hh.height} (${Math.round(hh.bytes/1024)} KB PNG) +${Math.round(hh.startMs)}: cal … [truncated]
+             return iK < 20 && KK.width * KK.height * 4 < 1048576 ? null : `image decode ${null===KK.url?"bytes":null!==(wK=KK.url.split("?")[0].split("/").pop())&&void 0!==wK?wK:KK.url} ${KK.width}x${KK.height} (${Math.round(KK.bytes/1024)} KB PNG) +${Math.round(KK.startMs)}: cal … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L353)

```diff
-         }, this.pW = () => {
+         }, this.wv = () => {
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L356)

```diff
-             Vh = (0, oh.h)(),
+             aK = (0, UK.j)(),
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L366-L367) · [Before (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L366-L367)

```diff
-           const Rh = Bh.headerWord(vh.Z.GpuTimed),
-             Wh = Bh.headerWord(vh.Z.GpuFrameUs),
+           const QK = iK.headerWord(VK.mb.GpuTimed),
+             vK = iK.headerWord(VK.mb.GpuFrameUs),
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L372) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L372)

```diff
-             Hh = (0, Zh.g)(Vh.api),
+             jK = (0, rK.i)(aK.api),
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L375) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L375)

```diff
-           const fh = null !== (hh = null === (bh = (0, nh.bb)((0, xh.v)())) || void 0 === bh ? void 0 : bh.Fy()) && void 0 !== hh ? hh : 0;
+           const RK = null !== (KK = null === (wK = (0, WK.ob)((0, pK.w)())) || void 0 === wK ? void 0 : wK.wG()) && void 0 !== KK ? KK : 0;
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L383-L384` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L383-L384) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L383-L384)

```diff
-             pending: Bh.headerWord(vh.Z.RenderPending),
-             terrainDrawn: 0 !== (Bh.headerWord(vh.Z.LoadSteps) & vh.jb.TerrainDrawn),
+             pending: iK.headerWord(VK.mb.RenderPending),
+             terrainDrawn: 0 !== (iK.headerWord(VK.mb.LoadSteps) & VK.xb.TerrainDrawn),
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L389-L390` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L389-L390) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L389-L390)

```diff
-           void 0 !== (null === Xh || void 0 === Xh ? void 0 : Xh.meshMaterials) && (eh(`mesh materials ${Xh.meshMaterials}`), delete Xh.meshMaterials), this.gpuBytes = fh, this.windowStart = kh
-         }, this.webGpu = "webgpu" === (null === hh || void 0 === hh ? void 0 : hh.backend), eh(`${(0,lh.e)(hh)}; client ${Vh.m.client} (${Vh.m.reason})`), setInterval(this.pW, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Th.q)(this.decoded)
+           void 0 !== (null === cK || void 0 === cK ? void 0 : cK.meshMaterials) && (zK(`mesh materials ${cK.meshMaterials}`), delete cK.meshMaterials), this.gpuBytes = RK, this.windowStart = AK
+         }, this.webGpu = "webgpu" === (null === KK || void 0 === KK ? void 0 : KK.backend), zK(`${(0,qK.b)(KK)}; client ${aK.p.client} (${aK.p.reason})`), setInterval(this.wv, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, sK.m)(this.decoded)
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L397-L398` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398)

```diff
-         const kh = hh.headerWord(vh.Z.RenderUs);
-         this.frames.frame(Bh.coreStartMs, bh, "drawn" === bh ? kh : 0);
+         const AK = KK.headerWord(VK.mb.RenderUs);
+         this.frames.frame(iK.coreStartMs, wK, "drawn" === wK ? AK : 0);
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L407)

```diff
-             tickUs: hh.headerWord(vh.Z.TickUs),
+             tickUs: KK.headerWord(VK.mb.TickUs),
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L409) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L409)

```diff
-             ticks: hh.headerWord(vh.Z.TicksRun),
+             ticks: KK.headerWord(VK.mb.TicksRun),
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L411-L417` → after: `L411-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L411-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L411-L417) · [Before (L411-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L411-L417)

```diff
-             netUs: hh.headerWord(vh.Z.NetDrainUs),
-             netKept: hh.headerWord(vh.Z.NetInKept),
-             netStreak: hh.headerWord(vh.Z.NetKeptStreak),
-             sendsUs: hh.headerWord(vh.Z.RenderSendsUs),
-             prepUs: hh.headerWord(vh.Z.RenderPrepUs),
-             drawUs: hh.headerWord(vh.Z.RenderDrawUs),
-             emitUs: hh.headerWord(vh.Z.RenderEmitUs),
+             netUs: KK.headerWord(VK.mb.NetDrainUs),
+             netKept: KK.headerWord(VK.mb.NetInKept),
+             netStreak: KK.headerWord(VK.mb.NetKeptStreak),
+             sendsUs: KK.headerWord(VK.mb.RenderSendsUs),
+             prepUs: KK.headerWord(VK.mb.RenderPrepUs),
+             drawUs: KK.headerWord(VK.mb.RenderDrawUs),
+             emitUs: KK.headerWord(VK.mb.RenderEmitUs),
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L422) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L422)

```diff
-         const nh = (0, oh.h)(),
+         const WK = (0, UK.j)(),
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L427-L429` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L427-L429) · [Before (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L427-L429)

```diff
-             census: !0 === (null === nh || void 0 === nh ? void 0 : nh.isCoreRunning) ? (0, Zh.g)(nh.api) : null,
-             gpuTimed: hh.headerWord(vh.Z.GpuTimed),
-             gpuUs: hh.headerWord(vh.Z.GpuFrameUs)
+             census: !0 === (null === WK || void 0 === WK ? void 0 : WK.isCoreRunning) ? (0, rK.i)(WK.api) : null,
+             gpuTimed: KK.headerWord(VK.mb.GpuTimed),
+             gpuUs: KK.headerWord(VK.mb.GpuFrameUs)
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L440)

```diff
-           if (xh >= vh.G.RenderDeviceLost && xh <= vh.G.RenderSerialLinks) this.event(`render error ${(0,Rh.oe)(xh)}${null!==(bh=null===(Bh=(0,Wh.g)(xh,Vh))||void 0===Bh?void 0:Bh.words)&&void 0!==bh?bh:""} (detail ${Vh})`)
+           if (pK >= VK.J.RenderDeviceLost && pK <= VK.J.RenderSerialLinks) this.event(`render error ${(0,QK.ze)(pK)}${null!==(wK=null===(iK=(0,vK.k)(pK,aK))||void 0===iK?void 0:iK.words)&&void 0!==wK?wK:""} (detail ${aK})`)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L444)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${hh?"webgpu":"gl"} ${Bh}, losses ${bh}${void 0===xh?"":`: ${xh}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${KK?"webgpu":"gl"} ${iK}, losses ${wK}${void 0===pK?"":`: ${pK}`}`)
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L448-L449` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L448-L449) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L448-L449)

```diff
-           Vh = 3 === (null === xh || void 0 === xh ? void 0 : xh.length) ? `vertex arrays ${xh[0]}, keyed draws peak ${xh[1]} (sweep floor ${xh[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${hh?"in game":"at home"}: ${Vh}, render distance ${null!==Bh&&void 0!==Bh?Bh:"none"}`)
+           aK = 3 === (null === pK || void 0 === pK ? void 0 : pK.length) ? `vertex arrays ${pK[0]}, keyed draws peak ${pK[1]} (sweep floor ${pK[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${KK?"in game":"at home"}: ${aK}, render distance ${null!==iK&&void 0!==iK?iK:"none"}`)
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L459) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L459)

```diff
-           return `first view playable at ${bh} ms, ${null===Bh?"player never bound":`${Math.round(Bh)} ms since the player was bound`}, ${null!==Vh?`by the ${Vh.backstop} backstop, ${Vh.cause}`:xh?"drawn whole":"no renderer"}`
+           return `first view playable at ${wK} ms, ${null===iK?"player never bound":`${Math.round(iK)} ms since the player was bound`}, ${null!==aK?`by the ${aK.backstop} backstop, ${aK.cause}`:pK?"drawn whole":"no renderer"}`
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L468-L470` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L468-L470) · [Before (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L468-L470)

```diff
-         const Vh = null !== xh && 0 !== xh.lastError ? `, last error ${(0,Rh.oe)(xh.lastError)} (detail ${xh.lastErrorDetail})` : "",
-           kh = Bh instanceof Error ? `${Bh.name}: ${Bh.message}` : null === Bh || void 0 === Bh ? "" : String(Bh);
-         this.event(`core stopped at ${bh}${Vh}${kh&&`: ${kh}`}`)
+         const aK = null !== pK && 0 !== pK.lastError ? `, last error ${(0,QK.ze)(pK.lastError)} (detail ${pK.lastErrorDetail})` : "",
+           AK = iK instanceof Error ? `${iK.name}: ${iK.message}` : null === iK || void 0 === iK ? "" : String(iK);
+         this.event(`core stopped at ${wK}${aK}${AK&&`: ${AK}`}`)
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L479-L480` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L479-L480) · [Before (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L479-L480)

```diff
-           Bh = (0, oh.h)();
-         this.censusAtStart = null === bh || bh.isStopped || !0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.isCoreRunning) ? null : (0, Zh.g)(Bh.api), null === bh || bh.isStopped ? this.sampled = null : (this.sampled = bh, this.gpuTimed = bh.headerWord(vh.Z.GpuTimed), this.gpu … [truncated]
+           iK = (0, UK.j)();
+         this.censusAtStart = null === wK || wK.isStopped || !0 !== (null === iK || void 0 === iK ? void 0 : iK.isCoreRunning) ? null : (0, rK.i)(iK.api), null === wK || wK.isStopped ? this.sampled = null : (this.sampled = wK, this.gpuTimed = wK.headerWord(VK.mb.GpuTimed), this.gp … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L494-L495) · [Before (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L494-L495)

```diff
-           const hh = (0, kh.d)();
-           eh(`prejoin ${bh.prejoin}${null===hh?"":`; ${hh}`}`)
+           const KK = (0, AK.f)();
+           zK(`prejoin ${wK.prejoin}${null===KK?"":`; ${KK}`}`)
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L497)

```diff
-         void 0 !== (null === bh || void 0 === bh ? void 0 : bh.underwaterPrewarm) && bh.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = bh.underwaterPrewarm, eh(`underwater ${bh.underwaterPrewarm}`))
+         void 0 !== (null === wK || void 0 === wK ? void 0 : wK.underwaterPrewarm) && wK.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = wK.underwaterPrewarm, zK(`underwater ${wK.underwaterPrewarm}`))
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L502)

```diff
-         this.gridLogged || void 0 === bh || (this.gridLogged = !0, eh(`gl1 grid ${bh}`))
+         this.gridLogged || void 0 === wK || (this.gridLogged = !0, zK(`gl1 grid ${wK}`))
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L509-L511` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L509-L511) · [Before (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L509-L511)

```diff
-           xh = (0, Oh.C)(),
-           Vh = void 0 === (null === Bh || void 0 === Bh ? void 0 : Bh.parallelCompile) ? "" : `; parallel compile ${Bh.parallelCompile}`;
-         eh(`renderer gl ${xh?`${xh.vendor} / ${xh.renderer}`:"(not read)"}; terrain fetch ${null!==(hh=null===Bh||void 0===Bh?void 0:Bh.fetch)&&void 0!==hh?hh:"(not noted)"}${Vh}`), eh(`renderer caps ${null!==(bh=null===Bh||void 0===Bh?void 0:Bh.caps)&&void 0!==bh?bh:"(not noted) … [truncated]
+           pK = (0, XK.p)(),
+           aK = void 0 === (null === iK || void 0 === iK ? void 0 : iK.parallelCompile) ? "" : `; parallel compile ${iK.parallelCompile}`;
+         zK(`renderer gl ${pK?`${pK.vendor} / ${pK.renderer}`:"(not read)"}; terrain fetch ${null!==(KK=null===iK||void 0===iK?void 0:iK.fetch)&&void 0!==KK?KK:"(not noted)"}${aK}`), zK(`renderer caps ${null!==(wK=null===iK||void 0===iK?void 0:iK.caps)&&void 0!==wK?wK:"(not noted) … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L520) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L520)

```diff
-   8126: (hh, bh, Bh) => {
+   8342: (KK, wK, iK) => {
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L522) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L522)

```diff
-       e: () => Vh
+       b: () => aK
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L524)

```diff
-     var xh = Bh(6377);
+     var pK = iK(6533);
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L528) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L528)

```diff
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, xh.f)();
+       let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, pK.c)();
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L530-L533` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L530-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L530-L533) · [Before (L530-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L530-L533)

```diff
-       const Vh = hh.adapter ? `${hh.adapter.vendor}/${hh.adapter.architecture}` : "none",
-         kh = null !== (bh = hh.featureLevel) && void 0 !== bh ? bh : hh.adapter ? "core" : "none",
-         Oh = null === Bh ? "" : `, android_compat_webgpu_v1 ${Bh}`;
-       return `backend ${hh.backend}: reason ${hh.reason}, source ${hh.source}, adapter ${Vh}, featureLevel ${kh}${Oh}`
+       const aK = KK.adapter ? `${KK.adapter.vendor}/${KK.adapter.architecture}` : "none",
+         AK = null !== (wK = KK.featureLevel) && void 0 !== wK ? wK : KK.adapter ? "core" : "none",
+         XK = null === iK ? "" : `, android_compat_webgpu_v1 ${iK}`;
+       return `backend ${KK.backend}: reason ${KK.reason}, source ${KK.source}, adapter ${aK}, featureLevel ${AK}${XK}`
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L536) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L536)

```diff
-   44836: (hh, bh, Bh) => {
+   44858: (KK, wK, iK) => {
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L538-L540` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L538-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L538-L540) · [Before (L538-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L538-L540)

```diff
-       d: () => Oh,
-       g: () => kh,
-       h: () => vh
+       e: () => XK,
+       i: () => AK,
+       j: () => VK
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L543` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L542-L543) · [Before (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L542-L543)

```diff
-     var xh = Bh(44382),
-       Vh = Bh(42390);
+     var pK = iK(44404),
+       aK = iK(42387);
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L560-L561` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L560-L561) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L560-L561)

```diff
-       if (hh.queries.drawCensus() < xh.qb.BYTES) return null;
-       const bh = hh.memoryData(hh.scratch(), xh.qb.BYTES, 4, "the draw census");
+       if (KK.queries.drawCensus() < pK.yb.BYTES) return null;
+       const wK = KK.memoryData(KK.scratch(), pK.yb.BYTES, 4, "the draw census");
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L563-L588` → after: `L563-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L563-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L563-L588) · [Before (L563-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L563-L588)

```diff
-         terrainOpaque: xh.qb.terrainOpaque(bh, 0),
-         terrainTransparent: xh.qb.terrainTransparent(bh, 0),
-         terrainPack: xh.qb.terrainPack(bh, 0),
-         earthSky: xh.qb.earthSky(bh, 0),
-         skyMeshes: xh.qb.skyMeshes(bh, 0),
-         regular: xh.qb.regular(bh, 0),
-         thin: xh.qb.thin(bh, 0),
-         line: xh.qb.line(bh, 0),
-         text: xh.qb.text(bh, 0),
-         particles: xh.qb.particles(bh, 0),
-         terrainParts: xh.qb.terrainParts(bh, 0),
-         terrainCompiling: xh.qb.terrainCompiling(bh, 0),
-         ringCopiesMax: xh.qb.ringCopiesMax(bh, 0),
-         ringBusyWrites: xh.qb.ringBusyWrites(bh, 0),
-         glCalls: xh.qb.glCalls(bh, 0),
-         glDraws: xh.qb.glDraws(bh, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: pK.yb.terrainOpaque(wK, 0),
+         terrainTransparent: pK.yb.terrainTransparent(wK, 0),
+         terrainPack: pK.yb.terrainPack(wK, 0),
+         earthSky: pK.yb.earthSky(wK, 0),
+         skyMeshes: pK.yb.skyMeshes(wK, 0),
+         regular: pK.yb.regular(wK, 0),
+         thin: pK.yb.thin(wK, 0),
+         line: pK.yb.line(wK, 0),
+         text: pK.yb.text(wK, 0),
+         particles: pK.yb.particles(wK, 0),
+         terrainParts: pK.yb.terrainParts(wK, 0),
+         terrainCompiling: pK.yb.terrainCompiling(wK, 0),
+         ringCopiesMax: pK.yb.ringCopiesMax(wK, 0),
+         ringBusyWrites: pK.yb.ringBusyWrites(wK, 0),
+         glCalls: pK.yb.glCalls(wK, 0),
+         glDraws: pK.yb.glDraws(wK, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L608)

```diff
-       const hh = (0, Vh.h)();
+       const KK = (0, aK.j)();
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L626) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L626)

```diff
-           value: `${Oh(bh)}`
+           value: `${XK(wK)}`
```

#### 69. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L629) · [Before (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L629)

```diff
-           value: `${Bh} opaque / ${xh} transparent (${Vh} shader pack)`
+           value: `${iK} opaque / ${pK} transparent (${aK} shader pack)`
```

#### 70. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L632) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L632)

```diff
-           value: `${Rh} / ${nh}`
+           value: `${QK} / ${WK}`
```

#### 71. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L635) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L635)

```diff
-           value: `${Wh} / ${oh}`
+           value: `${vK} / ${UK}`
```

#### 72. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderLite.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderLite.js#L638)

```diff
-           value: `${vh+Zh} / ${Th}`
+           value: `${VK+rK} / ${sK}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   56061: (hh, bh, Bh) => {
+   56114: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var xh = Bh(423),
-       Vh = Bh(7325),
-       kh = Bh(2275),
-       Oh = Bh(7456);
+     var pK = iK(432),
+       aK = iK(7529),
+       AK = iK(2373),
+       XK = iK(7649);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${hh}; ${Bh?`os ${Bh.os}, gpu ${null!==(Vh=Bh.gpuFamily)&&void 0!==Vh?Vh:"unknown"} ${null!==(kh=Bh.gpuModel)&&void 0!==kh?kh:"unknown"}`:"device unknown"}, version ${xh.c}; ${bh}`
+       return `${KK}; ${iK?`os ${iK.os}, gpu ${null!==(aK=iK.gpuFamily)&&void 0!==aK?aK:"unknown"} ${null!==(AK=iK.gpuModel)&&void 0!==AK?AK:"unknown"}`:"device unknown"}, version ${pK.b}; ${wK}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const Bh = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.backend) && void 0 !== bh ? bh : "none";
+       const iK = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.backend) && void 0 !== wK ? wK : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, kh.h)("renderprobe", `decode and particle probes not run: the renderer is ${Bh}, and they read WebGL2's draws`)
+         return void(0, AK.l)("renderprobe", `decode and particle probes not run: the renderer is ${iK}, and they read WebGL2's draws`)
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of Rh)(0, Oh.g)(xh, oh, ["1", "pending"], Zh, vh).then((hh => {
-         void 0 !== hh && (0, kh.h)("renderprobe", nh(Wh, hh, (0, Vh.b)(!1)))
+         of QK)(0, XK.h)(pK, UK, ["1", "pending"], rK, VK).then((KK => {
+         void 0 !== KK && (0, AK.l)("renderprobe", WK(vK, KK, (0, aK.e)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   66040: (hh, bh, Bh) => {
+   66059: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var xh = Bh(410),
-       Vh = Bh(4609),
-       kh = Bh(54807);
+     var pK = iK(425),
+       aK = iK(4738),
+       AK = iK(54842);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (hh.metaInfo === xh.e || "Iron Guardian" === hh.type || "Gold Guardian" === hh.type) return !0;
+       if (KK.metaInfo === pK.b || "Iron Guardian" === KK.type || "Gold Guardian" === KK.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const xh = (0, Vh.d)(hh);
+         const pK = (0, aK.g)(KK);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   8129: (hh, bh, Bh) => {
+   8350: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var xh = Bh(19),
-       Vh = Bh(2275);
+     var pK = iK(26),
+       aK = iK(2373);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${Rh[hh]} ${bh}`
+       return `${QK[KK]} ${wK}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [Hh(Vh, `${kh?`${hh[Vh]} -> ${bh[Vh]}`:String(bh[Vh])}${Oh?` (via ${Bh[Vh]}..${xh[Vh]})`:""}`)]
+         return [jK(aK, `${AK?`${KK[aK]} -> ${wK[aK]}`:String(wK[aK])}${XK?` (via ${iK[aK]}..${pK[aK]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const Bh = (null !== (bh = hh.getAttribute("class")) && void 0 !== bh ? bh : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${hh.tagName.toLowerCase()}${Bh?`.${Bh}`:""}`
+       const iK = (null !== (wK = KK.getAttribute("class")) && void 0 !== wK ? wK : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${KK.tagName.toLowerCase()}${iK?`.${iK}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== hh && Bh.push(`${hh} on ${Kh(xh)}`)
+         "auto" !== KK && iK.push(`${KK} on ${PK(pK)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${Kh(hh)} touch-action ${bh(hh)}${Bh.length>0?` (${Bh.join(", ")})`:""}`
+       return `${PK(KK)} touch-action ${wK(KK)}${iK.length>0?` (${iK.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === vh) return this.capped = !0, void this.deps.log(`further changes unlogged: ${vh} lines logged`);
+           if (this.lines === VK) return this.capped = !0, void this.deps.log(`further changes unlogged: ${VK} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const th = null === Zh ? "no touch yet" : `touch on ${Zh.text}, ${Math.round(this.burstStartMs-Zh.atMs)} ms before`,
-             mh = null === Vh ? "" : `; inner scroll ${Kh(Vh)} scrollTop ${Wh(Vh.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(hh-this.burstStartMs)} ms; ${th}${mh}: ${fh(xh,Bh,Rh,oh)}`)
-         }, this.last = hh.read(), this.low = this.last, this.high = this.last, hh.log(`start: ${th(this.last)}`)
+           const tK = null === rK ? "no touch yet" : `touch on ${rK.text}, ${Math.round(this.burstStartMs-rK.atMs)} ms before`,
+             uK = null === aK ? "" : `; inner scroll ${PK(aK)} scrollTop ${vK(aK.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(KK-this.burstStartMs)} ms; ${tK}${uK}: ${RK(pK,iK,QK,UK)}`)
+         }, this.last = KK.read(), this.low = this.last, this.high = this.last, KK.log(`start: ${tK(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = Xh(this.low, xh, Math.min), this.high = Xh(this.high, xh, Math.max), this.innerScrolled = null !== hh && void 0 !== hh ? hh : this.innerScrolled
+         this.low = cK(this.low, pK, Math.min), this.high = cK(this.high, pK, Math.max), this.innerScrolled = null !== KK && void 0 !== KK ? KK : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === xh.d.get("gameState"),
+         inGame: () => "inGame" === pK.e.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, Vh.h)("scroll", hh)
+           (0, aK.l)("scroll", KK)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (200 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   14184: (hh, bh, Bh) => {
+   14429: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L6-L9) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L6-L9)

```diff
-       c: () => nh,
-       e: () => oh,
-       i: () => vh,
-       m: () => Oh,
+       d: () => WK,
+       h: () => UK,
+       l: () => VK,
+       n: () => XK,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var xh = Bh(1032);
+     var pK = iK(1026);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${kh}, frozen from iOS 26`
+           why: `the user agent says ${AK}, frozen from iOS 26`
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === bh.source) return bh.why ? `? (${bh.why})` : "?";
-       const Bh = "client_hints" === bh.source && "windows" === hh.os ? `${Zh(bh.version)}, ` : "";
-       return `${bh.version} (${Bh}${kh[bh.source]})`
+       if ("none" === wK.source) return wK.why ? `? (${wK.why})` : "?";
+       const iK = "client_hints" === wK.source && "windows" === KK.os ? `${rK(wK.version)}, ` : "";
+       return `${wK.version} (${iK}${AK[wK.source]})`
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (bh = hh.fullVersionList) && void 0 !== bh ? bh : []).filter((hh => {
+       return (null !== (wK = KK.fullVersionList) && void 0 !== wK ? wK : []).filter((KK => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== bh ? bh : Bh[0];
-       return null !== xh && void 0 !== xh ? xh : null
+         }))) && void 0 !== wK ? wK : iK[0];
+       return null !== pK && void 0 !== pK ? pK : null
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${bh} ${Bh}`
+         return `${wK} ${iK}`
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${hh.platform} ${hh.platformVersion||"?"}, ${bh.join(", ")||"?"}, ${hh.architecture||"?"} ${hh.bitness||"?"}-bit, model ${hh.model||"?"}, mobile ${hh.mobile}`
+       return `${KK.platform} ${KK.platformVersion||"?"}, ${wK.join(", ")||"?"}, ${KK.architecture||"?"} ${KK.bitness||"?"}-bit, model ${KK.model||"?"}, mobile ${KK.mobile}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   43300: (hh, bh, Bh) => {
+   43307: (KK, wK, iK) => {
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var xh = Bh(6183),
-       Vh = Bh(43304),
-       kh = Bh(43286);
+     var pK = iK(6341),
+       aK = iK(43310),
+       AK = iK(43294);
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let Bh = fh(`?${bh}`).slice(1);
-       return Bh === bh && (Bh = th(bh)), Bh === bh ? hh : encodeURIComponent(Bh)
+       let iK = RK(`?${wK}`).slice(1);
+       return iK === wK && (iK = tK(wK)), iK === wK ? KK : encodeURIComponent(iK)
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const kh = (null !== (Vh = Hh(Bh)) && void 0 !== Vh ? Vh : Bh).toLowerCase();
-         if (vh.has(kh)) return `${bh}${Bh}=${Rh}`;
-         if (Zh.has(kh) && "" !== xh) return `${bh}${Bh}=<masked>`;
+         const AK = (null !== (aK = jK(iK)) && void 0 !== aK ? aK : iK).toLowerCase();
+         if (VK.has(AK)) return `${wK}${iK}=${QK}`;
+         if (rK.has(AK) && "" !== pK) return `${wK}${iK}=<masked>`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return Oh === xh ? hh : `${bh}${Bh}=${Oh}`
-       })).replace(oh, `$1${Rh}`) : hh
+         return XK === pK ? KK : `${wK}${iK}=${XK}`
+       })).replace(UK, `$1${QK}`) : KK
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return Th.test(hh) ? Rh : fh(hh)
+       return sK.test(KK) ? QK : RK(KK)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               Bh && "object" === typeof Bh && (bh.type === xh.c.Plugin && "string" === typeof hh.plugin && hh.plugin.includes("console") ? lh(Bh) : wh(Bh))
+               iK && "object" === typeof iK && (wK.type === pK.d.Plugin && "string" === typeof KK.plugin && KK.plugin.includes("console") ? qK(iK) : YK(iK))
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === xh ? bh.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Lh.has(xh) && "A" !== Bh.tagName ? Kh(hh, bh) : ih.has(xh) || Yh.has(xh) || xh.startsWith("data-pad-") && !Qh.has(xh) ? bh : bh.replace(/\S/g, "*")
+       return "style" === pK ? wK.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : hK.has(pK) && "A" !== iK.tagName ? PK(KK, wK) : IK.has(pK) || LK.has(pK) || pK.startsWith("data-pad-") && !HK.has(pK) ? wK : wK.replace(/\S/g, "*")
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [Bh = "", ...xh] = bh.pathname.split("/").slice(1), Vh = `/${Bh}${xh.some((hh=>""!==hh))?"/*":""}`;
-       return hh.startsWith("/") ? Vh : `${bh.origin}${Vh}`
+       const [iK = "", ...pK] = wK.pathname.split("/").slice(1), aK = `/${iK}${pK.some((KK=>""!==KK))?"/*":""}`;
+       return KK.startsWith("/") ? aK : `${wK.origin}${aK}`
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(hh.properties.$snapshot_data), Sh(hh.properties), "$screen" === hh.event && String(hh.properties.$screen_name).startsWith("custom: ") && (hh.properties.$screen_name = `custom: ${String(hh.properties.game_analytics_id)}`), Sh(hh.properties.$set), Sh(hh.properties.$set_once … [truncated]
+       }(KK.properties.$snapshot_data), JK(KK.properties), "$screen" === KK.event && String(KK.properties.$screen_name).startsWith("custom: ") && (KK.properties.$screen_name = `custom: ${String(KK.properties.game_analytics_id)}`), JK(KK.properties.$set), JK(KK.properties.$set_once … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const Nh = xh.f.map((hh => `.${hh}`)).join(", "),
+     const OK = pK.i.map((KK => `.${KK}`)).join(", "),
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== bh && void 0 !== bh && bh.closest(Nh) && !bh.closest(gh) ? hh : hh.replace(/\S/g, "*")
+       return null !== wK && void 0 !== wK && wK.closest(OK) && !wK.closest(dK) ? KK : KK.replace(/\S/g, "*")
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: hh.showsChat ? Dh : null,
+             maskTextFn: KK.showsChat ? xK : null,
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...ch, (bh = hh.ownOrigins, `img[src^="http"]${bh.map((hh=>`:not([src^="${hh}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: hh.showsChat ? gh : `${gh}, ${Nh}`,
+             blockSelector: [...ZK, (wK = KK.ownOrigins, `img[src^="http"]${wK.map((KK=>`:not([src^="${KK}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: KK.showsChat ? dK : `${dK}, ${OK}`,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: hh.showsInputs ? qh : null
+             maskInputFn: KK.showsInputs ? oK : null
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var Gh = Bh(6260),
-       yh = Bh(7317),
-       Ph = Bh(7331),
-       rh = Bh(925),
-       Uh = Bh(933),
-       Ah = Bh(6239),
-       Mh = Bh(2280),
-       Eh = Bh(14184),
-       uh = Bh(14179),
-       hb = Bh(87),
-       bb = Bh(944),
-       Bb = Bh(1043),
-       xb = Bh(946),
-       Vb = Bh(7359);
+     var SK = iK(6423),
+       mK = iK(7522),
+       TK = iK(7532),
+       GK = iK(900),
+       EK = iK(905),
+       kK = iK(6402),
+       lK = iK(2380),
+       nK = iK(14429),
+       BK = iK(14420),
+       Kw = iK(96),
+       ww = iK(923),
+       iw = iK(1036),
+       pw = iK(929),
+       aw = iK(7553);
```
