# Changed — Bundle Modifications Report (Part 016 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `16 / 100` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 34. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L306-L344` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L776-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L776-L777) · [Before (L306-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L306-L344)

```diff
-       details() {
-         var ZZ, fZ;
-         const QZ = this.memory.memoryBytes(),
-           sZ = {
-             wasmMemoryNow: `${(0,aZ.h)(QZ)} MiB`,
-             wasmMemoryMiB: String(Math.floor(QZ / aZ.f))
-           };
-         null !== this.joinReserveTaken && (sZ.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sZ.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const GZ = this.main;
-         if (GZ) {
-           sZ.wasmMemoryMain = LZ(GZ);
-           const ZZ = Math.max(0, GZ.peakLiveBytes - this.ballastPeakBytes),
-             fZ = 0 === this.peakStoredChunks ? "-" : (ZZ / this.peakStoredChunks / aZ.e).toFixed(1);
-           sZ.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${fZ} KiB`
-         }
-         for (const [aZ, {
- ... (23 more removed lines; see GitHub link above)
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L346-L353` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L779-L780) · [Before (L346-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L346-L353)

```diff
-       workersMemoryBytes() {
-         let ZZ = 0;
-         for (const {
-             stats: fZ,
-             gone: QZ
-           }
-           of this.workers.values()) ZZ += QZ ? 0 : fZ.memoryBytes;
-         return ZZ
+       hasAutoRetry() {
+         return this.autoRetriesLeft > 0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L355-L356` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L782-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L782-L783) · [Before (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L355-L356)

```diff
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       takeAutoRetry() {
+         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L358-L364` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L785-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L785-L787) · [Before (L358-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L358-L364)

```diff
-       checkGcPressure(ZZ) {
-         const fZ = this.gcPressure;
-         if (null === fZ) return;
-         if (null !== fZ.nextAt || "undefined" !== typeof document && document.hidden || (fZ.nextAt = ZZ + 6e4), null === fZ.nextAt || ZZ < fZ.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const QZ = fZ.highEpisode();
-         null !== QZ && QZ !== fZ.shedEpisode && (fZ.shedEpisode = QZ, fZ.nextAt = ZZ + 3e4, this.shedFor("gcPressure"))
+       async waitToRetry(hh) {
+         const bh = 1e3 + 2e3 * this.deps.random();
+         return await this.deps.sleep(bh, hh).then((() => !0), (() => !1))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L366-L367` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L789-L790) · [Before (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L366-L367)

```diff
-       step() {
-         this.reserveStep(NZ, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       afterAutoRetryJoined(hh) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", hh)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L369-L370` → after: `L792-L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L792-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L792-L798) · [Before (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L369-L370)

```diff
-       reserveStep(ZZ, fZ) {
-         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ZZ)), fZ)
+       afterAutoRetryFailed(hh) {
+         if (!this.deps.enabled) return;
+         if (null === hh) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
+         const {
+           joinFailure: bh
+         } = hh;
+         void 0 === bh ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === bh.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", bh.code) : this.deps.report("game_server_route", `cf_retry_failed:${bh.at}`, bh.code)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L372-L373` → after: `L800-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L800-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L800-L803) · [Before (L372-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L372-L373)

```diff
-       ballastOn() {
-         return null !== this.shedding
+       afterMatchmade(hh) {
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const bh = (0, xh.k)(Xh(hh));
+         this.deps.report("game_server_route", bh ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L375-L379` → after: `L805-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L805-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L805-L810) · [Before (L375-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L375-L379)

```diff
-       takeBallast(ZZ) {
-         if (!this.ballastOn() || null === this.joinReserveTaken) return null;
-         this.ballastCheckAt = ZZ + 1e3;
-         const fZ = this.call((() => this.memory.takeBallast()), 0);
-         return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, fZ), fZ
+       async checkStalledJoin(hh, bh, Bh) {
+         const xh = Xh(hh);
+         if (!this.deps.enabled || !this.checksJoinsTo(xh) || !await this.deps.seatLegs.whenSlow(bh)) return null;
+         const Vh = this.deps.seatLegs.answered,
+           kh = await this.check(xh);
+         return Bh() ? this.settle(kh) ? "blocked" : "reported" : "blocked" !== kh.outcome || bh.aborted || this.deps.seatLegs.answered !== Vh ? null : (this.settle(kh), "blocked")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L381-L383` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L812-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L812-L813) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L381-L383)

```diff
-       stepForBallast(ZZ) {
-         const fZ = this.reserveStep(IZ, !1);
-         this.stopped || (fZ ? 0 !== this.takeBallast(ZZ) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
+       afterAliasJoinLeft(hh) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", hh)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L385-L386` → after: `L815-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L815-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L815-L829) · [Before (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L385-L386)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       afterJoined(hh) {
+         if (!this.deps.enabled) return;
+         this.aliasFailedAt = null;
+         const bh = Xh(hh),
+           Bh = (0, xh.k)(bh);
+         if (!Bh && !(0, xh.o)(bh)) return;
+         Bh && this.deps.report("game_server_route", "cf_join", 0);
+         const Vh = Bh || this.deps.random() < .01,
+           kh = this.deps.sampledPage && !this.directRttTimed;
+         if (!Vh && !kh) return;
+         this.directRttTimed = !0;
+         const Oh = Bh ? (0, xh.i)(bh) : bh;
+         this.deps.delay(2e4).then((async () => {
+           await this.reportRtt(Oh, "direct", "direct_failed"), Vh && await this.reportRtt((0, xh.f)(Oh), "cf", "cf_failed")
+         }))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L388-L389` → after: `L831-L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L831-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L831-L840) · [Before (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L388-L389)

```diff
-       stopSteps(ZZ) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ZZ}: frames grow on demand from here`)
+       async afterAliasJoinFailed(hh, bh, Bh) {
+         var xh;
+         let {
+           gameServerUnreachable: Vh,
+           joinFailure: kh
+         } = bh;
+         return void 0 === kh ? null : "refused" === kh.at ? (this.deps.report("game_server_route", "cf_join_refused", kh.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kh.at}`, kh.code), null !== Bh && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+           route: "direct",
+           until: this.deps.now() + 36e5
+         }), null))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L391` → after: `L842-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L842-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L842-L860) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L391)

```diff
-       shedFor(ZZ) {
+       checksJoinsTo(hh) {
+         return (0, xh.o)(hh) && "direct" !== this.heldRoute()
+       }
+       settle(hh) {
+         let {
+           outcome: bh,
+           cfMs: Bh
+         } = hh;
+         return this.deps.report("game_server_route", bh, Bh), "blocked" === bh && (this.store({
+           route: "cloudflare",
+           until: this.deps.now() + 1728e5
+         }), !0)
+       }
+       async check(hh) {
+         const bh = this.probeHost((0, xh.f)(hh));
+         if ("none" !== (await this.probeHost(hh)).answer) return {
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L393-L409` → after: `L862-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L862-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L862-L873) · [Before (L393-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L393-L409)

```diff
-           shedding: fZ
-         } = this;
-         if (null === fZ) return;
-         this.pendingSince = null;
-         const QZ = this.call((() => fZ.shed(ZZ)), null);
-         if (this.stopped) return;
-         if (null === QZ) return void(CZ(ZZ) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = QZ, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const aZ = "gcPressure" === ZZ ? ++this.gcSheds : this.sheds - this.gcSheds;
-         fZ.report(ZZ, aZ, this.details())
-       }
-       call(ZZ, fZ) {
-         if (this.stopped) return fZ;
-         try {
-           return ZZ()
-         } catch (QZ) {
- ... (1 more removed lines; see GitHub link above)
+           answer: Bh,
+           ms: Vh
+         } = await bh;
+         return "ours" !== Bh && "ipv6Refused" !== Bh ? {
+           outcome: "cf_unreachable",
+           cfMs: 0
+         } : "none" !== (await this.probeHost(hh)).answer ? {
+           outcome: "direct_reachable",
+           cfMs: Vh
+         } : {
+           outcome: "ipv6Refused" === Bh ? "blocked_ipv6" : "blocked",
+           cfMs: Vh
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L415-L416` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L1127-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L1127-L1128) · [Before (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L415-L416)

```diff
-       const fZ = (ZZ, fZ) => `${ZZ}/${(0,aZ.h)(fZ)}`;
-       return `memory ${(0,aZ.h)(ZZ.memoryBytes)} live ${(0,aZ.h)(ZZ.liveBytes)} peak ${(0,aZ.h)(ZZ.peakLiveBytes)} unused ${(0,aZ.h)(ZZ.unusedBytes)} ceiling ${(0,aZ.h)(ZZ.ceilingBytes)} MiB; grows upFront ${fZ(ZZ.grows.upFront,ZZ.grownBytes.upFront)} ahead ${fZ(ZZ.grows.ahead,ZZ … [truncated]
+       var bh, Bh;
+       return null !== (bh = null === (Bh = (0, xh.q)(hh)) || void 0 === Bh ? void 0 : Bh.defaultListedVariation) && void 0 !== bh ? bh : hh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L8) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L6)

```diff
-   43544: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getShaderKitDownloads: () => gZ
+   10149: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh,
+       d: () => Vh,
+       g: () => kh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L20` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L10-L13) · [Before (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L20)

```diff
-     var aZ = QZ(10138);
-     const sZ = "low high ultra".split(" ");
- 
-     function GZ(ZZ, fZ) {
-       var QZ, aZ;
-       const sZ = null !== (QZ = null === (aZ = /^\/\/ ?(.*)$/m.exec(fZ)) || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== QZ ? QZ : "";
-       return {
-         name: ZZ,
-         fileName: ZZ,
-         detail: /^[^.]*\.?/.exec(sZ)[0],
-         blob: () => new Blob([fZ], {
-           type: "text/plain"
-         })
+     var xh = Bh(1093);
+     class Vh extends Error {
+       constructor(hh) {
+         super("The game server didn't answer in time"), this.leg = hh, this.name = "SeatRequestTimedOut"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L23-L26` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L16-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L16-L64) · [Before (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L23-L26)

```diff
- 
-     function pZ(ZZ) {
-       const fZ = sZ.indexOf(ZZ.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === fZ ? sZ.length : fZ
+     const kh = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const hh of this.waiting) hh()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L29-L30` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L88-L89) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L29-L30)

```diff
-     function yZ(ZZ, fZ) {
-       return ZZ.name.localeCompare(fZ.name)
+     function Rh(hh) {
+       return Math.floor(Vh * hh / kh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L34-L72` → after: `L93-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L93-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L93-L97) · [Before (L34-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L34-L72)

```diff
-       const fZ = new Map,
-         QZ = [];
-       for (const [aZ, pZ] of ZZ) {
-         var sZ;
-         const ZZ = aZ.indexOf("/");
-         if (-1 === ZZ) {
-           aZ.endsWith(".wgsl") && QZ.push(GZ(aZ, pZ));
-           continue
-         }
-         const yZ = aZ.slice(0, ZZ),
-           rZ = null !== (sZ = fZ.get(yZ)) && void 0 !== sZ ? sZ : new Map;
-         rZ.set(aZ.slice(ZZ + 1), pZ), fZ.set(yZ, rZ)
-       }
-       const rZ = [...fZ].map((ZZ => {
-           let [fZ, QZ] = ZZ;
-           return function(ZZ, fZ) {
- ... (23 more removed lines; see GitHub link above)
+       const bh = oh(hh);
+       let Bh = xh.l.maxChunkHorizAddDistance,
+         Vh = xh.l.maxChunkVertAddDistance;
+       if (Wh(Bh + 1, Vh + 1) <= bh) return null;
+       for (; Wh(Bh + 1, Vh + 1) > bh && (Bh > 0 || Vh > 0);) Bh > Vh ? Bh-- : Vh--;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L74-L76` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L99-L100) · [Before (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L74-L76)

```diff
-         packs: rZ.filter((ZZ => !NZ(ZZ))).sort(((ZZ, fZ) => gZ(fZ) - gZ(ZZ) || yZ(ZZ, fZ))),
-         presets: rZ.filter(NZ).sort(((ZZ, fZ) => pZ(ZZ) - pZ(fZ) || yZ(ZZ, fZ))),
-         apiFiles: QZ
+         horizontal: Bh,
+         vertical: Vh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L81-L82` → after: `L104-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L104-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L104-L120) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L81-L82)

```diff
-     function gZ() {
-       return rZ(new Map(NZ.keys().filter((ZZ => ZZ.startsWith("./"))).sort().map((ZZ => [ZZ.slice(2), NZ(ZZ)]))))
+     function oh(hh) {
+       return hh - Math.floor(hh / 6)
+     }
+ 
+     function Wh(hh, bh) {
+       const Bh = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && bh >= 2 && hh >= 2.5,
+         xh = Math.max(hh, bh);
+       let Vh = 0;
+       for (let kh = -xh; kh <= xh; kh++)
+         for (let Oh = -xh; Oh <= xh; Oh++)
+           for (let vh = -xh; vh <= xh; vh++) Th(hh, bh, kh, Bh && 1 === Math.abs(Oh) ? 0 : Oh, vh) && Vh++;
+       return Vh
+     }
+ 
+     function Th(hh, bh, Bh, xh, Vh) {
+       const kh = Bh * Bh + Vh * Vh;
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L85` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L123) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L85)

```diff
-   10138: (ZZ, fZ, QZ) => {
+   42285: (hh, bh, Bh) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L87` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L125-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L125-L129) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L87)

```diff
-       c: () => GZ
+       b: () => Lh,
+       g: () => Ch,
+       k: () => mh,
+       l: () => Yh,
+       r: () => Th
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L89-L95` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L131-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L139) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L89-L95)

```diff
-     const aZ = Array.from({
-       length: 256
-     }, ((ZZ, fZ) => {
-       let QZ = fZ;
-       for (let aZ = 0; aZ < 8; aZ++) QZ = 1 & QZ ? 3988292384 ^ QZ >>> 1 : QZ >>> 1;
-       return QZ >>> 0
-     }));
+     var xh = Bh(41996),
+       Vh = Bh(42270);
+     const kh = 64 * xh.b,
+       Oh = 40 * xh.c,
+       vh = 36 * xh.c,
+       Zh = 20 * xh.c,
+       Rh = 2 * xh.c,
+       nh = 5 * xh.c,
+       oh = 3 * xh.c;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L98-L100` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L142) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L98-L100)

```diff
-       let fZ = 4294967295;
-       for (const QZ of ZZ) fZ = aZ[255 & (fZ ^ QZ)] ^ fZ >>> 8;
-       return (4294967295 ^ fZ) >>> 0
+       return "footprint" !== hh && "gcPressure" !== hh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L104-L129` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L146) · [Before (L104-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L104-L129)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const QZ = new TextEncoder,
-         aZ = {
-           time: (GZ = fZ).getHours() << 11 | GZ.getMinutes() << 5 | Math.floor(GZ.getSeconds() / 2),
-           date: Math.max(1980, GZ.getFullYear()) - 1980 << 9 | GZ.getMonth() + 1 << 5 | GZ.getDate()
-         };
-       var GZ;
-       const pZ = [],
-         yZ = [];
-       let rZ = 0;
-       for (const KZ of ZZ) {
-         const ZZ = QZ.encode(KZ.name),
-           fZ = QZ.encode(KZ.text),
-           GZ = sZ(fZ),
-           NZ = new DataView(new ArrayBuffer(30));
-         NZ.setUint32(0, 67324752, !0), NZ.setUint16(4, 20, !0), NZ.setUint16(6, 2048, !0), NZ.setUint16(8, 0, !0), NZ.setUint16(10, aZ.time, !0), NZ.setUint16(12, aZ.date, !0), NZ.setUint32(14, GZ, !0), NZ.setUint32(18, fZ.length, !0), NZ.setUint32(22, fZ.length, !0), NZ.setUint1 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       return Wh(hh) ? "wasm memory was refused" : "gcPressure" === hh ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L131-L181` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L148-L152) · [Before (L131-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L181)

```diff
-   },
-   43553: (ZZ, fZ, QZ) => {
-     var aZ = {
-       "./bloxd-api.wgsl": 8329,
-       "./clouds/clouds.wgsl": 43558,
-       "./clouds/pack.json": 43564,
-       "./clouds/pack.wgsl": 43572,
-       "./crack/pack.json": 43574,
-       "./crack/pack.wgsl": 43583,
-       "./default/pack.json": 43592,
-       "./default/pack.wgsl": 8333,
-       "./dissolve/pack.json": 43598,
-       "./dissolve/pack.wgsl": 43602,
-       "./invert/pack.json": 43605,
-       "./invert/pack.wgsl": 43608,
-       "./preset_high/clouds.wgsl": 43617,
- ... (35 more removed lines; see GitHub link above)
+     const Hh = 2 * xh.c,
+       th = 4 * xh.c,
+       fh = 35 * xh.c + Hh + th,
+       Xh = 6.5 * xh.c,
+       Kh = 132.5 * xh.b;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L184-L185` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L155-L156) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L184-L185)

```diff
-       var fZ = GZ(ZZ);
-       return QZ(fZ)
+       const bh = Xh + (0, Vh.q)(hh) + hh * Kh;
+       return Math.ceil((2 * fh + bh) / kh) * kh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L189-L191` → after: `L169-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L169-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L169-L397) · [Before (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L189-L191)

```diff
-       if (!QZ.o(aZ, ZZ)) {
-         var fZ = new Error("Cannot find module '" + ZZ + "'");
-         throw fZ.code = "MODULE_NOT_FOUND", fZ
+       return hh >= Vh.e ? wh : lh
+     }
+     const ih = 2 * kh;
+ 
+     function Yh(hh, bh, Bh) {
+       return hh + bh + ih > Bh
+     }
+     const Qh = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? hh => {
+         requestIdleCallback(hh)
+       } : null
+     };
+     class Lh {
+       constructor(hh, bh, Bh) {
+         let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qh;
+ ... (213 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L195-L329` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L400-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/172.js#L400-L404) · [Before (L195-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/172.js#L195-L329)

```diff
-     sZ.keys = function() {
-       return Object.keys(aZ)
-     }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 43553
-   },
-   43558: ZZ => {
-     ZZ.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43564: ZZ => {
-     ZZ.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43572: ZZ => {
-     ZZ.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43574: ZZ => {
-     ZZ.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (119 more removed lines; see GitHub link above)
+ 
+     function ph(hh) {
+       const bh = (hh, bh) => `${hh}/${(0,xh.f)(bh)}`;
+       return `memory ${(0,xh.f)(hh.memoryBytes)} live ${(0,xh.f)(hh.liveBytes)} peak ${(0,xh.f)(hh.peakLiveBytes)} unused ${(0,xh.f)(hh.unusedBytes)} ceiling ${(0,xh.f)(hh.ceilingBytes)} MiB; grows upFront ${bh(hh.grows.upFront,hh.grownBytes.upFront)} ahead ${bh(hh.grows.ahead,hh … [truncated]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L75` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6) · [Before (L4-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L75)

```diff
-   42852: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => rZ,
-       d: () => uZ,
-       h: () => gZ,
-       i: () => yZ,
-       l: () => IZ,
-       o: () => vZ,
-       p: () => pZ,
-       s: () => KZ
-     });
-     var aZ = QZ(7364);
-     let sZ = !1;
-     const GZ = new Set;
- 
-     function pZ(ZZ) {
- ... (56 more removed lines; see GitHub link above)
+   43426: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getShaderKitDownloads: () => nh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L77-L82` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L9) · [Before (L77-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L77-L82)

```diff
-     let aZ = !1;
-     const sZ = [];
- 
-     function GZ() {
-       return aZ
-     }
+     var xh = Bh(10157);
+     const Vh = "low high ultra".split(" ");
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L84-L130` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L11-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L11-L19) · [Before (L84-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L84-L130)

```diff
-     function pZ(ZZ) {
-       if (aZ === ZZ) return !1;
-       aZ = ZZ;
-       for (const fZ of sZ) fZ();
-       return !0
-     }
- 
-     function yZ(ZZ) {
-       sZ.push(ZZ)
-     }
-   },
-   43390: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => aZ
-     });
-     class aZ {
- ... (31 more removed lines; see GitHub link above)
+     function kh(hh, bh) {
+       var Bh, xh;
+       const Vh = null !== (Bh = null === (xh = /^\/\/ ?(.*)$/m.exec(bh)) || void 0 === xh ? void 0 : xh[1]) && void 0 !== Bh ? Bh : "";
+       return {
+         name: hh,
+         fileName: hh,
+         detail: /^[^.]*\.?/.exec(Vh)[0],
+         blob: () => new Blob([bh], {
+           type: "text/plain"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L142` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L25-L26) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L142)

```diff
-       return ZZ < 15 ? "<15" : ZZ < 30 ? "15-30" : ZZ < 50 ? "30-50" : "50+"
+       const bh = Vh.indexOf(hh.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === bh ? Vh.length : bh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L145-L146` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L29-L30) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L145-L146)

```diff
-     function GZ(ZZ) {
-       return Math.round(10 * ZZ) / 10
+     function vh(hh, bh) {
+       return hh.name.localeCompare(bh.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L156-L164` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L34-L36) · [Before (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L156-L164)

```diff
-       if ("error" === ZZ.type) {
-         const {
-           error: fZ,
-           filename: QZ
-         } = ZZ;
-         return fZ instanceof Error && (QZ.startsWith(window.location.origin) || QZ.startsWith("wasm://"))
-       }
-       const fZ = ZZ.reason;
-       if (fZ instanceof Error) {
+       const bh = new Map,
+         Bh = [];
+       for (const [xh, Oh] of hh) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L166-L290` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L38-L41) · [Before (L166-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L166-L290)

```diff
-         const ZZ = `${fZ.name}: ${fZ.message}`;
-         return !(0, aZ.s)(null !== (QZ = fZ.stack) && void 0 !== QZ ? QZ : "") && !(0, aZ.l)(ZZ) && !(0, aZ.p)(ZZ)
-       }
-       return "string" === typeof fZ && !(0, aZ.l)(fZ)
-     }
-   },
-   43375: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => XZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(2671),
-       GZ = QZ(42760),
-       pZ = QZ(23),
-       yZ = QZ(2126),
-       rZ = QZ(43380),
- ... (109 more removed lines; see GitHub link above)
+         const hh = xh.indexOf("/");
+         if (-1 === hh) {
+           xh.endsWith(".wgsl") && Bh.push(kh(xh, Oh));
+           continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L292-L370` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L43-L67) · [Before (L292-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L292-L370)

```diff
-       }
-       keyUp(ZZ) {
-         const fZ = this.source.now();
-         this.release(ZZ, fZ) && this.updateActionBits(fZ)
-       }
-       setMouseButtons(ZZ, fZ, QZ) {
-         const aZ = ZZ ^ this.mouseButtons;
-         if (0 === aZ) return;
-         const sZ = aZ & ZZ;
-         this.gameButtons = this.gameButtons & ~sZ & ZZ | (QZ ? sZ : 0), this.mouseButtons = ZZ, this.mouseShortcut = fZ;
-         for (const [GZ, pZ] of cZ) 0 !== (aZ & GZ) && (0 === (ZZ & GZ) ? this.keyUp((0, zZ.d)(pZ)) : !this.typing && this.source.isInPlay() && this.keyDown(pZ, fZ))
-       }
-       reconcile() {
-         const ZZ = this.playStateChangedAtMs,
-           fZ = this.typingTarget;
-         if (this.updateTyping(function(ZZ) {
- ... (63 more removed lines; see GitHub link above)
+         const vh = xh.slice(0, hh),
+           Zh = null !== (Vh = bh.get(vh)) && void 0 !== Vh ? Vh : new Map;
+         Zh.set(xh.slice(hh + 1), Oh), bh.set(vh, Zh)
+       }
+       const Zh = [...bh].map((hh => {
+           let [bh, Bh] = hh;
+           return function(hh, bh) {
+             var Bh;
+             const Vh = bh.get("pack.json");
+             return {
+               name: Vh && null !== (Bh = JSON.parse(Vh).name) && void 0 !== Bh ? Bh : hh,
+               fileName: `${hh}.zip`,
+               detail: [...bh.keys()].join(", "),
+               blob: () => {
+                 const Bh = (0, xh.d)([...bh].map((bh => {
+                   let [Bh, xh] = bh;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L372-L388` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L76) · [Before (L372-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L372-L388)

```diff
-           }
-           return {
-             bound: QZ,
-             actionBits: aZ
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(ZZ) {
-         this.typingTarget = ZZ, this.setTyping(this.source.isTyping(ZZ))
-       }
-       setTyping(ZZ) {
-         ZZ && !this.typing ? (this.typing = !0, this.releaseAll()) : !ZZ && this.typing && this.playStateChanged(), this.typing = ZZ
-       }
-       emit(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         const pZ = zZ.c[ZZ];
-         this.lastRecordMs = Math.max(this.lastRecordMs, GZ);
- ... (1 more removed lines; see GitHub link above)
+           }(bh, Bh)
+         })),
+         Rh = hh => /^preset_/.test(hh.fileName),
+         nh = hh => Number(/^default\.zip$/.test(hh.fileName));
+       return {
+         packs: Zh.filter((hh => !Rh(hh))).sort(((hh, bh) => nh(bh) - nh(hh) || vh(hh, bh))),
+         presets: Zh.filter(Rh).sort(((hh, bh) => Oh(hh) - Oh(bh) || vh(hh, bh))),
+         apiFiles: Bh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L391-L404` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L79) · [Before (L391-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L391-L404)

```diff
- 
-     function AZ(ZZ) {
-       var fZ;
-       return null !== (fZ = ZZ.composedPath()[0]) && void 0 !== fZ ? fZ : ZZ.target
-     }
- 
-     function WZ(ZZ, fZ) {
-       return ZZ.push(fZ), () => {
-         const QZ = ZZ.indexOf(fZ); - 1 !== QZ && ZZ.splice(QZ, 1)
-       }
-     }
-     const SZ = "replayInput",
-       LZ = new Set([...vZ.C, ...vZ.j].filter((ZZ => "replayViewerOpen" !== ZZ && "toggleFreeCam" !== ZZ)));
-     let eZ = null;
+     const Rh = Bh(43428);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L407-L429` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L82) · [Before (L407-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L407-L429)

```diff
-       var ZZ;
-       return (null !== (ZZ = sZ.c.get("customButtons")) && void 0 !== ZZ ? ZZ : []).filter(gZ.h).map((ZZ => ZZ.keycode))
-     }
- 
-     function XZ() {
-       return null === eZ && "0" !== String(uZ.j.getItem(SZ)) && (eZ = new bZ({
-         isInPlay: () => "inGame" === aZ.e.get("gameState") && !(0, yZ.o)() && !(0, GZ.d)() && !(0, KZ.c)(),
-         isTyping: NZ.d,
-         getBindings: () => ({
-           ...vZ.s,
-           customButtons: MZ(),
-           pageKeys: (0, rZ.f)()
-         }),
-         ignoredActions: LZ,
-         onBindingsChanged: ZZ => {
-           pZ.l.subscribe("customBindingsChanged", ZZ), sZ.c.subscribe("customButtons", ZZ), sZ.c.subscribeReset(ZZ), (0, rZ.h)(ZZ)
- ... (7 more removed lines; see GitHub link above)
+       return Zh(new Map(Rh.keys().filter((hh => hh.startsWith("./"))).sort().map((hh => [hh.slice(2), Rh(hh)]))))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L432` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L85) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L432)

```diff
-   42858: (ZZ, fZ, QZ) => {
+   10157: (hh, bh, Bh) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L434-L439` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L87) · [Before (L434-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L434-L439)

```diff
-       b: () => pZ,
-       f: () => uZ,
-       j: () => sZ,
-       k: () => yZ,
-       o: () => NZ,
-       q: () => CZ
+       d: () => kh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L441-L444` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L95) · [Before (L441-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L441-L444)

```diff
-     var aZ = QZ(42863);
-     const sZ = "data-camera-fade",
-       GZ = "data-catches-game-presses",
-       pZ = "data-camera-fade-layer";
+     const xh = Array.from({
+       length: 256
+     }, ((hh, bh) => {
+       let Bh = bh;
+       for (let xh = 0; xh < 8; xh++) Bh = 1 & Bh ? 3988292384 ^ Bh >>> 1 : Bh >>> 1;
+       return Bh >>> 0
+     }));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L447-L567` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L98-L100) · [Before (L447-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L447-L567)

```diff
-       return ZZ instanceof Element && ZZ.hasAttribute(GZ)
-     }
-     let rZ = null;
- 
-     function NZ(ZZ) {
-       rZ = ZZ
-     }
- 
-     function gZ() {
-       const ZZ = document.createElement("div"),
-         {
-           style: fZ
-         } = ZZ;
-       return fZ.position = "absolute", fZ.left = "0", fZ.right = "0", fZ.pointerEvents = "none", ZZ
-     }
- 
- ... (105 more removed lines; see GitHub link above)
+       let bh = 4294967295;
+       for (const Bh of hh) bh = xh[255 & (bh ^ Bh)] ^ bh >>> 8;
+       return (4294967295 ^ bh) >>> 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L572-L583` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L111-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L111-L129) · [Before (L572-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L572-L583)

```diff
-       return aZ.set(ZZ, (null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), GZ(), () => {
-         const fZ = aZ.get(ZZ) - 1;
-         0 === fZ ? aZ.delete(ZZ) : aZ.set(ZZ, fZ), GZ()
-       }
-     }
- 
-     function yZ() {
-       return [...aZ.keys()]
-     }
- 
-     function rZ(ZZ) {
-       sZ.push(ZZ)
+       const Oh = [],
+         vh = [];
+       let Zh = 0;
+       for (const Th of hh) {
+         const hh = Bh.encode(Th.name),
+           bh = Bh.encode(Th.text),
+           kh = Vh(bh),
+           Rh = new DataView(new ArrayBuffer(30));
+         Rh.setUint32(0, 67324752, !0), Rh.setUint16(4, 20, !0), Rh.setUint16(6, 2048, !0), Rh.setUint16(8, 0, !0), Rh.setUint16(10, xh.time, !0), Rh.setUint16(12, xh.date, !0), Rh.setUint32(14, kh, !0), Rh.setUint32(18, bh.length, !0), Rh.setUint32(22, bh.length, !0), Rh.setUint1 … [truncated]
+         const nh = new DataView(new ArrayBuffer(46));
+         nh.setUint32(0, 33639248, !0), nh.setUint16(4, 20, !0), nh.setUint16(6, 20, !0), nh.setUint16(8, 2048, !0), nh.setUint16(10, 0, !0), nh.setUint16(12, xh.time, !0), nh.setUint16(14, xh.date, !0), nh.setUint32(16, kh, !0), nh.setUint32(20, bh.length, !0), nh.setUint32(24, b … [truncated]
+       }
+       const Rh = vh.reduce(((hh, bh) => hh + bh.length), 0),
+         nh = new DataView(new ArrayBuffer(22));
+       nh.setUint32(0, 101010256, !0), nh.setUint16(8, hh.length, !0), nh.setUint16(10, hh.length, !0), nh.setUint32(12, Rh, !0), nh.setUint32(16, Zh, !0);
+       const oh = new Uint8Array(Zh + Rh + 22);
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L586-L601` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L132-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L132-L180) · [Before (L586-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L586-L601)

```diff
-   43382: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => uZ,
-       f: () => qZ,
-       i: () => zZ,
-       j: () => gZ,
-       n: () => vZ,
-       r: () => CZ,
-       u: () => NZ,
-       w: () => KZ,
-       z: () => IZ
-     });
-     var aZ = QZ(42048);
-     const sZ = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43428: (hh, bh, Bh) => {
+     var xh = {
+       "./bloxd-api.wgsl": 8333,
+       "./clouds/clouds.wgsl": 43434,
+       "./clouds/pack.json": 43440,
+       "./clouds/pack.wgsl": 43445,
+       "./crack/pack.json": 43448,
+       "./crack/pack.wgsl": 43450,
+       "./default/pack.json": 43452,
+       "./default/pack.wgsl": 8340,
+       "./dissolve/pack.json": 43456,
+       "./dissolve/pack.wgsl": 43463,
+       "./invert/pack.json": 43469,
+       "./invert/pack.wgsl": 43475,
+       "./preset_high/clouds.wgsl": 43483,
+       "./preset_high/common.wgsl": 43491,
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L617-L621` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L184-L185) · [Before (L617-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L617-L621)

```diff
-       pZ = ZZ, rZ = null === ZZ ? sZ : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ
-     }
- 
-     function CZ() {
-       return pZ
+       var bh = kh(hh);
+       return Bh(bh)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L625-L641` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L189-L191) · [Before (L625-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L625-L641)

```diff
-       yZ = ZZ
-     }
- 
-     function vZ() {
-       return yZ
-     }
- 
-     function uZ() {
-       var ZZ, fZ;
-       return !0 === (null === (ZZ = pZ) || void 0 === ZZ || null === (fZ = ZZ.currentViewer) || void 0 === fZ ? void 0 : fZ.inPlayback)
-     }
- 
-     function qZ(ZZ, fZ, QZ) {
-       let sZ = "off";
-       return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.recording) ? sZ = "rec" : fZ ? sZ = "busy" : !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.clipping) && (sZ = "clip"), "off" === sZ && 0 === QZ ? null : {
-         recState: sZ,
- ... (1 more removed lines; see GitHub link above)
+       if (!Bh.o(xh, hh)) {
+         var bh = new Error("Cannot find module '" + hh + "'");
+         throw bh.code = "MODULE_NOT_FOUND", bh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L644-L648` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L195-L197) · [Before (L644-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L644-L648)

```diff
- 
-     function zZ() {
-       var ZZ, fZ;
-       return qZ(null !== (ZZ = null === (fZ = pZ) || void 0 === fZ ? void 0 : fZ.recorder.current) && void 0 !== ZZ ? ZZ : null, rZ.busy(), rZ.memoryBytes())
-     }
+     Vh.keys = function() {
+       return Object.keys(xh)
+     }, Vh.resolve = kh, hh.exports = Vh, Vh.id = 43428
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L650-L661` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L199-L200) · [Before (L650-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L650-L661)

```diff
-   42048: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       f: () => sZ,
-       h: () => GZ
-     });
-     const aZ = 1024,
-       sZ = 1024 * aZ;
- 
-     function GZ(ZZ) {
-       return (ZZ / sZ).toFixed(1)
-     }
+   43434: hh => {
+     hh.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L663-L683` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L202-L203) · [Before (L663-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L663-L683)

```diff
-   10155: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       i: () => GZ,
-       l: () => sZ,
-       p: () => pZ,
-       t: () => rZ,
-       u: () => yZ
-     });
-     const aZ = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       sZ = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       GZ = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       pZ = 3;
- 
-     function yZ(ZZ) {
-       return void 0 === ZZ ? -1 : sZ.indexOf(ZZ)
- ... (5 more removed lines; see GitHub link above)
+   43440: hh => {
+     hh.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L685-L714` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L205-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/173.js#L205-L329) · [Before (L685-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/173.js#L685-L714)

```diff
-   10163: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ,
-       d: () => GZ,
-       h: () => yZ,
-       k: () => NZ
-     });
-     const aZ = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ZZ => `Key${ZZ}`)), ...Array.from({
-         length: 10
-       }, ((ZZ, fZ) => `Digit${fZ}`)), ...Array.from({
-         length: 12
-       }, ((ZZ, fZ) => `F${fZ+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((ZZ, fZ) => `Numpad${fZ}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       sZ = new Map(aZ.map(((ZZ, fZ) => [ZZ, fZ])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43445: hh => {
+     hh.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43448: hh => {
+     hh.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43450: hh => {
+     hh.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43452: hh => {
+     hh.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43456: hh => {
+     hh.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43463: hh => {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   44382: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => hf
+   42804: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Zh,
+       f: () => th,
+       g: () => nh,
+       j: () => vh,
+       n: () => oh,
+       p: () => Hh,
+       t: () => Oh,
+       u: () => Th
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L59` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L17) · [Before (L8-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L59)

```diff
-     QZ(8472), QZ(10169), QZ(10175);
-     var aZ = QZ(74),
-       sZ = QZ(1509),
-       GZ = QZ(8399),
-       pZ = QZ(1829),
-       yZ = QZ(1923),
-       rZ = QZ(1970),
-       NZ = QZ(1909),
-       gZ = QZ(1994),
-       IZ = QZ(10207),
-       CZ = QZ(10212),
-       KZ = QZ(7784),
-       vZ = QZ(10230),
-       uZ = QZ(1581),
-       qZ = QZ(1791),
-       zZ = QZ(1422),
- ... (36 more removed lines; see GitHub link above)
+     var xh = Bh(7411);
+     let Vh = !1;
+     const kh = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L62-L77` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L20-L23) · [Before (L62-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L62-L77)

```diff
-       let {
-         names: fZ,
-         assets: QZ,
-         picked: aZ,
-         onPick: sZ
-       } = ZZ;
-       const GZ = (0, AZ.c)();
-       return (0, LZ.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (GZ ? fZ : fZ.slice(0, eZ)).map((ZZ => (0, LZ.jsx)(MZ, {
-           name: ZZ,
-           assets: QZ,
-           picked: ZZ === aZ,
-           onPick: sZ
-         }, ZZ)))
-       })
+       if (hh !== Vh) {
+         Vh = hh;
+         for (const hh of kh) hh()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L81-L128` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L27-L29) · [Before (L81-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L81-L128)

```diff
-       let {
-         picked: fZ,
-         assets: QZ,
-         onPick: GZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, sZ.J)(), [yZ, rZ] = (0, aZ.useState)((() => (0, JZ.m)(fZ) ? "symbols" : "items")), [NZ, gZ] = (0, aZ.useState)(""), IZ = (0, SZ.m)(NZ), CZ = "" !== IZ, {
-         shown: KZ,
-         total: vZ
-       } = (0, aZ.useMemo)((() => (0, SZ.d)(yZ, IZ)), [yZ, IZ]), uZ = (0, aZ.useMemo)((() => [{
-         value: "items",
-         label: pZ("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: pZ("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       return kh.add(hh), () => {
+         kh.delete(hh)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L137-L166` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L32-L33) · [Before (L137-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L137-L166)

```diff
-     function kZ(ZZ) {
-       let {
-         code: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), [GZ, yZ] = (0, UZ.l)(), rZ = (0, aZ.useRef)(null), NZ = QZ(GZ ? "general:copied" : "general:copy");
-       return (0, LZ.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, LZ.jsx)("pre", {
-           ref: rZ,
-           className: "CodeSnippetText",
-           children: fZ
-         }), (0, LZ.jsx)("button", {
-           type: "button",
-           className: nZ()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function Zh() {
+       return Vh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L168-L180` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L35) · [Before (L168-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L168-L180)

```diff
-     var VZ = QZ(10172);
-     const DZ = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const Rh = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L182-L189` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L37-L38) · [Before (L182-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L182-L189)

```diff
-     function YZ(ZZ, fZ, QZ) {
-       const aZ = JSON.stringify(fZ),
-         {
-           promptMethod: sZ,
-           callback: GZ,
-           idParam: pZ
-         } = DZ[ZZ];
-       return [`// ${QZ.prompt}`, `// ${sZ}(playerId, ${aZ})`, "", GZ, `\tif (${pZ} === ${aZ}) {`, `\t\t// ${QZ.grant}`, "\t}", "}"].join("\n")
+     function nh() {
+       for (const hh of Rh) hh()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L193-L218` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L42-L44) · [Before (L193-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L193-L218)

```diff
-       let {
-         kind: fZ,
-         sku: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, sZ.J)();
-       return (0, LZ.jsxs)(LZ.Fragment, {
-         children: [(0, LZ.jsx)(kZ, {
-           code: YZ(fZ, QZ, {
-             prompt: aZ(`creatorMonetise:codePrompt_${fZ}`),
-             grant: aZ(`creatorMonetise:codeGrant_${fZ}`)
-           })
-         }), (0, LZ.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: VZ.j,
- ... (10 more removed lines; see GitHub link above)
+       return Rh.add(hh), () => {
+         Rh.delete(hh)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L220-L221` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L46) · [Before (L220-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L220-L221)

```diff
-     var FZ = QZ(10440),
-       TZ = QZ(10415);
+     let Wh = null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L224-L356` → after: `L49-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L49-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L49-L81) · [Before (L224-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L224-L356)

```diff
-       let {
-         kind: fZ,
-         product: QZ,
-         statusAction: GZ,
-         form: yZ,
-         assets: rZ,
-         skuFollowsName: gZ,
-         iconFollowsName: IZ,
-         showCode: CZ,
-         problemOf: KZ,
-         update: uZ,
-         showProblem: qZ,
-         onSkuTyped: zZ,
-         onPickIcon: hZ
-       } = ZZ;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       Wh = hh
+     }
+ 
+     function Hh() {
+       null !== Wh ? Wh() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function th() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return Vh || (0, xh.j)(hh)
+     }
+   },
+   13484: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Oh,
+       c: () => kh
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L360-L390` → after: `L85-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L85-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L85-L130) · [Before (L360-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L360-L390)

```diff
-       let {
-         kind: fZ,
-         price: QZ,
-         locked: aZ,
-         problem: GZ,
-         onChange: pZ,
-         onBlur: yZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, sZ.J)();
-       return (0, LZ.jsx)(tZ.c, {
-         label: rZ(`creatorMonetise:priceLabel_${fZ}`),
-         caption: rZ(aZ ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${fZ}`, EZ.i),
-         problem: GZ,
-         children: (0, LZ.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       if (xh === hh) return !1;
+       xh = hh;
+       for (const bh of Vh) bh();
+       return !0
+     }
+ 
+     function vh(hh) {
+       Vh.push(hh)
+     }
+   },
+   43286: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh
+     });
+     class xh {
+       constructor(hh) {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L392` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L132-L142) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L392)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: Vh(this.minWindowAvg),
+           fps_avg_bucket: Vh(this.sampleSum / this.sampleCount)
+         }
+       }
+     }
+ 
+     function Vh(hh) {
+       return hh < 15 ? "<15" : hh < 30 ? "15-30" : hh < 50 ? "30-50" : "50+"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L399-L414` → after: `L146-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L146-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L146-L218) · [Before (L399-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L399-L414)

```diff
-       let {
-         kind: fZ,
-         game: QZ,
-         product: GZ,
-         assets: pZ,
-         onSaved: yZ,
-         close: rZ
-       } = ZZ;
-       const {
-         t: gZ
-       } = (0, sZ.J)(), {
-         userContext: IZ
-       } = (0, zZ.d)(), CZ = null === GZ, [KZ, vZ] = (0, aZ.useState)((() => null === GZ ? (0, EZ.F)(fZ) : (0, EZ.e)(GZ))), [uZ, oZ] = (0, aZ.useState)(new Set), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.us … [truncated]
-       (0, aZ.useEffect)((() => {
-         if (CZ) return (0, hZ.i)((() => {
-           (0, SZ.g)()
+       return Math.round(10 * hh) / 10
+     }
+   },
+   43261: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Vh
+     });
+     var xh = Bh(1631);
+ 
+     function Vh(hh) {
+       if ("error" === hh.type) {
+         const {
+           error: bh,
+           filename: Bh
+         } = hh;
+         return bh instanceof Error && (Bh.startsWith(window.location.origin) || Bh.startsWith("wasm://"))
+ ... (57 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L416-L499` → after: `L220-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L220-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L220-L246) · [Before (L416-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L416-L499)

```diff
-       }), [CZ]);
-       const PZ = (0, EZ.l)(fZ, KZ, CZ ? QZ.products : null),
-         UZ = Object.keys(PZ).length > 0,
-         kZ = (0, EZ.A)(GZ, KZ),
-         VZ = ZZ => {
-           HZ(null), vZ((fZ => ({
-             ...fZ,
-             ...ZZ
-           })))
-         },
-         DZ = ZZ => {
-           yZ(ZZ), rZ()
-         },
-         YZ = ZZ => {
-           tZ(!0), HZ(null), (0, wZ.p)(IZ, {
-             schematicId: QZ.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(hh) {
+         return Qh(this.keyListeners, hh)
+       }
+       onUnboundKey(hh) {
+         return this.onKey(((bh, Bh, xh, Vh, kh, Oh) => {
+           Bh && Vh && !xh && hh(bh, Oh)
+         }))
+       }
+       onActions(hh) {
+         return Qh(this.actionsListeners, hh)
+       }
+       onPointerLock(hh) {
+         return Qh(this.pointerLockListeners, hh)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L501-L511` → after: `L248-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L248-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L248-L264) · [Before (L501-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L501-L511)

```diff
-       }) : (0, LZ.jsxs)(qZ.f, {
-         close: rZ,
-         className: "CreatorProductEditor",
-         title: cZ ? "creatorMonetise:iconTitle" : BZ,
-         padStartsOn: "content",
-         confirm: cZ ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: kZ || XZ,
-           loading: XZ,
-           onClick: () => {
-             UZ ? oZ(new Set(Object.keys(PZ))) : YZ((0, EZ.n)(KZ))
+         return !1
+       }
+       listen(hh, bh) {
+         this.doc = bh, this.typingTarget = bh.activeElement, this.typing = this.source.isTyping(bh.activeElement), this.pointerLocked = null !== bh.pointerLockElement;
+         const Bh = {
+           capture: !0,
+           passive: !0
+         };
+         hh.addEventListener("keydown", (hh => {
+           this.updateTyping(Yh(hh)), hh.isComposing || this.typing || this.keyDown(hh.code, hh.altKey || hh.ctrlKey || hh.metaKey)
+         }), Bh), hh.addEventListener("keyup", (hh => {
+           this.typing || ("MetaLeft" === hh.code || "MetaRight" === hh.code ? this.releaseAll() : this.keyUp((0, Xh.f)(hh.code)))
+         }), Bh);
+         const xh = hh => {
+           if ("pointerdown" === hh.type ? this.pointersDown.set(hh.pointerId, this.source.now()) : "pointerup" === hh.type && this.pointersDown.delete(hh.pointerId), "mouse" === hh.pointerType && hh.isTrusted) {
+             const bh = ("pointerdown" === hh.type || 0 !== this.gameButtons) && this.source.isOnGame(Yh(hh));
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L513-L517` → after: `L266-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L266-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L266-L282) · [Before (L513-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L513-L517)

```diff
-         },
-         cancel: cZ ? {
-           text: "general:back",
-           onClick: () => {
-             bZ(!1)
+         };
+         hh.addEventListener("pointerdown", xh, Bh), hh.addEventListener("pointermove", xh, Bh), hh.addEventListener("pointerup", xh, Bh), hh.addEventListener("pointercancel", (hh => {
+           this.pointersDown.delete(hh.pointerId)
+         }), Bh), hh.addEventListener("focusin", (hh => {
+           this.updateTyping(Yh(hh))
+         }), Bh), hh.addEventListener("focusout", (hh => {
+           this.updateTyping(hh.relatedTarget)
+         }), Bh), hh.addEventListener("blur", (bh => {
+           bh.target === hh && this.releaseAll()
+         }), Bh), bh.addEventListener("visibilitychange", (() => {
+           bh.hidden && this.releaseAll()
+         })), bh.addEventListener("pointerlockchange", (() => {
+           const hh = null !== bh.pointerLockElement;
+           if (hh !== this.pointerLocked) {
+             this.pointerLocked = hh;
+             const bh = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L519-L530` → after: `L284-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L284-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L284-L371) · [Before (L519-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L519-L530)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: rZ
-         },
-         footer: mZ,
-         children: [cZ && (0, LZ.jsx)(dZ, {
-           picked: KZ.icon,
-           assets: pZ,
-           onPick: ZZ => {
-             VZ({
-               icon: ZZ
-             }), WZ(!0), bZ(!1)
+         }))
+       }
+       keyDown(hh, bh) {
+         const Bh = (0, Xh.f)(hh);
+         if (0 === this.held[Bh]) {
+           const hh = this.source.now();
+           this.press(Bh, bh, hh) && this.updateActionBits(hh)
+         }
+       }
+       keyUp(hh) {
+         const bh = this.source.now();
+         this.release(hh, bh) && this.updateActionBits(bh)
+       }
+       setMouseButtons(hh, bh, Bh) {
+         const xh = hh ^ this.mouseButtons;
+         if (0 === xh) return;
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L532-L554` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L373-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L373-L375) · [Before (L532-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L532-L554)

```diff
-         }), !cZ && (0, LZ.jsx)(RZ, {
-           kind: fZ,
-           product: GZ,
-           statusAction: jZ,
-           form: KZ,
-           assets: pZ,
-           skuFollowsName: CZ && !nZ,
-           iconFollowsName: CZ && !AZ,
-           showCode: void 0 === PZ.sku,
-           problemOf: ZZ => {
-             if ((null === iZ || void 0 === iZ ? void 0 : iZ.field) === ZZ) return gZ(iZ.key, EZ.i);
-             const fZ = uZ.has(ZZ) ? PZ[ZZ] : void 0;
-             return void 0 === fZ ? null : gZ(fZ, EZ.i)
-           },
-           update: VZ,
-           showProblem: ZZ => {
- ... (7 more removed lines; see GitHub link above)
+           return {
+             bound: Bh,
+             actionBits: xh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L556-L557` → after: `L377-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L377-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L377-L389) · [Before (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L556-L557)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(hh) {
+         this.typingTarget = hh, this.setTyping(this.source.isTyping(hh))
+       }
+       setTyping(hh) {
+         hh && !this.typing ? (this.typing = !0, this.releaseAll()) : !hh && this.typing && this.playStateChanged(), this.typing = hh
+       }
+       emit(hh, bh, Bh, xh, Vh, kh) {
+         const Oh = Xh.b[hh];
+         this.lastRecordMs = Math.max(this.lastRecordMs, kh);
+         for (const vh of this.keyListeners) vh(Oh, bh, Bh, xh, Vh, kh)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L564-L590` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L393-L394) · [Before (L564-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L564-L590)

```diff
-       let {
-         qP: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), aZ = (0, BZ.k)();
-       return (0, LZ.jsxs)(uZ.d, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, LZ.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: ff.map(((ZZ, fZ) => (0, LZ.jsxs)("li", {
-             children: [(0, LZ.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: fZ + 1
- ... (11 more removed lines; see GitHub link above)
+       var bh;
+       return null !== (bh = hh.composedPath()[0]) && void 0 !== bh ? bh : hh.target
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L593` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L397-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L397-L406) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L593)

```diff
-     function af(ZZ) {
+     function Qh(hh, bh) {
+       return hh.push(bh), () => {
+         const Bh = hh.indexOf(bh); - 1 !== Bh && hh.splice(Bh, 1)
+       }
+     }
+     const Lh = "replayInput",
+       ph = new Set([...Hh.H, ...Hh.l].filter((hh => "replayViewerOpen" !== hh && "toggleFreeCam" !== hh)));
+     let dh = null;
+ 
+     function Ih() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L595-L669` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L408) · [Before (L595-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L595-L669)

```diff
-       let {
-         kind: QZ,
-         game: GZ,
-         countBySku: yZ,
-         assets: rZ,
-         canEdit: gZ,
-         isDeveloper: IZ,
-         onProduct: CZ,
-         onDeleted: KZ
-       } = ZZ;
-       const {
-         t: uZ
-       } = (0, sZ.J)(), qZ = (0, BZ.k)(), [zZ, hZ] = (0, aZ.useState)(void 0), oZ = (0, aZ.useMemo)((() => (0, xZ.A)(GZ.products.filter((ZZ => ZZ.kind === QZ)))), [GZ.products, QZ]), nZ = oZ.filter((ZZ => "approved" === ZZ.status || "pendingReview" === ZZ.status)).length >= vZ.k[Q … [truncated]
-         hZ(ZZ)
-       }), []), bZ = (0, aZ.useCallback)((() => {
-         hZ(null)
- ... (59 more removed lines; see GitHub link above)
+       return (null !== (hh = Vh.c.get("customButtons")) && void 0 !== hh ? hh : []).filter(nh.c).map((hh => hh.keycode))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L695-L707` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L411-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L411-L418) · [Before (L695-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L695-L707)

```diff
-     function Nf(ZZ) {
-       let {
-         label: fZ,
-         icon: QZ,
-         value: aZ,
-         lead: sZ
-       } = ZZ;
-       return (0, LZ.jsxs)(uZ.d, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: nZ()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: sZ
+     function Jh() {
+       return null === dh && "0" !== String(th.e.getItem(Lh)) && (dh = new ih({
+         isInPlay: () => "inGame" === xh.d.get("gameState") && !(0, vh.t)() && !(0, kh.c)() && !(0, Th.e)(),
+         isTyping: Rh.f,
+         getBindings: () => ({
+           ...Hh.A,
+           customButtons: Ih(),
+           pageKeys: (0, Zh.h)()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L709-L716` → after: `L420-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L420-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L420-L429) · [Before (L709-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L709-L716)

```diff
-         children: [(0, LZ.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [QZ, fZ]
-         }), (0, LZ.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: aZ
-         })]
-       })
+         ignoredActions: ph,
+         onBindingsChanged: hh => {
+           Oh.i.subscribe("customBindingsChanged", hh), Vh.c.subscribe("customButtons", hh), Vh.c.subscribeReset(hh), (0, Zh.k)(hh)
+         },
+         onPlayStateChanged: hh => {
+           (0, Rh.j)(hh), (0, kh.g)(hh), (0, vh.D)(hh), Oh.i.subscribe("appManagerUpdated|gameState", hh)
+         },
+         isOnGame: hh => hh instanceof Element && (0, oh.n)(hh) && !(0, Wh.l)(hh),
+         now: fh.b
+       }), dh.listen(window, document)), dh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L719-L781` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L441-L442) · [Before (L719-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L719-L781)

```diff
-     function gf(ZZ) {
-       let {
-         state: fZ,
-         hasApproved: QZ,
-         earnings: aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), yZ = "loaded" === fZ.status && (fZ.data.superGems > 0 || fZ.data.bySku.length > 0);
-       return QZ || yZ || "error" === fZ.status ? (0, LZ.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, LZ.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, LZ.jsx)(pZ.d, {
-             name: "coins"
-           }), GZ("creatorMonetise:salesTitle")]
- ... (47 more removed lines; see GitHub link above)
+     function kh() {
+       for (const hh of Vh) hh()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L786-L819` → after: `L446-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L446-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L446-L454) · [Before (L786-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L786-L819)

```diff
-       let {
-         status: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), [GZ, yZ] = (0, aZ.useState)(!1), rZ = (0, BZ.k)(), CZ = (0, KZ.x)(fZ, !rZ).canAccept, vZ = (0, LZ.jsxs)(LZ.Fragment, {
-         children: [(0, LZ.jsx)(pZ.d, {
-           name: KZ.u.icon
-         }), QZ(KZ.u.labelKey)]
-       });
-       return (0, LZ.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, LZ.jsx)("p", {
-           children: QZ(null !== fZ.agreement ? "creatorMonetise:reacceptLine" : KZ.u.lineKey)
-         }), CZ && (0, LZ.jsx)(NZ.k, {
-           onClick: () => {
- ... (18 more removed lines; see GitHub link above)
+       var bh;
+       return xh.set(hh, (null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : 0) + 1), kh(), () => {
+         const bh = xh.get(hh) - 1;
+         0 === bh ? xh.delete(hh) : xh.set(hh, bh), kh()
+       }
+     }
+ 
+     function vh() {
+       return [...xh.keys()]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L823-L899` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L458) · [Before (L823-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L823-L899)

```diff
-       let {
-         schematicId: fZ,
-         gameName: QZ,
-         published: rZ,
-         earnings: NZ,
-         isOwner: gZ,
-         isDeveloper: IZ,
-         load: CZ
-       } = ZZ;
-       const {
-         t: KZ
-       } = (0, sZ.J)(), {
-         state: vZ,
-         onProduct: uZ,
-         onDeleted: qZ
-       } = CZ, zZ = (0, wZ.A)(fZ), hZ = (0, aZ.useMemo)((() => "loaded" === zZ.status ? new Map(zZ.data.bySku.map((ZZ => {
- ... (61 more removed lines; see GitHub link above)
+       Vh.push(hh)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L903-L915` → after: `L484-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L484-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L484-L488) · [Before (L903-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L903-L915)

```diff
-       let {
-         ownerDbId: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)();
-       return (0, LZ.jsxs)(rZ.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, VZ.e)(fZ),
-         children: [QZ("creatorMonetise:creatorDashboard"), (0, LZ.jsx)(pZ.d, {
-           name: "arrow-right"
-         })]
-       })
+       kh = hh
+     }
+ 
+     function nh() {
+       return kh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L919-L922` → after: `L492-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L492-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L492-L496) · [Before (L919-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L919-L922)

```diff
-       return (0, LZ.jsx)(Kf, {
-         ...ZZ,
-         load: (0, wZ.r)(ZZ.schematicId)
-       })
+       Oh = hh, Zh = null === hh ? Vh : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh
+     }
+ 
+     function Wh() {
+       return Oh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L926-L962` → after: `L500-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L500-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L500-L517) · [Before (L926-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L926-L962)

```diff
-       let {
-         isDeveloper: fZ,
-         viewed: QZ,
-         ...aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), pZ = (0, KZ.A)(null === QZ || void 0 === QZ ? void 0 : QZ.owner, {
-         refresh: !0
-       });
-       if ("loading" === pZ.kind) return (0, LZ.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, LZ.jsx)(yZ.d, {})
-       });
-       if ("error" === pZ.kind) return (0, LZ.jsx)("div", {
-         className: "StudioPageMessage",
- ... (21 more removed lines; see GitHub link above)
+       vh = hh
+     }
+ 
+     function Hh() {
+       return vh
+     }
+ 
+     function th() {
+       var hh, bh;
+       return !0 === (null === (hh = Oh) || void 0 === hh || null === (bh = hh.currentViewer) || void 0 === bh ? void 0 : bh.inPlayback)
+     }
+ 
+     function fh(hh, bh, Bh) {
+       let Vh = "off";
+       return !0 === (null === hh || void 0 === hh ? void 0 : hh.recording) ? Vh = "rec" : bh ? Vh = "busy" : !0 === (null === hh || void 0 === hh ? void 0 : hh.clipping) && (Vh = "clip"), "off" === Vh && 0 === Bh ? null : {
+         recState: Vh,
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L966-L988` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L535) · [Before (L966-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L966-L988)

```diff
-       let {
-         onOwnerKnown: fZ,
-         ...QZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), pZ = (0, wZ.r)(QZ.schematicId), rZ = "loaded" === pZ.state.status ? pZ.state.data.ownerDbId : null;
-       return (0, aZ.useEffect)((() => {
-         null !== rZ && (null === fZ || void 0 === fZ || fZ(rZ))
-       }), [rZ, fZ]), "loading" === pZ.state.status ? (0, LZ.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, LZ.jsx)(yZ.d, {})
-       }) : "error" === pZ.state.status ? (0, LZ.jsx)("div", {
-         className: "StudioPageMessage",
-         children: GZ("creatorMonetise:productsFailed")
-       }) : (0, LZ.jsx)(qf, {
- ... (7 more removed lines; see GitHub link above)
+       return (hh / Vh).toFixed(1)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L992-L1012` → after: `L553-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L553-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L553-L557) · [Before (L992-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L992-L1012)

```diff
-       let {
-         isOwner: fZ,
-         isDeveloper: QZ,
-         onOwnerKnown: aZ,
-         ...sZ
-       } = ZZ;
-       const GZ = (0, BZ.k)();
-       return (0, LZ.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [GZ && (0, LZ.jsx)(zf, {
-           ...sZ,
-           onOwnerKnown: aZ
-         }), !GZ && fZ && (0, LZ.jsx)(qf, {
-           ...sZ,
-           isDeveloper: QZ
-         }), !GZ && !fZ && (0, LZ.jsx)(uf, {
- ... (5 more removed lines; see GitHub link above)
+       return void 0 === hh ? -1 : Vh.indexOf(hh)
+     }
+ 
+     function Zh(hh, bh) {
+       return vh(bh) > vh(hh) ? bh : hh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1015` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L560) · [Before (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L1015)

```diff
-   10191: (ZZ, fZ, QZ) => {
+   10179: (hh, bh, Bh) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1018-L1019` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L563-L565) · [Before (L1018-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L1018-L1019)

```diff
-       d: () => gZ,
-       h: () => NZ
+       f: () => kh,
+       j: () => vh,
+       n: () => Rh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1021-L1026` → after: `L567-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L567-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L567-L580) · [Before (L1021-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L1021-L1026)

```diff
-     var aZ = QZ(10180),
-       sZ = QZ(746),
-       GZ = QZ(1509),
-       pZ = QZ(4513),
-       yZ = QZ(1794),
-       rZ = QZ(1395);
+     const xh = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((hh => `Key${hh}`)), ...Array.from({
+         length: 10
+       }, ((hh, bh) => `Digit${bh}`)), ...Array.from({
+         length: 12
+       }, ((hh, bh) => `F${bh+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((hh, bh) => `Numpad${bh}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       Vh = new Map(xh.map(((hh, bh) => [hh, bh])));
+ 
+     function kh(hh) {
+       var bh;
+       return null !== (bh = Vh.get(hh)) && void 0 !== bh ? bh : 0
+     }
+     const Oh = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1029-L1033` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L583) · [Before (L1029-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L1029-L1033)

```diff
-       const fZ = (0, aZ.d)(ZZ);
-       return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
-         minimumFractionDigits: fZ,
-         maximumFractionDigits: fZ
-       })
+       return /^Key[A-Z]$/.test(hh) ? "letter" : /^(Digit|Numpad)\d$/.test(hh) ? "digit" : Oh.has(hh) ? "symbol" : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1035-L1041` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L585) · [Before (L1035-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L1035-L1041)

```diff
-     const gZ = [{
-       id: "superGems",
-       icon: (0, rZ.jsx)(pZ.g, {})
-     }, {
-       id: "memberCores",
-       icon: (0, rZ.jsx)(pZ.e, {})
-     }];
+     const Zh = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1044-L1078` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/174.js#L588) · [Before (L1044-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/174.js#L1044-L1078)

```diff
-       let {
-         earnings: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return null === fZ ? (0, rZ.jsx)("td", {
-         children: "-"
-       }) : (0, rZ.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, rZ.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: NZ(fZ.total)
-         }), (0, rZ.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: gZ.map((ZZ => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << Zh.indexOf(hh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   55485: (ZZ, fZ, QZ) => {
+   44304: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => Tf
+       default: () => Kb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L10` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L12) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L10)

```diff
-     var aZ = QZ(2637),
-       sZ = QZ(42790),
-       GZ = QZ(1782),
+     Bh(8482), Bh(10190), Bh(10205);
+     var xh = Bh(52),
+       Vh = Bh(1467),
+       kh = Bh(8411),
+       Oh = Bh(1835),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L12-L21` → after: `L14-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L14-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L14-L25) · [Before (L12-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L12-L21)

```diff
-       yZ = QZ(5320),
-       rZ = QZ(3283),
-       NZ = QZ(6082);
-     QZ(5034);
-     var gZ = QZ(2737),
-       IZ = QZ(1509),
-       CZ = QZ(4988),
-       KZ = QZ(4513),
-       vZ = QZ(74),
-       uZ = QZ(1360),
+       Zh = Bh(1974),
+       Rh = Bh(1924),
+       nh = Bh(2007),
+       oh = Bh(10226),
+       Wh = Bh(10229),
+       Th = Bh(7804),
+       Hh = Bh(10251),
+       th = Bh(1546),
+       fh = Bh(1806),
+       Xh = Bh(1388),
+       Kh = Bh(913),
+       mh = Bh(1326),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L23-L89` → after: `L27-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L27-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L27-L50) · [Before (L23-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L23-L89)

```diff
-       zZ = QZ(1909);
-     class hZ {
-       constructor(ZZ, fZ) {
-         this.delayMs = ZZ, this.now = fZ, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const ZZ = this.pressStartedAt;
- ... (51 more removed lines; see GitHub link above)
+       lh = Bh(10266),
+       Ch = Bh(5662),
+       ih = Bh(2240),
+       Yh = Bh(7666),
+       Qh = Bh(10484),
+       Lh = Bh(10262),
+       ph = Bh(1364);
+     const dh = 40,
+       Ih = (0, xh.memo)((function(hh) {
+         let {
+           name: bh,
+           assets: Bh,
+           picked: xh,
+           onPick: Vh
+         } = hh;
+         const kh = (0, lh.j)(bh) ? (0, Lh.i)(bh) : bh;
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L91` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L52) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L91)

```diff
-             yZ.takeClick() && null === document.pointerLockElement && (sZ && (0, pZ.reportAnalyticsClick)(sZ), aZ())
+             Vh(bh)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L93-L111` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L54-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L54-L59) · [Before (L93-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L93-L111)

```diff
-           children: GZ
-         }), (0, nZ.jsx)("div", {
-           className: "CreatorPurchaseBuyBar",
-           style: {
-             animationDuration: `${JZ}ms`
-           }
-         })]
-       })
-     }
-     var bZ = QZ(5128),
-       AZ = QZ(5281),
-       WZ = QZ(5414),
-       SZ = QZ(5447),
-       LZ = QZ(3012),
-       eZ = QZ(10249),
-       MZ = QZ(1599),
- ... (3 more removed lines; see GitHub link above)
+           children: (0, ph.jsx)(Qh.e, {
+             name: bh,
+             assets: Bh
+           })
+         })
+       }));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L115-L116` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L63-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L63-L66) · [Before (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L115-L116)

```diff
-         title: fZ,
-         aside: QZ
+         names: bh,
+         assets: Bh,
+         picked: xh,
+         onPick: Vh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L118-L123` → after: `L68-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L68-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L68-L76) · [Before (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L118-L123)

```diff
-       return (0, nZ.jsxs)(MZ.d, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, nZ.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: fZ
-         }), QZ]
+       const kh = (0, Yh.b)();
+       return (0, ph.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (kh ? bh : bh.slice(0, dh)).map((hh => (0, ph.jsx)(Ih, {
+           name: hh,
+           assets: Bh,
+           picked: hh === xh,
+           onPick: Vh
+         }, hh)))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L129` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L82-L84) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L129)

```diff
-         kind: fZ
+         picked: bh,
+         assets: Bh,
+         onPick: kh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L133` → after: `L88-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L88-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L88-L97) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L133)

```diff
-       } = (0, IZ.J)();
+       } = (0, Vh.D)(), [vh, Zh] = (0, xh.useState)((() => (0, lh.j)(bh) ? "symbols" : "items")), [Rh, nh] = (0, xh.useState)(""), oh = (0, Lh.j)(Rh), Wh = "" !== oh, {
+         shown: Th,
+         total: Hh
+       } = (0, xh.useMemo)((() => (0, Lh.c)(vh, oh)), [vh, oh]), th = (0, xh.useMemo)((() => [{
+         value: "items",
+         label: Oh("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: Oh("creatorMonetise:iconKind_symbols")
+       }]), [Oh]);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L135-L139` → after: `L99-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L99-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L99-L126) · [Before (L135-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L135-L139)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, nZ.jsx)("div", {
-           children: QZ("creatorPurchase:testFree")
-         }), "membership" === fZ && (0, nZ.jsx)("div", {
-           children: QZ("creatorPurchase:testMembershipEnds")
+         className: "CreatorProductIconPicker",
+         children: [(0, ph.jsx)(ih.b, {
+           className: "CreatorProductIconSearch",
+           placeholderText: Oh("creatorMonetise:iconSearch"),
+           ariaLabel: Oh("creatorMonetise:iconSearch"),
+           onValueChange: nh,
+           enterKeyHint: "search",
+           passEscape: !0
+         }), !Wh && (0, ph.jsx)(Ch.d, {
+           className: "CreatorProductIconKind",
+           options: th,
+           value: vh,
+           onChange: Zh,
+           ariaLabel: Oh("creatorMonetise:iconKindLabel")
+         }), 0 === Hh && (0, ph.jsx)("div", {
+           className: "CreatorProductIconNote",
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L146-L147` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L139) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L146-L147)

```diff
-         icon: fZ,
-         className: QZ
+         code: bh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L150-L155` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L145-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L145-L164) · [Before (L150-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L150-L155)

```diff
-         className: QZ,
-         children: [(0, eZ.m)(fZ) && (0, nZ.jsx)(XZ.d, {
-           name: fZ
-         }), !(0, eZ.m)(fZ) && (0, nZ.jsx)(dZ.d, {
-           itemName: fZ,
-           amount: 0
+         className: "CodeSnippet",
+         children: [(0, ph.jsx)("pre", {
+           ref: Zh,
+           className: "CodeSnippetText",
+           children: bh
+         }), (0, ph.jsx)("button", {
+           type: "button",
+           className: wh()("CodeSnippetCopy", {
+             CodeSnippetCopied: kh
+           }),
+           title: Rh,
+           "aria-label": Rh,
+           onClick: () => {
+             (0, sh.j)(bh).then(vh, (hh => {
+               console.error("Failed to copy a code snippet", hh), document.getSelection().selectAllChildren(Zh.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L162-L163` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L194-L195) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L162-L163)

```diff
-         prompt: fZ,
-         price: QZ
+         kind: bh,
+         sku: Bh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L165-L168` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L197-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L197-L200) · [Before (L165-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L165-L168)

```diff
-       return (0, nZ.jsxs)("div", {
-         className: qZ()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(QZ)
-         }),
+       const {
+         t: xh
+       } = (0, Vh.D)();
+       return (0, ph.jsxs)(ph.Fragment, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L170-L178` → after: `L202-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L202-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L202-L215) · [Before (L170-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L170-L178)

```diff
-           icon: fZ.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
-         }), (0, nZ.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, nZ.jsx)("b", {
-             children: fZ.name
-           }), "" !== fZ.description && (0, nZ.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: fZ.description
+           code: jh(bh, Bh, {
+             prompt: xh(`creatorMonetise:codePrompt_${bh}`),
+             grant: xh(`creatorMonetise:codeGrant_${bh}`)
+           })
+         }), (0, ph.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: ch.j,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: hh => {
+             (0, Fh.f)(hh, `${gh.e}${ch.j}`)
+           },
+           children: [xh("creatorMonetise:codeExample"), (0, ph.jsx)(Oh.b, {
+             name: "arrow-up-right-from-square"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L180` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L217) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L180)

```diff
-         }), QZ]
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L186-L187` → after: `L225-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L225-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L225-L237) · [Before (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L186-L187)

```diff
-         hint: fZ,
-         label: QZ
+         kind: bh,
+         product: Bh,
+         statusAction: kh,
+         form: vh,
+         assets: Zh,
+         skuFollowsName: nh,
+         iconFollowsName: oh,
+         showCode: Wh,
+         problemOf: Th,
+         update: th,
+         showProblem: fh,
+         onSkuTyped: Xh,
+         onPickIcon: Kh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L189-L196` → after: `L239-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L239-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L239-L354) · [Before (L189-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L189-L196)

```diff
-       return (0, nZ.jsxs)(nZ.Fragment, {
-         children: [(0, nZ.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: fZ
-         }), (0, nZ.jsx)(zZ.k, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: QZ
+       const {
+         t: mh
+       } = (0, Vh.D)(), wh = (0, xh.useRef)(null), lh = null === Bh, Ch = "membership" === bh && null != (null === Bh || void 0 === Bh ? void 0 : Bh.live), Yh = Th("icon");
+       return (0, ph.jsxs)("div", {
+         className: "CreatorProductEditorForm",
+         children: [null !== Bh && (0, ph.jsx)(Gh.j, {
+           product: Bh,
+           action: kh
+         }), (0, ph.jsxs)("div", {
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, ph.jsxs)(Rh._, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: mh("creatorMonetise:iconChange"),
+             onClick: Kh,
+             children: [(0, ph.jsx)(Qh.e, {
+ ... (100 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L203-L204` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L361-L366) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L203-L204)

```diff
-         messageKey: fZ,
-         onRetry: QZ
+         kind: bh,
+         price: Bh,
+         locked: xh,
+         problem: kh,
+         onChange: Oh,
+         onBlur: vh
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L207-L212` → after: `L372-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L372-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L372-L391) · [Before (L207-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L207-L212)

```diff
-         messageKey: fZ,
-         retry: QZ,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
+         label: Zh(`creatorMonetise:priceLabel_${bh}`),
+         caption: Zh(xh ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${bh}`, ah.i),
+         problem: kh,
+         children: (0, ph.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, ph.jsx)(yh.c, {
+             kind: bh
+           }), xh && (0, ph.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: Bh
+           }), !xh && (0, ph.jsx)(ih.b, {
+             className: "CreatorProductEditorInput",
+             defaultValue: Bh,
+             inputMode: "numeric",
+             maxLength: Hh.C[bh].max.toLocaleString("en").length + 1,
+             ariaLabel: Zh(`creatorMonetise:priceLabel_${bh}`),
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L216-L219` → after: `L398-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L398-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L398-L556) · [Before (L216-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L216-L219)

```diff
-     function VZ() {
-       return (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, nZ.jsx)(EZ.d, {})
+     function Eh(hh) {
+       let {
+         kind: bh,
+         game: Bh,
+         product: kh,
+         assets: Oh,
+         onSaved: vh,
+         close: Zh
+       } = hh;
+       const {
+         t: nh
+       } = (0, Vh.D)(), {
+         userContext: oh
+       } = (0, Xh.e)(), Wh = null === kh, [Th, Hh] = (0, xh.useState)((() => null === kh ? (0, ah.A)(bh) : (0, ah.e)(kh))), [th, mh] = (0, xh.useState)(new Set), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), [Yh, Qh] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.us … [truncated]
+       (0, xh.useEffect)((() => {
+         if (Wh) return (0, Kh.h)((() => {
+ ... (143 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L225-L229` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L565) · [Before (L225-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L225-L229)

```diff
-         ending: {
-           messageKey: fZ,
-           tone: QZ
-         },
-         item: aZ
+         kS: bh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L233-L240` → after: `L569-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L569-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L569-L589) · [Before (L233-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L233-L240)

```diff
-       } = (0, IZ.J)();
-       return (0, nZ.jsx)("div", {
-         className: qZ()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === QZ
-         }),
-         children: sZ(fZ, {
-           item: aZ
-         })
+       } = (0, Vh.D)(), xh = (0, uh.l)();
+       return (0, ph.jsxs)(th.c, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, ph.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: bb.map(((hh, bh) => (0, ph.jsxs)("li", {
+             children: [(0, ph.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: bh + 1
+             }), Bh(`creatorMonetise:${hh}`)]
+           }, hh)))
+         }), (0, ph.jsxs)(Rh.l, {
+           className: "CreatorProductEmptyAdd",
+           disabled: xh,
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L247-L251` → after: `L596-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L596-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L596-L603) · [Before (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L247-L251)

```diff
-         shortBy: QZ,
-         source: aZ,
-         onPaid: sZ,
-         onLogIn: GZ,
-         onOpenStore: pZ
+         kind: Bh,
+         game: kh,
+         countBySku: vh,
+         assets: Zh,
+         canEdit: nh,
+         isDeveloper: oh,
+         onProduct: Wh,
+         onDeleted: Th
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L255-L274` → after: `L607-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L607-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L607-L648) · [Before (L255-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L255-L274)

```diff
-       } = (0, IZ.J)(), {
-         bundles: rZ,
-         loadFailed: NZ,
-         retry: gZ,
-         purchaseUnderWay: CZ,
-         notice: uZ,
-         buyBundle: zZ
-       } = (0, bZ.e)(GZ), [hZ, oZ] = (0, vZ.useState)(null);
-       if (NZ) return (0, nZ.jsx)(kZ, {
-         messageKey: "homePage:premiumCurrencyBundlesUnavailable",
-         onRetry: gZ
-       });
-       if (!rZ) return (0, nZ.jsx)(VZ, {});
-       const {
-         suggested: JZ,
-         covers: eZ
- ... (4 more removed lines; see GitHub link above)
+       } = (0, Vh.D)(), fh = (0, uh.l)(), [Xh, Kh] = (0, xh.useState)(void 0), mh = (0, xh.useMemo)((() => (0, Ah.z)(kh.products.filter((hh => hh.kind === Bh)))), [kh.products, Bh]), wh = mh.filter((hh => "approved" === hh.status || "pendingReview" === hh.status)).length >= Hh.v[B … [truncated]
+         Kh(hh)
+       }), []), ih = (0, xh.useCallback)((() => {
+         Kh(null)
+       }), []), Yh = (0, xh.useCallback)((() => {
+         Kh(void 0)
+       }), []), Qh = void 0 === Xh || null === Xh ? null : null !== (bh = mh.find((hh => hh.sku === Xh))) && void 0 !== bh ? bh : null;
+       return (0, ph.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, ph.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, ph.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, ph.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, ph.jsx)(yh.c, {
+ ... (26 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L276-L299` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L650-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L650-L658) · [Before (L276-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L276-L299)

```diff
-             const fZ = ZZ === MZ;
-             return (0, nZ.jsxs)("button", {
-               type: "button",
-               className: qZ()("CreatorPurchaseBundle", {
-                 Selected: fZ
-               }),
-               "aria-pressed": fZ,
-               disabled: CZ,
-               onClick: () => {
-                 oZ(ZZ.sku)
-               },
-               children: [(0, nZ.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, nZ.jsx)(KZ.f, {
-                   amount: ZZ.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var bh;
+             return (0, ph.jsx)(hb.e, {
+               product: hh,
+               count: null === vh ? null : null !== (bh = vh.get(hh.sku)) && void 0 !== bh ? bh : 0,
+               assets: Zh,
+               isDeveloper: oh,
+               onEdit: nh ? Ch : void 0,
+               onProduct: Wh,
+               onDeleted: Th
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L302-L326` → after: `L661-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L661-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L661-L667) · [Before (L302-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L302-L326)

```diff
-         }), eZ && XZ > 0 && (0, nZ.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: yZ("creatorPurchase:leftOver", {
-             amount: XZ.toLocaleString()
-           })
-         }), !eZ && (0, nZ.jsx)(LZ.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: pZ,
-           children: yZ("creatorPurchase:getMoreGems")
-         }), (0, nZ.jsx)(SZ.b, {
-           notice: uZ,
-           className: "CreatorPurchaseNotice"
-         }), (0, nZ.jsx)(cZ, {
-           loading: CZ,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== Xh && (null === Xh || null !== Qh) && (0, ph.jsx)(Eh, {
+           kind: Bh,
+           game: kh,
+           product: Qh,
+           assets: Zh,
+           onSaved: Wh,
+           close: Yh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L330-L331` → after: `L671-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L671-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L671-L693) · [Before (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L330-L331)

```diff
-     var OZ = QZ(3040),
-       FZ = QZ(39908);
+     var Vb = Bh(429),
+       kb = Bh(4803),
+       Ob = Bh(10216);
+     const vb = [{
+         id: "superGems",
+         icon: (0, ph.jsx)(kb.n, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, ph.jsx)(Oh.b, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, ph.jsx)(kb.f, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L335-L343` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L697-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L697-L700) · [Before (L335-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L335-L343)

```diff
-         prompt: fZ,
-         buy: QZ,
-         store: aZ,
-         data: sZ,
-         spendable: GZ,
-         shortOutcome: pZ,
-         endings: yZ,
-         gaveUp: rZ,
-         onShort: NZ
+         label: bh,
+         icon: Bh,
+         value: xh,
+         lead: Vh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L345-L347` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L702-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L702-L707) · [Before (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L345-L347)

```diff
-       const gZ = (0, OZ.b)(),
-         [IZ, CZ] = (0, vZ.useState)({
-           kind: "choose"
+       return (0, ph.jsxs)(th.c, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: wh()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: Vh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L349-L432` → after: `L709-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L709-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L709-L716) · [Before (L349-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L349-L432)

```diff
-         KZ = (0, vZ.useCallback)((() => {
-           (async () => {
-             let ZZ;
-             CZ({
-               kind: "buying"
-             });
-             try {
-               ZZ = await QZ(fZ.price)
-             } catch (sZ) {
-               console.error("Creator purchase: sending failed", fZ.sku, sZ), ZZ = "failed"
-             }
-             if ("purchased" !== ZZ) {
-               if (gZ.current) ZZ === pZ ? (await NZ(), gZ.current && CZ({
-                 kind: "choose"
-               })) : CZ({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, ph.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Bh, bh]
+         }), (0, ph.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: xh
+         })]
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L438-L441` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L721-L723) · [Before (L438-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L438-L441)

```diff
-         prompt: aZ,
-         buy: sZ,
-         onLogIn: GZ,
-         onOpenStore: pZ
+         state: bh,
+         hasApproved: Bh,
+         earnings: xh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L445-L492` → after: `L727-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L727-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L727-L772) · [Before (L445-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L445-L492)

```diff
-       } = (0, IZ.J)(), rZ = (0, gZ.usePurchasesAllowed)(), NZ = (0, CZ.usePremiumCurrencyWalletState)(), vZ = null !== (fZ = null === (QZ = NZ.data) || void 0 === QZ ? void 0 : QZ.balance) && void 0 !== fZ ? fZ : null, uZ = RZ(CZ.premiumCurrencyWalletStore, {
-         skip: aZ.isTest
-       }), {
-         step: qZ,
-         purchase: zZ,
-         onPaid: hZ
-       } = TZ({
-         prompt: aZ,
-         buy: sZ,
-         store: CZ.premiumCurrencyWalletStore,
-         data: NZ.data,
-         spendable: ZZ => ZZ.balance,
-         shortOutcome: "notEnough",
-         endings: mZ,
-         gaveUp: lZ,
-         onShort: xZ
- ... (32 more removed lines; see GitHub link above)
+       } = (0, Vh.D)(), vh = "loaded" === bh.status && (bh.data.superGems > 0 || bh.data.bySku.length > 0);
+       return Bh || vh || "error" === bh.status ? (0, ph.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, ph.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, ph.jsx)(Oh.b, {
+             name: "coins"
+           }), kh("creatorMonetise:salesTitle")]
+         }), (0, ph.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: vb.map((hh => {
+             let {
+               id: Bh,
+               icon: xh,
+               lead: Vh
+             } = hh;
+ ... (30 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L501-L515` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L775-L778) · [Before (L501-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L501-L515)

```diff
-         }), WZ && (0, nZ.jsx)(cZ, {
-           disabled: JZ,
-           loading: JZ,
-           analyticsClick: {
-             id: "creator_purchase.confirm",
-             value: aZ.sku
-           },
-           onBuy: zZ,
-           children: (0, nZ.jsxs)("span", {
-             className: "PremiumCurrencyPurchaseBuy",
-             children: [yZ("general:buy"), (0, nZ.jsx)("span", {
-               children: "\xb7"
-             }), (0, nZ.jsx)(KZ.f, {
-               amount: aZ.price
-             })]
+         }), null === xh && (0, ph.jsx)("p", {
+           className: "StudioMonetiseSalesNote",
+           children: kh("creatorMonetise:earningsPerPlayerNone", {
+             days: Vb.vb
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L526-L527` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L781) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L526-L527)

```diff
-       });
-       var LZ
+       }) : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L529-L545` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L783) · [Before (L529-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L529-L545)

```diff
-     var jZ = QZ(2771),
-       BZ = QZ(10487),
-       Zf = QZ(4997),
-       ff = QZ(6129),
-       Qf = QZ(10554),
-       af = QZ(2780),
-       sf = QZ(3237),
-       Gf = QZ(10566),
-       pf = QZ(167),
-       yf = QZ(5511),
-       rf = QZ(5551),
-       Nf = QZ(10492),
-       gf = QZ(10503),
-       If = QZ(10508),
-       Cf = QZ(4459),
-       Kf = QZ(5749),
- ... (1 more removed lines; see GitHub link above)
+     const ob = [];
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L549-L557` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L787) · [Before (L549-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L549-L557)

```diff
-         item: fZ,
-         coresNeeded: QZ,
-         sku: aZ,
-         upgrading: sZ,
-         heldPlan: GZ,
-         noPlan: pZ,
-         tooFewSold: yZ,
-         onPaid: rZ,
-         onLogIn: NZ
+         status: bh
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L561-L575` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L791-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L791-L794) · [Before (L561-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L561-L575)

```diff
-       } = (0, IZ.J)(), {
-         plans: CZ,
-         loadFailed: KZ,
-         retry: vZ,
-         purchaseUnderWay: uZ,
-         subscribeHeld: qZ,
-         notice: zZ,
-         subscribePlan: hZ,
-         changePlan: oZ
-       } = (0, gf.c)(NZ, {
-         inPopup: !0
-       }), JZ = (0, If.e)(Nf.m, null !== GZ), bZ = null !== JZ.subscription && JZ.subscription.info.currentPeriodEnd <= Date.now();
-       if (KZ) return (0, nZ.jsx)(kZ, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: vZ
+       } = (0, Vh.D)(), [kh, vh] = (0, xh.useState)(!1), Zh = (0, uh.l)(), Wh = (0, Th.v)(bh, !Zh).canAccept, Hh = (0, ph.jsxs)(ph.Fragment, {
+         children: [(0, ph.jsx)(Oh.b, {
+           name: Th.s.icon
+         }), Bh(Th.s.labelKey)]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L577-L602` → after: `L796-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L796-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L796-L802) · [Before (L577-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L577-L602)

```diff
-       if (null === CZ || JZ.loading) return (0, nZ.jsx)(VZ, {});
-       if (null !== GZ && bZ) return GZ;
-       const AZ = null === sZ ? (0, Nf.n)(CZ, QZ) : (0, Nf.n)((0, Nf.f)(CZ, sZ.from.levels), sZ.cores);
-       if (null === AZ) return 0 === CZ.length ? pZ : yZ;
-       const WZ = (0, yf.f)(gZ, AZ.pkg, "long"),
-         LZ = 1 === QZ;
-       let eZ = "creatorPurchase:planNeedsBigger";
-       return AZ.cores === QZ && (eZ = LZ ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, nZ.jsxs)(nZ.Fragment, {
-         children: [null === sZ && (0, nZ.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: gZ(eZ, {
-             item: fZ,
-             count: QZ,
-             cores: AZ.cores,
-             price: WZ,
-             lock: (0, pf.bb)(jZ.h)
- ... (10 more removed lines; see GitHub link above)
+       return (0, ph.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, ph.jsx)("p", {
+           children: Bh(null !== bh.agreement ? "creatorMonetise:reacceptLine" : Th.s.lineKey)
+         }), Wh && (0, ph.jsx)(Rh.l, {
+           onClick: () => {
+             vh(!0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L604-L611` → after: `L804-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L804-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L804-L813) · [Before (L604-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L604-L611)

```diff
-           onBuy: () => {
-             !async function() {
-               const ZZ = function(ZZ) {
-                   return `creatorMembership:${ZZ}`
-                 }(aZ),
-                 fZ = await (null === sZ ? hZ(AZ, ZZ) : oZ(sZ.from, AZ, ZZ));
-               "completed" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && rZ()
-             }()
+           children: Hh
+         }), !Wh && !Zh && (0, ph.jsx)(Rh.l, {
+           to: nh.p.monetise,
+           children: Hh
+         }), Zh && (0, ph.jsx)(Rh.l, {
+           disabled: !0,
+           children: Hh
+         }), kh && (0, ph.jsx)(oh.b, {
+           close: () => {
+             vh(!1)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L613-L615` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L815-L817) · [Before (L613-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L613-L615)

```diff
-           children: gZ(null === sZ ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, vf.d)() && (0, nZ.jsx)(vf.c, {
-           pkg: AZ.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L623-L626` → after: `L824-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L824-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L824-L830) · [Before (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L623-L626)

```diff
-         cores: aZ,
-         appStorePlanChange: sZ,
-         tooFewSold: GZ,
-         ...pZ
+         schematicId: bh,
+         gameName: Bh,
+         published: Zh,
+         earnings: Rh,
+         isOwner: nh,
+         isDeveloper: oh,
+         load: Wh
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L628-L634` → after: `L832-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L832-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L832-L852) · [Before (L628-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L628-L634)

```diff
-       const yZ = (0, If.e)(Nf.m, !0),
-         rZ = (0, gf.g)(yZ),
-         NZ = null !== (fZ = null === (QZ = yZ.subscription) || void 0 === QZ ? void 0 : QZ.storePage) && void 0 !== fZ ? fZ : null;
-       if (yZ.loading) return (0, nZ.jsx)(VZ, {});
-       if (yZ.loadFailed && !yZ.loaded) return (0, nZ.jsx)(kZ, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: yZ.reload
+       const {
+         t: Th
+       } = (0, Vh.D)(), {
+         state: Hh,
+         onProduct: th,
+         onDeleted: fh
+       } = Wh, Xh = (0, Mh.N)(bh), Kh = (0, xh.useMemo)((() => "loaded" === Xh.status ? new Map(Xh.data.bySku.map((hh => {
+         let {
+           sku: bh,
+           count: Bh
+         } = hh;
+         return [bh, Bh]
+       }))) : null), [Xh]), mh = (0, kh.c)(), wh = "loaded" === Hh.status ? Hh.data.products : ob, lh = (0, xh.useMemo)((() => ({
+         schematicId: bh,
+         name: Bh,
+         published: Zh,
+ ... (5 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L636-L652` → after: `L854-L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L854-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L854-L898) · [Before (L636-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L636-L652)

```diff
-       if (null === rZ) {
-         const ZZ = sZ && (0, vf.d)() && "appStore" === (null === NZ || void 0 === NZ ? void 0 : NZ.store) ? NZ.url : null;
-         return null === ZZ ? pZ.noPlan : (0, nZ.jsx)(zf, {
-           url: ZZ,
-           cores: aZ,
-           sku: pZ.sku,
-           tooFewSold: GZ
-         })
-       }
-       return (0, nZ.jsx)(uf, {
-         ...pZ,
-         upgrading: {
-           from: rZ,
-           cores: aZ
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === Hh.status) return (0, ph.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Th("creatorMonetise:productsFailed")
+       });
+       const Ch = wh.some((hh => "approved" === hh.status)),
+         ih = oh && !nh && wh.some((hh => (0, Ah.j)(hh)));
+       return (0, ph.jsxs)(ph.Fragment, {
+         children: [ih && (0, ph.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: Th("creatorMonetise:devOnly")
+         }), Ch && !Zh && (0, ph.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, ph.jsx)(Oh.b, {
+             name: "lock"
+           }), Th("creatorMonetise:gameUnpublished")]
+         }), (0, ph.jsx)(nb, {
+ ... (29 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L658-L661` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L904) · [Before (L658-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L658-L661)

```diff
-         url: fZ,
-         cores: QZ,
-         sku: aZ,
-         tooFewSold: sZ
+         ownerDbId: bh
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L665-L686` → after: `L908-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L908-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L908-L914) · [Before (L665-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L665-L686)

```diff
-       } = (0, IZ.J)(), {
-         plans: pZ,
-         loadFailed: rZ,
-         retry: NZ
-       } = (0, gf.c)(yZ.e, {
-         inPopup: !0
-       });
-       return rZ ? (0, nZ.jsx)(kZ, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: NZ
-       }) : null === pZ ? (0, nZ.jsx)(VZ, {}) : null === (0, Nf.n)(pZ, QZ) ? sZ : (0, nZ.jsx)(zZ.U, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: aZ
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Vh.D)();
+       return (0, ph.jsxs)(Zh.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, ch.c)(bh),
+         children: [Bh("creatorMonetise:creatorDashboard"), (0, ph.jsx)(Oh.b, {
+           name: "arrow-right"
+         })]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L710-L723` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L919-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L919-L921) · [Before (L710-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L710-L723)

```diff
-       let {
-         shortfall: fZ,
-         plural: QZ
-       } = ZZ;
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, IZ.J)(), GZ = of.freeFrom[QZ];
-       return (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: aZ(GZ, {
-           memberships: (0, Gf.c)(sZ.code, GZ, fZ.toEnd),
-           date: (0, Qf.b)(sZ.code, GZ, fZ.until)
-         })
+       return (0, ph.jsx)(Tb, {
+         ...hh,
+         load: (0, Mh.J)(hh.schematicId)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L729-L735` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L927-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L927-L929) · [Before (L729-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L729-L735)

```diff
-         shortfall: fZ,
-         price: QZ,
-         item: aZ,
-         sku: sZ,
-         onOpenMemberCores: GZ,
-         onPaid: pZ,
-         onLogIn: yZ
+         isDeveloper: bh,
+         viewed: Bh,
+         ...xh
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L739-L777` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L933-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L933-L934) · [Before (L739-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L739-L777)

```diff
-       } = (0, IZ.J)(), NZ = (0, gZ.useMemberCorePlansSold)(), CZ = 1 === fZ.shortBy ? "one" : "other", KZ = of ["ownTooFew" === fZ.kind ? "more" : "free"][CZ], vZ = (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: rZ(KZ, {
-           count: fZ.shortBy
-         })
-       }), uZ = (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: rZ("creatorPurchase:coresNotSoldHere")
-       }), qZ = NZ && (0, hf.d)(fZ), hZ = ZZ => (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: rZ("creatorPurchase:noPlanGivesCores", {
-           cores: String(ZZ)
-         })
-       }), oZ = (0, nZ.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: rZ("creatorPurchase:coresRanOutHint")
- ... (23 more removed lines; see GitHub link above)
+       } = (0, Vh.D)(), Oh = (0, Th.x)(null === Bh || void 0 === Bh ? void 0 : Bh.owner, {
+         refresh: !0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L779-L807` → after: `L936-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L936-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L936-L960) · [Before (L779-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L779-L807)

```diff
-       return (0, hf.i)(fZ, NZ) ? (0, nZ.jsx)(uf, {
-         item: aZ,
-         coresNeeded: QZ,
-         sku: sZ,
-         upgrading: null,
-         heldPlan: (0, nZ.jsxs)(nZ.Fragment, {
-           children: [vZ, oZ, cZ]
-         }),
-         noPlan: (0, nZ.jsxs)(nZ.Fragment, {
-           children: [vZ, uZ]
-         }),
-         tooFewSold: (0, nZ.jsxs)(nZ.Fragment, {
-           children: [vZ, hZ(QZ)]
-         }),
-         onPaid: pZ,
-         onLogIn: yZ
- ... (13 more removed lines; see GitHub link above)
+       if ("loading" === Oh.kind) return (0, ph.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, ph.jsx)(vh.c, {})
+       });
+       if ("error" === Oh.kind) return (0, ph.jsx)("div", {
+         className: "StudioPageMessage",
+         children: kh("creatorMonetise:failedToLoad")
+       });
+       const {
+         tab: Zh
+       } = Oh.status;
+       return (0, ph.jsxs)(ph.Fragment, {
+         children: ["monetiseManage" === Zh && void 0 === Bh && (0, ph.jsx)(tb, {
+           ...xh,
+           isOwner: !0,
+           isDeveloper: bh
+ ... (9 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L844-L845` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L967-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L967-L968) · [Before (L844-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L844-L845)

```diff
-         price: fZ,
-         item: QZ
+         onOwnerKnown: bh,
+         ...Bh
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L864-L879` → after: `L972-L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L972-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L972-L980) · [Before (L864-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L864-L879)

```diff
-       } = (0, IZ.J)(), {
-         prompt: QZ
-       } = ZZ;
-       return QZ.isHeld ? (0, nZ.jsx)(Mf, {
-         prompt: QZ,
-         title: fZ("creatorPurchase:titleMember", {
-           item: QZ.name
-         }),
-         children: (0, nZ.jsx)(zZ.k, {
-           className: "CreatorPurchaseOk",
-           padDefaultFocus: !0,
-           onClick: ZZ.onClose,
-           children: fZ("creatorPurchase:ok")
-         })
-       }) : QZ.isTest || jZ.i ? (0, nZ.jsx)(Xf, {
-         ...ZZ
+       } = (0, Vh.D)(), Oh = (0, Mh.J)(Bh.schematicId), Zh = "loaded" === Oh.state.status ? Oh.state.data.ownerDbId : null;
+       return (0, xh.useEffect)((() => {
+         null !== Zh && (null === bh || void 0 === bh || bh(Zh))
+       }), [Zh, bh]), "loading" === Oh.state.status ? (0, ph.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, ph.jsx)(vh.c, {})
+       }) : "error" === Oh.state.status ? (0, ph.jsx)("div", {
+         className: "StudioPageMessage",
+         children: kh("creatorMonetise:productsFailed")
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L881-L906` → after: `L982-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L982-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L982-L987) · [Before (L881-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L881-L906)

```diff
-         prompt: QZ,
-         title: fZ("creatorPurchase:titleJoin", {
-           item: QZ.name
-         }),
-         children: (0, nZ.jsx)(DZ, {
-           ending: Wf,
-           item: QZ.name
-         })
-       })
-     }
- 
-     function Mf(ZZ) {
-       let {
-         prompt: fZ,
-         title: QZ,
-         children: aZ
- ... (10 more removed lines; see GitHub link above)
+         ...Bh,
+         isDeveloper: !1,
+         viewed: {
+           owner: Oh.state.data.ownerDbId,
+           load: Oh
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L913-L1125` → after: `L993-L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L993-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L993-L996) · [Before (L913-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L913-L1125)

```diff
-         prompt: aZ,
-         buy: sZ,
-         onOpenMemberCores: GZ,
-         onLogIn: pZ
-       } = ZZ;
-       const {
-         t: yZ
-       } = (0, IZ.J)(), rZ = (0, Zf.i)(BZ.c, !1), {
-         reading: NZ,
-         read: gZ
-       } = RZ(BZ.c, {
-         skip: aZ.isTest,
-         watch: Sf
-       }), CZ = (0, vZ.useCallback)((() => {
-         gZ()
-       }), [gZ]), {
- ... (197 more removed lines; see GitHub link above)
+         isOwner: bh,
+         isDeveloper: Bh,
+         onOwnerKnown: xh,
+         ...Vh
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1127-L1131` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L998) · [Before (L1127-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1127-L1131)

```diff
-       const {
-         t: sZ
-       } = (0, IZ.J)(), {
-         wrapperProps: GZ
-       } = oZ(QZ);
+       const kh = (0, uh.l)();
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1133-L1196` → after: `L1000-L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1000-L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1000-L1010) · [Before (L1133-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1133-L1196)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${df}ms`
-         },
-         children: [(0, nZ.jsx)(tZ, {
-           title: sZ("creatorPurchase:got", {
-             item: fZ.name
-           }),
-           aside: fZ.isTest && (0, nZ.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: sZ("creatorPurchase:testBadge")
-           })
-         }), (0, nZ.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, nZ.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [kh && (0, ph.jsx)(Xb, {
+           ...Vh,
+           onOwnerKnown: xh
+         }), !kh && bh && (0, ph.jsx)(fb, {
+           ...Vh,
+           isDeveloper: Bh
+         }), !kh && !bh && (0, ph.jsx)(tb, {
+           ...Vh,
+           isOwner: !1,
+           isDeveloper: Bh
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1382-L1644` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1015) · [Before (L1382-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1382-L1644)

```diff
-   10530: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return ZZ.active.reduce(((ZZ, fZ) => ZZ + fZ.cores), fZ)
-     }
- 
-     function sZ(ZZ, fZ, QZ) {
-       const sZ = fZ - ZZ.freeCores;
-       if (sZ <= 0) return null;
-       const GZ = aZ(ZZ, fZ);
-       if (ZZ.ownedCores < fZ) return {
-         shortBy: sZ,
-         kind: "ownTooFew",
-         owned: ZZ.ownedCores,
-         delegated: GZ - fZ,
-         upgradeTo: GZ
-       };
- ... (247 more removed lines; see GitHub link above)
+   10216: (hh, bh, Bh) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1648` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1019) · [Before (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1648)

```diff
-       g: () => CZ
+       h: () => Rh
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1650-L1656` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1021-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1021-L1026) · [Before (L1650-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1650-L1656)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2780),
-       GZ = QZ(5502),
-       pZ = QZ(2737),
-       yZ = QZ(10487),
-       rZ = QZ(10492),
-       NZ = QZ(5742);
+     var xh = Bh(10209),
+       Vh = Bh(734),
+       kh = Bh(1467),
+       Oh = Bh(4803),
+       vh = Bh(1815),
+       Zh = Bh(1364);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1659-L1691` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1029-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1029-L1033) · [Before (L1659-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1659-L1691)

```diff
-       return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
-     }
- 
-     function IZ(ZZ) {
-       return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
-     }
- 
-     function CZ(ZZ) {
-       let {
-         subscription: fZ,
-         reload: QZ
-       } = ZZ;
-       const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
-       return null === fZ || 0 === aZ.length ? null : {
-         subscription: fZ,
-         levels: aZ,
- ... (17 more removed lines; see GitHub link above)
+       const bh = (0, xh.b)(hh);
+       return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
+         minimumFractionDigits: bh,
+         maximumFractionDigits: bh
+       })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1693-L1699` → after: `L1035-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1035-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1035-L1041) · [Before (L1693-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1693-L1699)

```diff
-     const vZ = {
-       placementId: sZ.O,
-       plan: {
-         item: sZ.O
-       },
-       loadPreview: null
-     };
+     const nh = [{
+       id: "superGems",
+       icon: (0, Zh.jsx)(Oh.n, {})
+     }, {
+       id: "memberCores",
+       icon: (0, Zh.jsx)(Oh.f, {})
+     }];
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1703-L1764` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1045) · [Before (L1703-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1703-L1764)

```diff
-         inPopup: fZ = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const QZ = (0, pZ.useMemberCorePlansSold)(),
-         {
-           offer: gZ,
-           purchaseUnderWay: IZ,
-           notice: CZ,
-           subscribeHeld: KZ,
-           mountedRef: uZ,
-           checkOut: qZ,
-           retry: zZ
-         } = (0, NZ.g)(vZ, ZZ),
-         [hZ, oZ] = (0, aZ.useState)(!1);
-       let nZ = null;
-       async function JZ(ZZ) {
-         if (!(0, GZ.d)() || fZ) return !0;
- ... (46 more removed lines; see GitHub link above)
+         earnings: bh
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1781-L1801` → after: `L1048-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1048-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1048-L1075) · [Before (L1781-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1781-L1801)

```diff
-         userContext: sZ
-       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
-       JZ.current = ZZ;
-       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
-       (0, aZ.useEffect)((() => {
-         if (!oZ) return;
-         let ZZ = !1;
-         const fZ = () => {
-           (async function(ZZ) {
-             var fZ, QZ;
-             const [aZ, sZ] = await Promise.all([(0, uZ.getBillingClient)().getSubscriptions(), null === ZZ ? [] : (0, vZ.g)(ZZ.placementId)]), GZ = void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.renewalPlacementIdOf) ? void 0 : qZ(aZ, ZZ.entitlementId), pZ = void 0 === GZ … [truncated]
-             return [aZ, null === pZ ? sZ : await (0, vZ.g)(pZ)]
-           })(JZ.current).then((fZ => {
-             let [QZ, aZ] = fZ;
-             ZZ || (bZ({
-               for: sZ,
- ... (5 more removed lines; see GitHub link above)
+         t: Bh
+       } = (0, kh.D)();
+       return null === bh ? (0, Zh.jsx)("td", {
+         children: "-"
+       }) : (0, Zh.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Zh.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: Rh(bh.total)
+         }), (0, Zh.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: nh.map((hh => {
+             let {
+               id: xh,
+               icon: Vh
+             } = hh;
+ ... (12 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1803-L2145` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1077-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/175.js#L1077-L1078) · [Before (L1803-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/175.js#L1803-L2145)

```diff
-         };
-         fZ();
-         const QZ = rZ.e.addRefetchListener("billing", fZ);
-         return () => {
-           ZZ = !0, QZ()
-         }
-       }), [oZ, sZ, nZ, XZ]);
-       const EZ = oZ && null !== ZZ && null !== cZ && cZ.for === sZ,
-         tZ = EZ ? function(ZZ, fZ, QZ, aZ) {
-           var sZ, yZ;
-           const rZ = (0, KZ.b)(ZZ.customerInfo, fZ, aZ),
-             gZ = null === rZ ? void 0 : qZ(ZZ, fZ);
-           if (null === rZ || void 0 === gZ) return null;
-           const [CZ, vZ] = gZ, uZ = (0, NZ.getBillingStore)(), hZ = (0, NZ.getBillingSurface)(), oZ = zZ(vZ), nZ = vZ.store === uZ && null !== (sZ = QZ.find((ZZ => ZZ.productId === oZ))) && void 0 !== sZ ? sZ : null;
-           return {
-             key: CZ,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   43787: (ZZ, fZ, QZ) => {
+   55619: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L8)

```diff
-       emptyColumnHeight: () => oZ,
-       loadHeatmapSchematic: () => nZ,
-       readSchematicBlocks: () => JZ
+       onCreatorPurchaseGameMessage: () => eb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L21) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L10)

```diff
-     var aZ = QZ(3495),
+     var xh = Bh(2639),
+       Vh = Bh(42746),
+       kh = Bh(1804),
+       Oh = Bh(1950),
+       vh = Bh(5548),
+       Zh = Bh(3920),
+       Rh = Bh(6132);
+     Bh(5341);
+     var nh = Bh(2748),
+       oh = Bh(1467),
+       Wh = Bh(5300),
+       Th = Bh(4803),
+       Hh = Bh(52),
+       th = Bh(1326),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L12-L19` → after: `L23-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L23-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L23-L1015) · [Before (L12-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L12-L19)

```diff
-       GZ = QZ(3455),
-       pZ = QZ(43789),
-       yZ = QZ(913),
-       rZ = QZ(10264),
-       NZ = QZ(43796);
-     const gZ = [{
-         name: "x",
-         type: "int"
+       Xh = Bh(1924);
+     class Kh {
+       constructor(hh, bh) {
+         this.delayMs = hh, this.now = bh, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const hh = this.pressStartedAt;
+ ... (977 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L21-L22` → after: `L1017-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1017-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1017-L1022) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L24-L29` → after: `L1024-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1024-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1024-L1029) · [Before (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       IZ = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L31-L35` → after: `L1031-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1031-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1031-L1036) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: gZ
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L37-L41` → after: `L1038-L1099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1038-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1038-L1099) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: gZ
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L43-L51` → after: `L1101-L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1101-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1101-L1242) · [Before (L43-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...gZ, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: 125,
+         reach: .6,
+         delayMs: 40,
+         colour: 4,
+         size: 1.1,
+         spin: -360
+       }, {
+         angle: -90,
+         reach: .5,
+         delayMs: 120,
+         colour: 3,
+         size: 1,
+         spin: 600
+       }, {
+         angle: 90,
+         reach: .5,
+ ... (126 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L54-L70` → after: `L1245-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1245-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1245-L1268) · [Before (L54-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L54-L70)

```diff
-       }],
-       CZ = sZ().Type.forSchema({
-         type: "record",
-         fields: IZ
-       }),
-       KZ = sZ().Type.forSchema({
-         type: "record",
-         fields: [...IZ, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...gZ, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const Hh = kh.NotificationProvider.showCustomPopup({
+         body: bh => {
+           Vh = bh;
+           const Bh = () => {
+             bh(), (0, vh.c)()
+           };
+           return "membership" === hh.kind ? (0, wh.jsx)(pb, {
+             prompt: hh.prompt,
+             buy: Th(hh.buy),
+             onOpenMemberCores: () => {
+               bh(), (0, Rh.b)(hh.prompt)
+             },
+             onLogIn: Bh,
+             onClose: bh
+           }) : (0, wh.jsx)(Mh, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L72-L89` → after: `L1270-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1270-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1270-L1276) · [Before (L72-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: gZ
-           }
-         }]
-       }),
-       vZ = 2,
-       uZ = 6,
-       qZ = 16,
-       zZ = 4096,
-       hZ = yZ.h.IC,
-       oZ = -2147483648;
-     async function nZ(ZZ) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: Wh,
+         onExitButton: Wh,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L91-L92` → after: `L1278-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1278-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1278-L1286) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L91-L92)

```diff
-         surface: QZ.surface,
-         topDown: bZ(QZ.columnTops)
+         result: Hh.getResult().then((() => (Bh || bh.isHeld || (0, Oh.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: bh.sku
+         }), Bh ? "purchased" : "declined"))),
+         showSuccess: oh,
+         close: () => {
+           var hh;
+           Hh.tearDownNotification(), null === (hh = nh) || void 0 === hh || hh()
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L95-L106` → after: `L1289-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1289-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1289-L1330) · [Before (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L95-L106)

```diff
-     async function JZ(ZZ, fZ) {
-       var QZ;
-       if (ZZ.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const aZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength).getUint32(0, !0);
-       if (aZ > uZ) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const sZ = (aZ >= vZ ? KZ : CZ).decode(GZ.BI.from(ZZ.subarray(4)), 0).value;
-       if (!sZ) throw new Error("The file isn't a schematic.");
-       if (0 === sZ.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const yZ = null !== (QZ = sZ.pasteOffset) && void 0 !== QZ ? QZ : {
-           x: 0,
-           y: 0,
-           z: 0
+     const gb = 24e4;
+     let Fb = null;
+ 
+     function sb(hh, bh) {
+       const Bh = hh.waitingBuy;
+       hh.waitingBuy = null, null === Bh || void 0 === Bh || Bh.settle(bh)
+     }
+ 
+     function qb(hh, bh) {
+       xh.gameBridge.send("answerCreatorPurchase", {
+         Sv: hh,
+         accepted: !0,
+         av: bh
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L108-L118` → after: `L1332-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1332-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1332-L1352) · [Before (L108-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L108-L118)

```diff
-         rZ = [yZ.x, yZ.y, yZ.z].map((ZZ => Math.floor(ZZ / hZ))),
-         NZ = sZ.chunkData.map((ZZ => ({
-           x: ZZ.x + rZ[0],
-           y: ZZ.y + rZ[1],
-           z: ZZ.z + rZ[2],
-           rle: ZZ.rle
-         }))),
-         gZ = new Map;
-       for (const [GZ, CZ] of NZ.entries()) {
-         const ZZ = new Uint16Array(hZ ** 3);
-         pZ.decode(CZ.rle, ZZ), gZ.set(`${CZ.x},${CZ.y},${CZ.z}`, ZZ), GZ % qZ === qZ - 1 && await AZ()
+         xh = hh => Bh => function(hh, bh, Bh) {
+           return new Promise((xh => {
+             const Vh = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${hh.Sv}`), sb(hh, "failed")
+             }), gb);
+             hh.waitingBuy = {
+               av: bh,
+               settle: hh => {
+                 clearTimeout(Vh), xh(Bh(hh))
+               }
+             }, qb(hh.Sv, bh)
+           }))
+         }(bh, Bh, hh);
+       return "product" === hh.cpProductKind ? {
+         kind: "product",
+         prompt: Bh,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L120-L129` → after: `L1354-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1354-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1354-L1402) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L120-L129)

```diff
-       const IZ = (ZZ, fZ, QZ) => ZZ * hZ * hZ + fZ * hZ + QZ,
-         zZ = (ZZ, fZ, QZ) => {
-           var aZ, sZ;
-           const GZ = Math.floor(ZZ / hZ),
-             pZ = Math.floor(fZ / hZ),
-             yZ = Math.floor(QZ / hZ);
-           return null !== (aZ = null === (sZ = gZ.get(`${GZ},${pZ},${yZ}`)) || void 0 === sZ ? void 0 : sZ[IZ(ZZ - GZ * hZ, fZ - pZ * hZ, QZ - yZ * hZ)]) && void 0 !== aZ ? aZ : 0
-         },
-         nZ = new Map,
-         JZ = [],
+     }
+ 
+     function eb(hh) {
+       const bh = hh;
+       "prompt" === bh.cpMsg ? function(hh) {
+         var bh;
+         if ((null === (bh = Fb) || void 0 === bh ? void 0 : bh.Sv) === hh.cpPromptId) return void(Fb.declined ? zb(Fb.Sv) : null !== Fb.waitingBuy && qb(Fb.Sv, Fb.waitingBuy.av));
+         const Bh = {
+             Sv: hh.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           xh = Nb(jb(hh, Bh));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L132-L157` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1421-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1421-L1422) · [Before (L132-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L132-L157)

```diff
-         const ZZ = gZ.get(`${pZ.x},${pZ.y},${pZ.z}`),
-           QZ = [pZ.x * hZ, pZ.y * hZ, pZ.z * hZ],
-           aZ = (fZ, aZ, sZ) => fZ < 0 || aZ < 0 || sZ < 0 || fZ >= hZ || aZ >= hZ || sZ >= hZ ? zZ(QZ[0] + fZ, QZ[1] + aZ, QZ[2] + sZ) : ZZ[IZ(fZ, aZ, sZ)],
-           sZ = `${pZ.x},${pZ.z}`;
-         let yZ = nZ.get(sZ);
-         void 0 === yZ && (yZ = {
-           chunkX: pZ.x,
-           chunkZ: pZ.z,
-           heights: new Int32Array(hZ * hZ).fill(oZ),
-           colours: new Uint8Array(hZ * hZ * 3)
-         }, nZ.set(sZ, yZ));
-         for (let GZ = 0; GZ < hZ; GZ++)
-           for (let sZ = 0; sZ < hZ; sZ++)
-             for (let pZ = 0; pZ < hZ; pZ++) {
-               const rZ = ZZ[IZ(GZ, sZ, pZ)];
-               if (0 === rZ) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (Wh >= Oh) break;
+         oh.push(fh), Wh += fh.cores, Th = xh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L159-L167` → after: `L1424-L1431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1424-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1424-L1431) · [Before (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L159-L167)

```diff
-       if (0 === JZ.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: sZ.name,
-         surface: {
-           positions: Int32Array.from(JZ),
-           colours: Uint8Array.from(bZ),
-           count: JZ.length / 3
-         },
-         columnTops: [...nZ.values()]
+       const Hh = oh[oh.length - 1],
+         th = Zh.findLast(((hh, bh) => bh > Th && Wh - Hh.cores + hh.cores >= Oh));
+       return void 0 !== th && (oh[oh.length - 1] = th), {
+         shortBy: Vh,
+         kind: "locked",
+         until: nh,
+         toEnd: oh,
+         upgradeTo: kh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L172-L174` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1440) · [Before (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L172-L174)

```diff
-       if (0 === ZZ) return !0;
-       const fZ = rZ.j[ZZ];
-       return void 0 === fZ || fZ.iC || fZ.transTex || !1 === fZ.solid
+       return "ownTooFew" === hh.kind && 0 === hh.owned && hh.delegated > 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L178-L208` → after: `L1458-L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1458-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1458-L1490) · [Before (L178-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L178-L208)

```diff
-       let fZ = 1 / 0,
-         QZ = -1 / 0,
-         aZ = 1 / 0,
-         sZ = -1 / 0;
-       for (const {
-           chunkX: vZ,
-           chunkZ: uZ,
-           heights: qZ
-         }
-         of ZZ) qZ.forEach(((ZZ, GZ) => {
-         if (ZZ === oZ) return;
-         const pZ = vZ * hZ + GZ % hZ,
-           yZ = uZ * hZ + Math.floor(GZ / hZ);
-         fZ = Math.min(fZ, pZ), QZ = Math.max(QZ, pZ), aZ = Math.min(aZ, yZ), sZ = Math.max(sZ, yZ)
-       }));
-       const GZ = QZ - fZ + 1,
- ... (15 more removed lines; see GitHub link above)
+       let {
+         waiting: bh,
+         store: Bh,
+         data: Oh,
+         arrived: vh,
+         onArrived: Zh,
+         onGaveUp: Rh
+       } = hh;
+       const nh = (0, xh.useRef)({
+         arrived: vh,
+         onArrived: Zh,
+         onGaveUp: Rh
+       });
+       nh.current = {
+         arrived: vh,
+         onArrived: Zh,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L210-L222` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1492) · [Before (L210-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L210-L222)

```diff
-         of ZZ) qZ.forEach(((ZZ, fZ) => {
-         const sZ = vZ * hZ + fZ % hZ,
-           GZ = uZ * hZ + Math.floor(fZ / hZ),
-           pZ = Math.floor((GZ - aZ) / yZ) * rZ + Math.floor((QZ - sZ) / yZ);
-         ZZ === oZ || ZZ <= KZ[pZ] || (KZ[pZ] = ZZ, CZ.data.set(zZ.subarray(3 * fZ, 3 * fZ + 3), 4 * pZ), CZ.data[4 * pZ + 3] = 255)
-       }));
-       return IZ.putImageData(CZ, 0, 0), {
-         maxX: QZ,
-         minZ: aZ,
-         width: rZ * yZ,
-         depth: NZ * yZ,
-         canvas: gZ
-       }
+       }), [bh, Bh])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L225-L228` → after: `L1501-L1507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1501-L1507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1501-L1507) · [Before (L225-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L225-L228)

```diff
-     function AZ() {
-       return new Promise((ZZ => {
-         setTimeout(ZZ, 0)
-       }))
+     function Vh(hh, bh, Bh) {
+       return (0, xh.g)(hh, bh, function(hh) {
+         return 6e4 * Math.ceil(hh / 6e4)
+       }(Bh), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L231` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1510) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L231)

```diff
-   43796: (ZZ, fZ, QZ) => {
+   10606: (hh, bh, Bh) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L235-L236` → after: `L1514-L1577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1514-L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1514-L1577) · [Before (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L235-L236)

```diff
-     var aZ = QZ(43800);
-     async function sZ() {
+     var xh = Bh(1467);
+ 
+     function Vh(hh, bh, Bh) {
+       const Vh = (0, xh.p)(hh, bh),
+         kh = Bh.map((hh => {
+           let {
+             membershipName: bh,
+             game: Bh
+           } = hh;
+           return null === Bh ? bh : (0, xh.w)(Vh, "memberCores:membershipInGame", {
+             membership: bh,
+             game: Bh.name
+           })
+         }));
+       return new Intl.ListFormat(Vh, {
+         type: "conjunction"
+ ... (48 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L238-L240` → after: `L1579-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1579-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1579-L1590) · [Before (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L238-L240)

```diff
-         averageColors: ZZ
-       } = await QZ.e(9).then((() => QZ(40079)));
-       return new aZ.d(ZZ)
+         userContext: hh
+       } = (0, vh.e)();
+       (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
+       const bh = (0, Vh.f)(nh, !0);
+       return bh.accountId === hh.whamm ? bh : {
+         ...bh,
+         data: null
+       }
+     }
+ 
+     function Wh(hh, bh) {
+       return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L243` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1593) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L243)

```diff
-   43800: (ZZ, fZ, QZ) => {
+   10539: (hh, bh, Bh) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L245-L246` → after: `L1595-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1595-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1595-L1600) · [Before (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L245-L246)

```diff
-       d: () => yZ,
-       g: () => pZ
+       e: () => Zh,
+       g: () => Rh,
+       h: () => Oh,
+       j: () => nh,
+       m: () => vh,
+       n: () => kh
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L248` → after: `L1602-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1602-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1602-L1618) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L248)

```diff
-     var aZ = QZ(10264);
+     var xh = Bh(2773),
+       Vh = Bh(10547);
+ 
+     function kh(hh, bh) {
+       var Bh;
+       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+     }
+ 
+     function Oh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh.productId);
+         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
+           cores: bh,
+           pkg: hh
+         }]
+       })).sort(((hh, bh) => hh.cores - bh.cores))
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L250-L257` → after: `L1620-L1677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1620-L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1620-L1677) · [Before (L250-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L250-L257)

```diff
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       GZ = [150, 150, 150],
-       pZ = -2147483648;
-     class yZ {
-       constructor(ZZ) {
-         this.averages = ZZ, this.byId = new Map
+       entitlementId: xh.F,
+       placementId: xh.J
+     };
+ 
+     function Zh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh);
+         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
+       }))
+     }
+ 
+     function Rh(hh, bh) {
+       return hh.filter((hh => bh.includes(hh.cores)))
+     }
+ 
+     function nh(hh, bh, Bh) {
+ ... (42 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L259-L267` → after: `L1679-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1679-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1679-L1692) · [Before (L259-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L259-L267)

```diff
-       get(ZZ) {
-         var fZ, QZ, pZ, yZ, rZ;
-         const NZ = this.byId.get(ZZ);
-         if (void 0 !== NZ) return NZ;
-         const gZ = null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "",
-           IZ = gZ.split("|")[0],
-           CZ = null !== (pZ = this.averages[gZ]) && void 0 !== pZ ? pZ : this.averages[IZ],
-           KZ = null !== (yZ = null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ[0]) && void 0 !== rZ ? rZ : sZ[IZ]) && void 0 !== yZ ? yZ : 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) ? null : GZ;
-         return this.byId.set(ZZ, KZ), KZ
+     }
+ 
+     function Th(hh) {
+       let {
+         subscription: bh
+       } = hh;
+       const Bh = nh(bh),
+         xh = oh(Bh ? bh.actions.changeAtRenewalTo : null),
+         kh = Bh ? bh.info.pendingProductId : null,
+         Oh = null === kh ? null : (0, Vh.I)(kh);
+       return null === bh || 0 === xh.length && null === Oh ? null : {
+         subscription: bh,
+         levels: xh,
+         movingTo: Oh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L269-L272` → after: `L1694-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1694-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1694-L1723) · [Before (L269-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L269-L272)

```diff
-       getDrawnIds() {
-         const ZZ = new Uint8Array(65536);
-         for (let fZ = 1; fZ < 65536; fZ++) void 0 !== aZ.j[fZ] && null !== this.get(fZ) && (ZZ[fZ] = 1);
-         return ZZ
+     }
+     const Hh = {
+       placementId: Vh.J,
+       plan: {
+         item: Vh.J
+       },
+       loadPreview: null
+     };
+ 
+     function th(hh) {
+       let {
+         inPopup: bh = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Bh = (0, Oh.useMemberCorePlansSold)(),
+         {
+           offer: nh,
+ ... (14 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L274-L280` → after: `L1725-L1741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1725-L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1725-L1741) · [Before (L274-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L274-L280)

```diff
-       drawPixel(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         const yZ = function(ZZ, fZ, QZ) {
-             const aZ = ZZ - fZ + (ZZ - QZ);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * aZ))
-           }(aZ, sZ === pZ ? aZ : sZ, GZ === pZ ? aZ : GZ),
-           rZ = this.get(QZ);
-         ZZ[fZ] = rZ[0] * yZ, ZZ[fZ + 1] = rZ[1] * yZ, ZZ[fZ + 2] = rZ[2] * yZ, ZZ[fZ + 3] = 255
+       return Bh && "unavailable" !== (null === nh || void 0 === nh ? void 0 : nh.kind) ? "loaded" === (null === nh || void 0 === nh ? void 0 : nh.kind) && (wh = (0, Zh.h)(nh.packages)) : wh = [], {
+         plans: wh,
+         loadFailed: Bh && "loadFailed" === (null === nh || void 0 === nh ? void 0 : nh.kind),
+         retry: Xh,
+         purchaseUnderWay: oh || Kh,
+         subscribeHeld: Th,
+         notice: Wh,
+         subscribePlan: async function(hh, bh) {
+           if (!await lh(hh)) return null;
+           const Bh = await fh(hh.pkg, bh);
+           return "completed" === (null === Bh || void 0 === Bh ? void 0 : Bh.kind) && vh.c.refresh(), Bh
+         },
+         changePlan: async function(hh, bh, Bh) {
+           if (!await lh(bh)) return null;
+           const xh = await fh(bh.pkg, Bh, hh.subscription.key);
+           return "completed" === (null === xh || void 0 === xh ? void 0 : xh.kind) && (vh.c.refresh(), th.current && hh.reload()), xh
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L284` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1745) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L284)

```diff
-   10380: (ZZ, fZ, QZ) => {
+   10555: (hh, bh, Bh) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L286-L287` → after: `L1747-L1748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1747-L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1747-L1748) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L286-L287)

```diff
-       d: () => sZ,
-       g: () => GZ
+       b: () => Xh,
+       f: () => Kh
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L289-L294` → after: `L1750-L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1750-L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1750-L1773) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L289-L294)

```diff
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   43789: (ZZ, fZ, QZ) => {
-     var aZ = QZ(43794);
+     var xh = Bh(52),
+       Vh = Bh(5407),
+       kh = Bh(5404),
+       Oh = Bh(119),
+       vh = Bh(1388),
+       Zh = Bh(2139),
+       Rh = Bh(2748),
+       nh = Bh(5458),
+       oh = Bh(5714),
+       Wh = Bh(5721),
+       Th = Bh(5700),
+       Hh = Bh(5382),
+       th = Bh(5390);
+ 
+     function fh(hh, bh) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L297-L299` → after: `L1776-L1878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1776-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1776-L1878) · [Before (L297-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L297-L299)

```diff
-       for (var fZ, QZ, sZ = 0, GZ = ZZ.length, pZ = 0; pZ < ZZ.length;) {
-         for (fZ = ZZ[pZ], QZ = 0; pZ < GZ && ZZ[pZ] === fZ;) ++pZ, ++QZ;
-         sZ += aZ.log2(QZ) / 7 | 0, sZ += aZ.log2(fZ >>> 0) / 7 | 0, sZ += 2
+       var bh;
+       return null !== (bh = hh.pendingProductId) && void 0 !== bh ? bh : hh.productId
+     }
+ 
+     function Kh(hh, bh) {
+       var Bh;
+       const {
+         userContext: Vh
+       } = (0, vh.e)(), Kh = (0, Rh.usePurchasesAllowed)(), mh = bh && Kh, wh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.placementId) && void 0 !== Bh ? Bh : null, lh = (0, xh.useRef)(hh);
+       lh.current = hh;
+       const [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)(0);
+       (0, xh.useEffect)((() => {
+         if (!mh) return;
+         let hh = !1;
+         const bh = () => {
+           (async function(hh) {
+ ... (87 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L303-L311` → after: `L1881-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1881-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1881-L1889) · [Before (L303-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L303-L311)

```diff
-     fZ.size = sZ, fZ.encode = function(ZZ, fZ) {
-       fZ || (fZ = new Uint8Array(sZ(ZZ)));
-       for (var QZ, aZ, GZ = 0, pZ = fZ.length, yZ = 0; yZ < ZZ.length;) {
-         for (QZ = ZZ[yZ], aZ = 0; yZ < ZZ.length && ZZ[yZ] === QZ;) ++yZ, ++aZ;
-         for (; GZ < pZ && aZ >= 128;) fZ[GZ++] = 128 + (127 & aZ), aZ >>>= 7;
-         if (GZ >= pZ) throw new Error("RLE buffer overflow");
-         for (fZ[GZ++] = aZ, QZ >>>= 0; GZ < pZ && QZ >= 128;) fZ[GZ++] = 128 + (127 & QZ), QZ >>>= 7;
-         if (GZ >= pZ) throw new Error("RLE buffer overflow");
-         fZ[GZ++] = QZ
+   },
+   10281: (hh, bh, Bh) => {
+     function xh(hh) {
+       let bh = kh[hh];
+       const Bh = hh.split(" ");
+       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
+         const hh = Bh.join(" "),
+           xh = Vh[hh];
+         xh && (bh = xh)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L314-L321` → after: `L1892-L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR1892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L1892-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L1892-L2083) · [Before (L314-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L314-L321)

```diff
-     }, fZ.decode = function(ZZ, fZ) {
-       for (var QZ, aZ, sZ, GZ, pZ = fZ.length, yZ = ZZ.length, rZ = 0, NZ = 0; NZ < yZ;) {
-         for (QZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) QZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
-         if (QZ += ZZ[NZ++] << aZ, NZ >= yZ) throw new Error("RLE buffer underrun");
-         if (rZ + QZ > pZ) throw new Error("Chunk buffer overflow");
-         for (sZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) sZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
-         if (NZ >= yZ) throw new Error("RLE buffer underrun");
-         for (sZ += ZZ[NZ++] << aZ, GZ = 0; GZ < QZ; ++GZ) fZ[rZ++] = sZ
+     }
+     Bh.d(bh, {
+       e: () => kh,
+       g: () => xh
+     });
+     const Vh = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+ ... (176 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L326-L342` → after: `L2087-L2126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2087-L2126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L2087-L2126) · [Before (L326-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L326-L342)

```diff
-   43794: (ZZ, fZ) => {
-     function QZ(ZZ) {
-       var fZ = 32;
-       return (ZZ &= -ZZ) && fZ--, 65535 & ZZ && (fZ -= 16), 16711935 & ZZ && (fZ -= 8), 252645135 & ZZ && (fZ -= 4), 858993459 & ZZ && (fZ -= 2), 1431655765 & ZZ && (fZ -= 1), fZ
-     }
-     fZ.INT_BITS = 32, fZ.INT_MAX = 2147483647, fZ.INT_MIN = -1 << 31, fZ.sign = function(ZZ) {
-       return (ZZ > 0) - (ZZ < 0)
-     }, fZ.abs = function(ZZ) {
-       var fZ = ZZ >> 31;
-       return (ZZ ^ fZ) - fZ
-     }, fZ.min = function(ZZ, fZ) {
-       return fZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
-     }, fZ.max = function(ZZ, fZ) {
-       return ZZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
-     }, fZ.isPow2 = function(ZZ) {
-       return !(ZZ & ZZ - 1) && !!ZZ
- ... (1 more removed lines; see GitHub link above)
+   10266: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => fh,
+       g: () => Xh,
+       i: () => Hh,
+       j: () => oh,
+       n: () => Wh
+     });
+     var xh = Bh(10274),
+       Vh = Bh(10283),
+       kh = Bh(10281),
+       Oh = Bh(119);
+     const vh = new Set(["Air", "Unloaded", "temp"]),
+       Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       Rh = new Set(xh.g);
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L344-L363` → after: `L2128-L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2128-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L2128-L2145) · [Before (L344-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L344-L363)

```diff
-       return fZ = (ZZ > 65535) << 4, fZ |= QZ = ((ZZ >>>= fZ) > 255) << 3, fZ |= QZ = ((ZZ >>>= QZ) > 15) << 2, (fZ |= QZ = ((ZZ >>>= QZ) > 3) << 1) | (ZZ >>>= QZ) >> 1
-     }, fZ.log10 = function(ZZ) {
-       return ZZ >= 1e9 ? 9 : ZZ >= 1e8 ? 8 : ZZ >= 1e7 ? 7 : ZZ >= 1e6 ? 6 : ZZ >= 1e5 ? 5 : ZZ >= 1e4 ? 4 : ZZ >= 1e3 ? 3 : ZZ >= 100 ? 2 : ZZ >= 10 ? 1 : 0
-     }, fZ.popCount = function(ZZ) {
-       return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
-     }, fZ.countTrailingZeros = QZ, fZ.nextPow2 = function(ZZ) {
-       return ZZ += 0 === ZZ, --ZZ, ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) + 1
-     }, fZ.prevPow2 = function(ZZ) {
-       return ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) - (ZZ >>> 1)
-     }, fZ.parity = function(ZZ) {
-       return ZZ ^= ZZ >>> 16, ZZ ^= ZZ >>> 8, ZZ ^= ZZ >>> 4, 27030 >>> (ZZ &= 15) & 1
-     };
-     var aZ = new Array(256);
-     ! function(ZZ) {
-       for (var fZ = 0; fZ < 256; ++fZ) {
-         var QZ = fZ,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+     }
+   },
+   10547: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       let Bh = function(hh) {
+         let bh = 0;
+         for (const {
+             cores: Bh
+           }
+           of hh) bh += Bh;
+         return bh
+       }(hh);
+       const xh = [],
+         Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
+       for (const kh of Vh) {
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L365-L377` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/176.js#L2147) · [Before (L365-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/176.js#L365-L377)

```diff
-     }(aZ), fZ.reverse = function(ZZ) {
-       return aZ[255 & ZZ] << 24 | aZ[ZZ >>> 8 & 255] << 16 | aZ[ZZ >>> 16 & 255] << 8 | aZ[ZZ >>> 24 & 255]
-     }, fZ.interleave2 = function(ZZ, fZ) {
-       return (ZZ = 1431655765 & ((ZZ = 858993459 & ((ZZ = 252645135 & ((ZZ = 16711935 & ((ZZ &= 65535) | ZZ << 8)) | ZZ << 4)) | ZZ << 2)) | ZZ << 1)) | (fZ = 1431655765 & ((fZ = 858993459 & ((fZ = 252645135 & ((fZ = 16711935 & ((fZ &= 65535) | fZ << 8)) | fZ << 4)) | fZ << 2)) | … [truncated]
-     }, fZ.deinterleave2 = function(ZZ, fZ) {
-       return (ZZ = 65535 & ((ZZ = 16711935 & ((ZZ = 252645135 & ((ZZ = 858993459 & ((ZZ = ZZ >>> fZ & 1431655765) | ZZ >>> 1)) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 16)) << 16 >> 16
-     }, fZ.interleave3 = function(ZZ, fZ, QZ) {
-       return ZZ = 1227133513 & ((ZZ = 3272356035 & ((ZZ = 251719695 & ((ZZ = 4278190335 & ((ZZ &= 1023) | ZZ << 16)) | ZZ << 8)) | ZZ << 4)) | ZZ << 2), (ZZ |= (fZ = 1227133513 & ((fZ = 3272356035 & ((fZ = 251719695 & ((fZ = 4278190335 & ((fZ &= 1023) | fZ << 16)) | fZ << 8)) | f … [truncated]
-     }, fZ.deinterleave3 = function(ZZ, fZ) {
-       return (ZZ = 1023 & ((ZZ = 4278190335 & ((ZZ = 251719695 & ((ZZ = 3272356035 & ((ZZ = ZZ >>> fZ & 1227133513) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 8)) | ZZ >>> 16)) << 22 >> 22
-     }, fZ.nextCombination = function(ZZ) {
-       var fZ = ZZ | ZZ - 1;
-       return fZ + 1 | (~fZ & -~fZ) - 1 >>> QZ(ZZ) + 1
+       return xh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   44392: (ZZ, fZ, QZ) => {
+   43695: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => aZ,
-       textureAnimationData: () => sZ.o,
-       textureNameToIndex: () => sZ.q
+       emptyColumnHeight: () => mh,
+       loadHeatmapSchematic: () => wh,
+       readSchematicBlocks: () => lh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L13` → after: `L10-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L10-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L284) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L13)

```diff
-     const aZ = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ZZ => [ZZ, `${ZZ}_block`])));
-     var sZ = QZ(10264)
-   },
-   10380: (ZZ, fZ, QZ) => {
+     var xh = Bh(4111),
+       Vh = Bh.n(xh),
+       kh = Bh(4069),
+       Oh = Bh(43702),
+       vh = Bh(889),
+       Zh = Bh(10287),
+       Rh = Bh(43713);
+     const nh = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (259 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L18` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/177.js#L289) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/177.js#L18)

```diff
-     var aZ = QZ(10310);
+     var xh = Bh(10324);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L20` → after: `L291-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L291-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/177.js#L291-L378) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/177.js#L20)

```diff
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+   },
+   43702: (hh, bh, Bh) => {
+     var xh = Bh(43708);
+ 
+     function Vh(hh) {
+       for (var bh, Bh, Vh = 0, kh = hh.length, Oh = 0; Oh < hh.length;) {
+         for (bh = hh[Oh], Bh = 0; Oh < kh && hh[Oh] === bh;) ++Oh, ++Bh;
+         Vh += xh.log2(Bh) / 7 | 0, Vh += xh.log2(bh >>> 0) / 7 | 0, Vh += 2
+       }
+       return Vh
+     }
+     bh.size = Vh, bh.encode = function(hh, bh) {
+       bh || (bh = new Uint8Array(Vh(hh)));
+       for (var Bh, xh, kh = 0, Oh = bh.length, vh = 0; vh < hh.length;) {
+         for (Bh = hh[vh], xh = 0; vh < hh.length && hh[vh] === Bh;) ++vh, ++xh;
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   43537: (ZZ, fZ, QZ) => {
+   44317: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L8) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L11)

```diff
-       getBlockFaces: () => CZ,
-       getBlockTextureUrl: () => KZ,
-       getIngameIconUrl: () => qZ,
-       getItemIconUrl: () => uZ,
-       getItemTextureUrl: () => vZ,
-       getParticleTextureUrl: () => zZ
+       FORMER_BLOCK_IMAGE_NAMES: () => xh,
+       textureAnimationData: () => Vh.s,
+       textureNameToIndex: () => Vh.t
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/178.js#L10-L11) · [Before (L13-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/178.js#L13-L81)

```diff
-     var aZ = QZ(10337),
-       sZ = QZ(10260),
-       GZ = QZ(14003),
-       pZ = QZ(6565);
-     const yZ = new Set,
-       rZ = new Set;
-     let NZ = null;
- 
-     function gZ(ZZ) {
-       yZ.has(ZZ) || (yZ.add(ZZ), rZ.add(ZZ), NZ ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${rZ.size} names`, [...rZ]), rZ.clear(), NZ = null
-       }), 1e3))
-     }
- 
-     function IZ(ZZ, fZ) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const xh = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((hh => [hh, `${hh}_block`])));
+     var Vh = Bh(10287)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/178.js#L13) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/178.js#L83)

```diff
-   10393: (ZZ, fZ, QZ) => {
+   10422: (hh, bh, Bh) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/178.js#L15-L16) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/178.js#L85)

```diff
-       b: () => aZ
+       d: () => Vh,
+       g: () => kh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/178.js#L18-L20) · [Before (L87-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/178.js#L87-L245)

```diff
-     const aZ = {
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
- ... (143 more removed lines; see GitHub link above)
+     var xh = Bh(10324);
+     const Vh = "Air",
+       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L83) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   42900: (ZZ, fZ, QZ) => {
+   43419: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getBlockFaces: () => Wh,
+       getBlockTextureUrl: () => Th,
+       getIngameIconUrl: () => fh,
+       getItemIconUrl: () => th,
+       getItemTextureUrl: () => Hh,
+       getParticleTextureUrl: () => Xh
+     });
+     var xh = Bh(10368),
+       Vh = Bh(10283),
+       kh = Bh(14200),
+       Oh = Bh(6658);
+     const vh = new Set,
+       Zh = new Set;
+     let Rh = null;
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L201` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/179.js#L85) · [Before (L6-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/179.js#L6-L201)

```diff
-       c: () => qZ,
-       e: () => hZ,
-       g: () => KZ,
-       i: () => nZ,
-       l: () => CZ,
-       o: () => oZ,
-       q: () => zZ
-     });
-     var aZ = QZ(39794),
-       sZ = QZ(4607),
-       GZ = QZ(4610),
-       pZ = QZ(13327),
-       yZ = QZ(1900),
-       rZ = QZ(7099),
-       NZ = QZ(74),
-       gZ = QZ(92),
- ... (180 more removed lines; see GitHub link above)
+       c: () => xh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L204-L228` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L88-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/179.js#L88-L243) · [Before (L204-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/179.js#L204-L228)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       sZ = 12,
-       GZ = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       pZ = .45;
- 
-     function yZ(ZZ, fZ, QZ) {
-       return Math.min(QZ, Math.max(fZ, ZZ))
-     }
- ... (9 more removed lines; see GitHub link above)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   10463: (ZZ, fZ, QZ) => {
+   42840: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L7)

```diff
-       e: () => yZ,
-       f: () => rZ
+       c: () => fh,
+       g: () => Kh,
+       i: () => Th,
+       l: () => wh,
+       m: () => Wh,
+       o: () => mh,
+       p: () => Xh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L14-L29) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L9-L12)

```diff
-     var aZ = QZ(5396),
-       sZ = QZ(4066),
-       GZ = QZ(5609),
-       pZ = QZ(1395);
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+       Rh = Bh(52),
+       nh = Bh(66),
+       oh = Bh(1364);
+ 
+     function Wh() {
+       var hh;
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
+       })
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L34) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L16)

```diff
-         item: fZ
+         show: Bh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L36-L44) · [Before (L18-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L18-L42)

```diff
-       if ("giftVoucher" === fZ.kind) {
-         const ZZ = (0, aZ.b)(fZ.pack);
-         return null === ZZ ? null : (0, pZ.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: ZZ,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const QZ = function(ZZ) {
-         switch (ZZ.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: ZZ.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
+       return (0, Rh.useEffect)((() => {
+         var hh;
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
+         showing: Bh,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Zh || void 0 === Zh ? void 0 : Zh.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L49-L51) · [Before (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L46-L66)

```diff
-     function rZ(ZZ, fZ) {
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: fZ("metaInventory:xpBoostTitle", {
-               multiplier: ZZ.multiplier
-             }), detail: fZ("metaInventory:xpBoostDetail", {
-               minutes: ZZ.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function th(hh) {
+       let bh = Hh.get(hh);
+       return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L105` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L56) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L105)

```diff
-         item: fZ,
-         close: QZ
+         placement: bh = "bottom"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L107-L232` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L58-L64) · [Before (L107-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L107-L232)

```diff
-       const {
-         t: aZ
-       } = (0, NZ.J)(), {
-         userContext: sZ
-       } = (0, qZ.d)(), {
-         friends: GZ
-       } = (0, oZ.k)(), yZ = (0, pZ.useMemo)((() => (0, oZ.h)(GZ).slice(0, 5)), [GZ]), [rZ, CZ] = (0, pZ.useState)(""), [KZ, uZ] = (0, pZ.useState)(null), [zZ, nZ] = (0, pZ.useState)(null), XZ = (0, pZ.useRef)(null), dZ = (0, SZ.j)(), {
-         suggestions: EZ,
-         loaded: tZ
-       } = (0, SZ.n)({
-         selfName: sZ.getPlayerName(),
-         max: dZ ? void 0 : 0
-       }), [iZ, HZ] = (0, pZ.useState)(null), {
-         showPicker: PZ,
-         showChooseFriendLink: UZ,
-         typeNameInstead: kZ,
- ... (110 more removed lines; see GitHub link above)
+       const Bh = (0, Rh.useRef)(null);
+       return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
+         ref: Bh,
+         id: `clientGameHud-${bh}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L237-L244` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L68-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L68-L91) · [Before (L237-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L237-L244)

```diff
-     function EZ(ZZ, fZ, QZ) {
-       if (null === ZZ.expiresAt) return fZ("metaInventory:noExpiry");
-       if (ZZ.expiresAt <= QZ) return fZ("metaInventory:expired");
-       const aZ = (0, dZ.b)(Math.ceil((ZZ.expiresAt - QZ) / 6e4));
-       return "blockPass" === ZZ.source ? fZ("metaInventory:expiresWithSeason", {
-         time: aZ
-       }) : fZ("metaInventory:expiresIn", {
-         time: aZ
+     function Xh(hh) {
+       return (0, Zh.g)(th(hh))
+     }
+ 
+     function Kh(hh) {
+       let {
+         children: bh,
+         placement: Bh = "bottom"
+       } = hh;
+       const xh = Xh(Bh);
+       return xh ? (0, nh.createPortal)(bh, xh) : null
+     }
+     const mh = new Zh.c;
+ 
+     function wh() {
+       const hh = (0, Zh.g)(mh);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L247` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L94-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L94-L100) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L247)

```diff
-     var tZ = QZ(10471);
+   },
+   39752: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => kh
+     });
+     var xh = Bh(7502),
+       Vh = Bh(7492);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L251-L253` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L109) · [Before (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L251-L253)

```diff
-         item: fZ,
-         busy: QZ,
-         onAct: aZ
+         children: bh,
+         showing: Bh,
+         globallyUniqueKey: kh,
+         alwaysMountChildren: Oh = !1,
+         doGameplayStartStopOnShow: vh = !0,
+         keepsMovement: Zh = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L255-L276` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L111) · [Before (L255-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L255-L276)

```diff
-       const {
-         t: sZ
-       } = (0, NZ.J)(), GZ = () => {
-         aZ(fZ)
-       };
-       switch (fZ.kind) {
-         case "xpBoost":
-           return (0, MZ.jsx)(vZ.k, {
-             className: "MetaInventoryItemAction",
-             disabled: QZ,
-             onClick: GZ,
-             children: sZ("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, MZ.jsx)(vZ.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L278` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L113-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L113-L140) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L278)

```diff
-     const HZ = new Set;
+   },
+   13446: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+       h: () => Vh
+     });
+     let xh = null;
+     const Vh = function(hh) {
+         const bh = {
+           cycle: hh,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return xh = bh, () => {
+           xh === bh && (xh = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L282-L285` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L144-L146) · [Before (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L282-L285)

```diff
-         stack: fZ,
-         busy: QZ,
-         newIds: aZ,
-         onAct: sZ
+         zoom: bh,
+         zoomInLabel: Bh,
+         zoomOutLabel: Oh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L296-L315` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L149-L155) · [Before (L296-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L296-L315)

```diff
-         className: "MetaInventoryItem",
-         onClick: uZ,
-         children: [IZ && (0, MZ.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: GZ("metaInventory:new")
-         }), (0, MZ.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, MZ.jsx)(LZ.e, {
-             item: gZ
-           }), fZ.items.length > 1 && (0, MZ.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", fZ.items.length]
-           })]
-         }), (0, MZ.jsxs)("div", {
-           ...(0, vZ.db)(),
-           "data-pad-focusable": !0,
- ... (4 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Vh.jsx)("button", {
+           type: "button",
+           "aria-label": Bh,
+           disabled: bh.view.zoom >= xh.c,
+           onClick: () => {
+             bh.zoomBy(kh)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L317-L330` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L157-L163) · [Before (L317-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L317-L330)

```diff
-           children: [(0, MZ.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: CZ
-           }), (0, MZ.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: KZ
-           }), yZ && (0, MZ.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: EZ(gZ, GZ, Date.now())
-           })]
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           onClick: ZZ => {
-             ZZ.stopPropagation()
+           children: "+"
+         }), (0, Vh.jsx)("button", {
+           type: "button",
+           "aria-label": Oh,
+           disabled: bh.view.zoom <= 1,
+           onClick: () => {
+             bh.zoomBy(1 / kh)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L332-L336` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L165) · [Before (L332-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L332-L336)

```diff
-           children: (0, MZ.jsx)(iZ, {
-             item: gZ,
-             busy: QZ,
-             onAct: sZ
-           })
+           children: "\u2212"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L343` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L278) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L343)

```diff
-         boost: fZ
+         icon: bh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L345-L347` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L280-L282) · [Before (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L345-L347)

```diff
-       const {
-         t: QZ
-       } = (0, NZ.J)();
+       const Bh = (0, xh.useCallback)((hh => {
+         null === hh || void 0 === hh || hh.replaceChildren((0, Vh.e)(bh))
+       }), [bh]);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L349-L353` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L284-L285) · [Before (L349-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L349-L353)

```diff
-         className: "MetaInventorySectionNote",
-         children: QZ("metaInventory:running", {
-           multiplier: fZ.multiplier,
-           minutes: Math.max(1, Math.ceil(fZ.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: Bh
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L358-L380` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L406) · [Before (L358-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L358-L380)

```diff
-       let {
-         title: fZ,
-         stacks: QZ,
-         busy: aZ,
-         newIds: sZ,
-         onAct: GZ,
-         note: pZ
-       } = ZZ;
-       return 0 === QZ.length ? null : (0, MZ.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, MZ.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [fZ, pZ]
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: QZ.map((ZZ => (0, MZ.jsx)(PZ, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(wh, hh) || hh.startsWith("npc_")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L383` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L409-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L409-L426) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L383)

```diff
-     function VZ() {
+     function ih(hh) {
+       var bh;
+       const Bh = null !== (bh = wh[hh]) && void 0 !== bh ? bh : hh.startsWith("npc_") ? Oh : Hh;
+       if ("portal" !== hh) return lh(Bh, "SkyblockMapIcon");
+       const xh = document.createElement("span");
+       xh.className = "SkyblockMapIcon Portal";
+       const Vh = document.createElement("span");
+       return Vh.className = "SkyblockMapIconTint", Vh.style.maskImage = Vh.style.webkitMaskImage = `url("${oh}")`, xh.append(lh(Bh, "SkyblockMapIconLayer"), Vh, lh(oh, "SkyblockMapIconLayer SkyblockMapIconShade")), xh
+     }
+   },
+   66497: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh
+     });
+     var xh = Bh(6187),
+       Vh = Bh(1467);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L386-L397` → after: `L429-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L429-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L429-L460) · [Before (L386-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L386-L397)

```diff
-       } = (0, NZ.J)(), fZ = (0, KZ.useNavigatePreserveSearch)(), {
-         userContext: QZ,
-         isUserContextUpdating: aZ
-       } = (0, qZ.d)(), hZ = (0, eZ.C)(QZ), oZ = (0, eZ.m)(), [JZ, cZ] = (0, pZ.useState)(!1), bZ = (0, uZ.c)(), AZ = (0, eZ.w)();
-       (0, pZ.useEffect)((() => {
-         AZ && fZ((0, yZ.i)({
-           name: QZ.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [AZ, fZ, QZ]);
-       const [WZ, SZ] = (0, pZ.useState)(null);
+       } = (0, Vh.D)();
+       (0, xh.c)(15e3, Bh);
+       const Oh = Math.ceil((bh - Date.now()) / 6e4);
+       return Oh <= 0 ? kh(hh.rotatesSoon) : Oh < 60 ? kh(hh.rotatesMinutes, {
+         minutes: String(Oh)
+       }) : kh(hh.rotatesHours, {
+         hours: String(Math.floor(Oh / 60)),
+         minutes: String(Oh % 60)
+       })
+     }
+   },
+   66436: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = Bh(14148);
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L399` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L462) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L399)

```diff
-         SZ(null)
+         Rh(Vh.e)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L401-L450` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L464-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L464-L471) · [Before (L401-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L401-L450)

```diff
-         if (null === hZ || null !== WZ) return;
-         const ZZ = hZ.items.filter((ZZ => ZZ.isNew));
-         SZ(ZZ.length < hZ.items.length ? new Set(ZZ.map((ZZ => ZZ.id))) : HZ), (0, eZ.j)(QZ, !0)
-       }), [hZ, WZ, QZ]);
-       const LZ = async ZZ => {
-         if ("giftVoucher" !== ZZ.kind) {
-           if (cZ(!0), "xpBoost" === ZZ.kind) {
-             const fZ = await (0, eZ.v)(QZ, ZZ.id);
-             gZ.k.showMessage("used" === fZ ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
-                 minutes: String(ZZ.minutes)
-               }
-             } : {
-               translationKey: `metaInventory:useError_${fZ}`
-             })
- ... (34 more removed lines; see GitHub link above)
+         const Bh = hh.current;
+         if (!bh || !Bh) return;
+         const xh = () => (0, Vh.f)(Bh.clientWidth, Bh.clientHeight, vh),
+           Zh = hh => {
+             const bh = Bh.getBoundingClientRect();
+             return {
+               x: (hh.clientX - bh.left) / bh.width,
+               y: (hh.clientY - bh.top) / bh.height
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L452-L517` → after: `L473-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L473-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L473-L527) · [Before (L452-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L452-L517)

```diff
-           })
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, MZ.jsx)(vZ.b, {
-             onClick: bZ,
-             children: ZZ("general:back")
-           })
-         }), (0, MZ.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, MZ.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, MZ.jsx)(zZ.d, {}), ZZ("metaInventory:title")]
-           }), PZ && (0, MZ.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, MZ.jsx)(CZ.d, {})
-           }), null === hZ && !PZ && (0, MZ.jsxs)("div", {
- ... (50 more removed lines; see GitHub link above)
+           },
+           nh = new Map;
+         let oh = {
+             x: 0,
+             y: 0
+           },
+           Wh = !1,
+           Th = 0;
+         const Hh = hh => {
+             hh.preventDefault();
+             const bh = hh.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * hh.deltaY : hh.deltaY,
+               Bh = Zh(hh);
+             Rh((hh => (0, Vh.n)(hh, Math.exp(-bh * Oh), Bh.x, Bh.y, xh())))
+           },
+           th = hh => {
+             "mouse" === hh.pointerType && 0 !== hh.button || (nh.set(hh.pointerId, Zh(hh)), 1 === nh.size && (oh = {
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L520` → after: `L530-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L530-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L530-L716) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L520)

```diff
-   10471: (ZZ, fZ, QZ) => {
+   10503: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Vh,
+       h: () => Oh
+     });
+     const xh = [{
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
+ ... (171 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L522-L528` → after: `L718-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L718-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L718-L737) · [Before (L522-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L522-L528)

```diff
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return `voucher:${ZZ.pack}`;
-         case "xpBoost":
-           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
-         case "gameGold":
-           return `gold:${ZZ.currency}:${ZZ.amount}`
+       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof hh) {
+         if (!Number.isFinite(hh)) return "0";
+         if (Math.abs(hh) < 100) {
+           const bh = hh < 0 ? "-" : "",
+             Bh = Math.abs(hh);
+           return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         bh = BigInt(Math.floor(hh))
+       } else bh = hh;
+       const Vh = bh < 0n ? -bh : bh,
+         kh = bh < 0n ? "-" : "",
+         Oh = Vh.toString();
+       if (Oh.length <= Bh) return `${kh}${Oh}`;
+       const vh = 3 * Math.floor((Oh.length - 1) / 3);
+       if (vh < 3) return `${kh}${Oh}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L533-L546` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L763-L767) · [Before (L533-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L533-L546)

```diff
-       const fZ = new Map;
-       for (const sZ of ZZ) {
-         var QZ;
-         const ZZ = aZ(sZ);
-         fZ.set(ZZ, [...null !== (QZ = fZ.get(ZZ)) && void 0 !== QZ ? QZ : [], sZ])
-       }
-       return [...fZ.entries()].map((ZZ => {
-         let [fZ, QZ] = ZZ;
-         return {
-           key: fZ,
-           items: [...QZ].sort(((ZZ, fZ) => {
-             var QZ, aZ;
-             return (null !== (QZ = ZZ.expiresAt) && void 0 !== QZ ? QZ : 1 / 0) - (null !== (aZ = fZ.expiresAt) && void 0 !== aZ ? aZ : 1 / 0) || ZZ.createdAt - fZ.createdAt
-           }))
+       const bh = Math.abs(hh),
+         Bh = hh < 0 ? "-" : "";
+       for (const {
+           threshold: xh,
+           suffix: Vh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L548` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L769-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L769-L775) · [Before (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L548)

```diff
-       }))
+         of kh)
+         if (bh >= xh) {
+           const hh = bh / xh;
+           if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
+           let kh;
+           return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
+         } return `${Bh}${bh}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L554` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/180.js#L778-L807) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/180.js#L554)

```diff
-   10455: () => {}
+   23214: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25363: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27884: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29532: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   31220: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   31244: hh => {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L4)

```diff
-   10463: (ZZ, fZ, QZ) => {
+   10516: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L7)

```diff
-       f: () => rZ
+       h: () => Zh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var aZ = QZ(5396),
-       sZ = QZ(4066),
-       GZ = QZ(5609),
-       pZ = QZ(1395);
+     var xh = Bh(5596),
+       Vh = Bh(4715),
+       kh = Bh(5781),
+       Oh = Bh(1364);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L19)

```diff
-         const ZZ = (0, aZ.b)(fZ.pack);
+         const hh = (0, xh.c)(bh.pack);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L41)

```diff
-       return null === QZ ? null : (0, pZ.jsx)(GZ.d, {
+       return null === Bh ? null : (0, Oh.jsx)(kh.b, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L50)

```diff
-             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
+             title: (0, Vh.f)(hh.pack), detail: bh("metaInventory:voucherDetail")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L62)

```diff
-             title: fZ(`metaInventory:goldTitle_${ZZ.currency}`, {
+             title: bh(`metaInventory:goldTitle_${hh.currency}`, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L64)

```diff
-             }), detail: fZ(`metaInventory:goldArrives_${ZZ.currency}`)
+             }), detail: bh(`metaInventory:goldArrives_${hh.currency}`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L69-L71) · [Before (L69-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L69-L105)

```diff
-   10471: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return `voucher:${ZZ.pack}`;
-         case "xpBoost":
-           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
-         case "gameGold":
-           return `gold:${ZZ.currency}:${ZZ.amount}`
-       }
-     }
- 
-     function sZ(ZZ) {
-       const fZ = new Map;
-       for (const sZ of ZZ) {
-         var QZ;
- ... (21 more removed lines; see GitHub link above)
+   10512: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => ch
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L107-L116` → after: `L73-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L73-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L73-L100) · [Before (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L107-L116)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1573),
-       GZ = QZ(1509),
-       pZ = QZ(116),
-       yZ = QZ(39506),
-       rZ = QZ(1422),
-       NZ = QZ(1909),
-       gZ = QZ(2253),
-       IZ = QZ(1829),
-       CZ = QZ(1395);
+     Bh(10514);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(7724),
+       Oh = Bh(52),
+       vh = Bh(745),
+       Zh = Bh(7726),
+       Rh = Bh(1467),
+       nh = Bh(2150),
+       oh = Bh(1835),
+       Wh = Bh(1937),
+       Th = Bh(1974),
+       Hh = Bh(1924),
+       th = Bh(7792),
+       fh = Bh(1388),
+       Xh = Bh(7174),
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L121-L123` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L105) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L121-L123)

```diff
-         onRenamed: QZ,
-         passEscape: KZ = !1,
-         autoFocus: vZ = !1
+         item: bh,
+         close: Bh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L127` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L109) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L127)

```diff
-       } = (0, GZ.J)(), {
+       } = (0, Rh.D)(), {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L129-L163` → after: `L111-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L111-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L111-L192) · [Before (L129-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L129-L163)

```diff
-       } = (0, rZ.d)(), [zZ, hZ] = (0, aZ.useState)(null !== (fZ = qZ.getPlayerName()) && void 0 !== fZ ? fZ : ""), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), bZ = (0, aZ.useRef)(null), AZ = (0, aZ.useRef)(QZ);
-       AZ.current = QZ;
-       const WZ = (0, aZ.useRef)(!0);
- 
-       function SZ(ZZ) {
-         ZZ !== zZ && ((0, sZ.q)(ZZ) ? (ZZ = (0, sZ.u)(ZZ), nZ(uZ("homePage:nameCharacters"))) : nZ(null), bZ.current && (bZ.current.value = ZZ), hZ(ZZ))
-       }
-       return (0, aZ.useEffect)((() => (WZ.current = !0, () => {
-         WZ.current = !1
-       })), []), (0, aZ.useEffect)((() => {
-         var ZZ;
-         hZ(null !== (ZZ = qZ.getPlayerName()) && void 0 !== ZZ ? ZZ : "")
-       }), [qZ]), (0, aZ.useEffect)((() => {
-         const ZZ = bZ.current;
-         vZ && ZZ && (ZZ.focus(), ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length))
-       }), []), (0, CZ.jsxs)(CZ.Fragment, {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, fh.e)(), {
+         friends: kh
+       } = (0, mh.n)(), vh = (0, Oh.useMemo)((() => (0, mh.g)(kh).slice(0, 5)), [kh]), [Zh, Wh] = (0, Oh.useState)(""), [Th, th] = (0, Oh.useState)(null), [Xh, wh] = (0, Oh.useState)(null), Jh = (0, Oh.useRef)(null), Sh = (0, Lh.k)(), {
+         suggestions: ah,
+         loaded: Nh
+       } = (0, Lh.m)({
+         selfName: Vh.getPlayerName(),
+         max: Sh ? void 0 : 0
+       }), [gh, Fh] = (0, Oh.useState)(null), {
+         showPicker: sh,
+         showChooseFriendLink: qh,
+         typeNameInstead: zh,
+         chooseFriendInstead: ch
+       } = (0, Lh.h)({
+         pickerOn: Sh,
+         suggestions: ah,
+ ... (66 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L165` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L194) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L165)

```diff
-                 SZ((0, sZ.i)())
+                 Dh(hh.name)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L167-L177` → after: `L196-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L196-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L196-L216) · [Before (L167-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L167-L177)

```diff
-               children: (0, CZ.jsx)(IZ.d, {
-                 name: "dice",
-                 className: "ChooseRandomNameIcon"
-               })
-             }), !pZ.featureFlags.canChangeName && (0, CZ.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, sZ.e)(zZ, !pZ.featureFlags.canSeeRealPlayerNames)
-             })]
-           }), (0, CZ.jsx)(NZ.d, {
-             className: "ChooseNameButton",
-             disabled: JZ || zZ === qZ.getPlayerName(),
+               children: xh("metaInventory:gift")
+             })
+           }, hh.name)))
+         }), !sh && (0, Ih.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, Ih.jsx)(Yh.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: Jh,
+             placeholderText: xh("metaInventory:giftSearch"),
+             maxLength: Kh.h,
+             ariaLabel: xh("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: hh => {
+               Wh(hh)
+             },
+             onEnter: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L179-L187` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L218) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L179-L187)

```diff
-               zZ.length < sZ.m ? nZ(uZ("homePage:changeNameMinLengthError", {
-                 length: sZ.m
-               })) : zZ.length > sZ.k ? nZ(uZ("homePage:changeNameMaxLengthError", {
-                 length: sZ.k
-               })) : (cZ(!0), nZ(null), (0, yZ.e)(qZ, zZ).then((ZZ => {
-                 var fZ;
-                 "changed" === ZZ.outcome && (null === (fZ = AZ.current) || void 0 === fZ || fZ.call(AZ, ZZ.name));
-                 WZ.current && (cZ(!1), "taken" === ZZ.outcome ? nZ(uZ("homePage:nameTaken")) : "refused" === ZZ.outcome ? nZ(ZZ.message) : "failed" === ZZ.outcome && nZ(uZ((0, yZ.c)(ZZ.failure))))
-               })))
+               Dh(Zh)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L189` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L220) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L189)

```diff
-             children: uZ("general:choose")
+             children: xh("metaInventory:gift")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L191-L289` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L222-L231) · [Before (L191-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L191-L289)

```diff
-         }), oZ && (0, CZ.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: oZ
-         })]
-       })
-     }
-   },
-   39513: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ,
-       g: () => gZ
-     });
-     var aZ = QZ(1509),
-       sZ = QZ(116),
-       GZ = QZ(7652),
-       pZ = QZ(1422),
- ... (83 more removed lines; see GitHub link above)
+         }), qh && (0, Ih.jsx)(Qh.b, {
+           disabled: null !== Th,
+           onClick: () => {
+             Wh(""), wh(null), ch()
+           }
+         }), null !== Xh && (0, Ih.jsxs)("div", {
+           className: "MetaInventoryGiftPopupError SmallTextBold",
+           children: [(0, Ih.jsx)(oh.b, {
+             name: "triangle-exclamation"
+           }), " ", Xh]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L293-L296` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L235) · [Before (L293-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L293-L296)

```diff
-     var MZ = QZ(10713),
-       XZ = QZ(7467),
-       dZ = QZ(1957),
-       EZ = QZ(10595);
+     var Sh = Bh(5764);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L299-L347` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L238-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L238-L244) · [Before (L299-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L299-L347)

```diff
-       return dZ.c.setProfileVisibility(ZZ, fZ, QZ)
-     }
-     var iZ = QZ(10591),
-       HZ = QZ(2694),
-       PZ = QZ(6999),
-       UZ = QZ(116),
-       kZ = QZ(7483),
-       VZ = QZ(39498);
- 
-     function DZ(ZZ) {
-       let {
-         player: fZ,
-         isEditing: QZ,
-         onEdit: aZ,
-         onClose: sZ,
-         onRenamed: GZ
- ... (33 more removed lines; see GitHub link above)
+       if (null === hh.expiresAt) return bh("metaInventory:noExpiry");
+       if (hh.expiresAt <= Bh) return bh("metaInventory:expired");
+       const xh = (0, Sh.e)(Math.ceil((hh.expiresAt - Bh) / 6e4));
+       return "blockPass" === hh.source ? bh("metaInventory:expiresWithSeason", {
+         time: xh
+       }) : bh("metaInventory:expiresIn", {
+         time: xh
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L350-L354` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L247) · [Before (L350-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L350-L354)

```diff
-     var YZ = QZ(1364),
-       OZ = QZ(4414),
-       FZ = QZ(39508),
-       TZ = QZ(2158);
-     const RZ = 3e3;
+     var Nh = Bh(10518);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L358-L361` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L251-L253) · [Before (L358-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L358-L361)

```diff
-         previewRef: fZ,
-         isProfileLoading: QZ,
-         isPageReady: sZ,
-         onClosed: GZ
+         item: bh,
+         busy: Bh,
+         onAct: xh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L365-L373` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L257-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L257-L274) · [Before (L365-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L365-L373)

```diff
-       } = (0, AZ.J)(), {
-         userContext: yZ
-       } = (0, KZ.d)(), rZ = (0, YZ.j)(), NZ = (0, aZ.useRef)(null);
-       (0, aZ.useEffect)((() => {
-         var ZZ;
-         const QZ = NZ.current;
-         !rZ && QZ && (NZ.current = null, null !== (ZZ = fZ.current) && void 0 !== ZZ && ZZ.isReady() && fZ.current.setAllCosmetics(yZ.getPlayerCosmetics()), QZ.whenSaved().then((ZZ => {
-           "saved" === ZZ ? GZ() : "failed" === ZZ && TZ.k.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, Rh.D)(), kh = () => {
+         xh(bh)
+       };
+       switch (bh.kind) {
+         case "xpBoost":
+           return (0, Ih.jsx)(Hh.l, {
+             className: "MetaInventoryItemAction",
+             disabled: Bh,
+             onClick: kh,
+             children: Vh("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, Ih.jsx)(Hh.c, {
+             className: "MetaInventoryItemAction",
+             disabled: Bh,
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L375-L403` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L276) · [Before (L375-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L375-L403)

```diff
-         })))
-       }), [rZ]);
-       const gZ = () => {
-           NZ.current = (0, FZ.i)(), (0, OZ.c)("profile")
-         },
-         IZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => {
-         rZ && (IZ.current = null)
-       }), [rZ]), (0, aZ.useEffect)((() => {
-         if (!sZ || null === IZ.current) return;
-         const ZZ = setTimeout((() => {
-           var ZZ;
-           const fZ = performance.now() - (null !== (ZZ = IZ.current) && void 0 !== ZZ ? ZZ : -1 / 0);
-           IZ.current = null, fZ <= RZ && gZ()
-         }), 0);
-         return () => {
- ... (13 more removed lines; see GitHub link above)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L405-L408` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L278) · [Before (L405-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L405-L408)

```diff
-     var lZ = QZ(2858),
-       xZ = QZ(2994),
-       wZ = QZ(39513),
-       jZ = QZ(1581);
+     const Fh = new Set;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L412` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L282-L285) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L412)

```diff
-         mode: fZ
+         stack: bh,
+         busy: Bh,
+         newIds: xh,
+         onAct: Vh
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L416-L581` → after: `L289-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L289-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L289-L308) · [Before (L416-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L416-L581)

```diff
-       } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1);
-       return "prominent" === fZ ? (0, LZ.jsxs)(jZ.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, LZ.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, LZ.jsx)(WZ.d, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), QZ("socialBar:logInToSaveProgress")]
-         }), (0, LZ.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: QZ("savePrompt:popupBodyNoMinutes")
-         }), (0, LZ.jsx)(xZ.c, {
- ... (150 more removed lines; see GitHub link above)
+       } = (0, Rh.D)(), [vh, Zh] = (0, Oh.useState)(!1), [nh] = bh.items, oh = bh.items.some((hh => xh.has(hh.id))), {
+         title: Wh,
+         detail: Th
+       } = (0, ph.h)(nh, kh), th = () => {
+         Zh((hh => !hh))
+       };
+       return (0, Ih.jsxs)("div", {
+         className: "MetaInventoryItem",
+         "data-click-sound": "on",
+         onClick: th,
+         children: [oh && (0, Ih.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: kh("metaInventory:new")
+         }), (0, Ih.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, Ih.jsx)(ph.e, {
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L601` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L311-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L311-L317) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L601)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, Hh.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": vh,
+           className: "MetaInventoryItemText",
+           onClick: hh => {
+             hh.stopPropagation(), th()
+           },
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L603` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L319) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L603)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L606` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L322) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L606)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L614-L615` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L343) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L614-L615)

```diff
-     function of(ZZ) {
-       var fZ;
+     function qh(hh) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L617` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L345) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L617)

```diff
-         profile: QZ
+         boost: bh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L620-L627` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L348-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L348-L354) · [Before (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L620-L627)

```diff
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, AZ.J)();
-       let GZ = aZ("homePage:profileUnknown");
-       if (QZ.lastOnline) {
-         const ZZ = (0, AZ.r)(sZ.code, "homePage:profileTimeAgo");
-         GZ = aZ("homePage:profileTimeAgo", {
-           time: (0, pf.W)(ZZ, QZ.lastOnline, Date.now())
+         t: Bh
+       } = (0, Rh.D)();
+       return (0, Ih.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Bh("metaInventory:running", {
+           multiplier: bh.multiplier,
+           minutes: Math.max(1, Math.ceil(bh.endsInMs / 6e4))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L666` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L361-L366) · [Before (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L666)

```diff
-         releasedGames: fZ
+         title: bh,
+         stacks: Bh,
+         busy: xh,
+         newIds: Vh,
+         onAct: kh,
+         note: Oh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L668-L690` → after: `L368-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L368-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L368-L380) · [Before (L668-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L668-L690)

```diff
-       const {
-         t: QZ
-       } = (0, AZ.J)();
-       return (0, LZ.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, LZ.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: QZ("homePage:profileReleasedGames")
-         }), 0 === fZ.length && (0, LZ.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: QZ("homePage:profileNoReleasedGames")
-         }), fZ.length > 0 && (0, LZ.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: fZ.map((ZZ => (0, LZ.jsx)(nf.f, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === Bh.length ? null : (0, Ih.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, Ih.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [bh, Oh]
+         }), (0, Ih.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Bh.map((hh => (0, Ih.jsx)(sh, {
+             stack: hh,
+             busy: xh,
+             newIds: Vh,
+             onAct: kh
+           }, hh.key)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L701-L711` → after: `L385-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L385-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L385-L396) · [Before (L701-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L701-L711)

```diff
-     function Mf(ZZ, fZ, QZ) {
-       const aZ = [];
-       for (let sZ = QZ - (0, Af.q)(QZ); sZ + Af.c > fZ; sZ -= Af.c) {
-         const GZ = [];
-         for (let aZ = sZ; aZ < sZ + Af.c; aZ++) GZ.push(aZ < fZ || aZ > QZ ? null : {
-           day: aZ,
-           played: ZZ.has(aZ)
-         });
-         aZ.push({
-           start: sZ,
-           days: GZ
+     function ch() {
+       const {
+         t: hh
+       } = (0, Rh.D)(), bh = (0, Th.useNavigatePreserveSearch)(), {
+         userContext: Bh,
+         isUserContextUpdating: xh
+       } = (0, fh.e)(), Kh = (0, dh.u)(Bh), mh = (0, dh.k)(), [lh, Ch] = (0, Oh.useState)(!1), ih = (0, th.c)(), Yh = (0, dh.q)();
+       (0, Oh.useEffect)((() => {
+         Yh && bh((0, vh.e)({
+           name: Bh.getPlayerName()
+         }), {
+           replace: !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L713-L777` → after: `L398-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L398-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L398-L428) · [Before (L713-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L713-L777)

```diff
-       }
-       return aZ
-     }
-     const Xf = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function df(ZZ) {
-       return ZZ instanceof HTMLElement && void 0 !== ZZ.dataset.day ? {
-         element: ZZ,
-         day: Number(ZZ.dataset.day)
-       } : null
-     }
-     const Ef = (0, aZ.memo)((function(ZZ) {
- ... (49 more removed lines; see GitHub link above)
+       }), [Yh, bh, Bh]);
+       const [Qh, Lh] = (0, Oh.useState)(null);
+       (0, Oh.useEffect)((() => {
+         Lh(null)
+       }), [Bh]), (0, Oh.useEffect)((() => {
+         if (null === Kh || null !== Qh) return;
+         const hh = Kh.items.filter((hh => hh.isNew));
+         Lh(hh.length < Kh.items.length ? new Set(hh.map((hh => hh.id))) : Fh), (0, dh.j)(Bh, !0)
+       }), [Kh, Qh, Bh]);
+       const ph = async hh => {
+         if ("giftVoucher" !== hh.kind) {
+           if (Ch(!0), "xpBoost" === hh.kind) {
+             const bh = await (0, dh.p)(Bh, hh.id);
+             nh.f.showMessage("used" === bh ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L779-L783` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L430-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L430-L435) · [Before (L779-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L779-L783)

```diff
-         }), [VZ, PZ, uZ]);
-         const DZ = (0, aZ.useCallback)(((ZZ, fZ) => {
-             WZ(null === ZZ ? null : {
-               refusal: ZZ,
-               day: fZ
+           Ch(!1)
+         } else ! function(hh) {
+           wh.NotificationProvider.showCustomPopup({
+             body: bh => (0, Ih.jsx)(Jh, {
+               item: hh,
+               close: bh
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L785-L803` → after: `L437-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L437-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L437-L452) · [Before (L785-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L785-L803)

```diff
-           }), []),
-           [YZ, OZ] = (0, aZ.useState)(null),
-           FZ = null === cZ || null === HZ || cZ.day !== HZ && "dayChanged" !== cZ.refusal || "inGame" === cZ.refusal && null === VZ ? null : cZ.refusal,
-           TZ = (0, Af.t)(eZ),
-           {
-             weeks: RZ,
-             daysPlayed: mZ,
-             streak: lZ
-           } = (0, aZ.useMemo)((() => {
-             const {
-               first: ZZ,
-               last: fZ
-             } = (0, Af.i)(hZ, eZ);
-             let QZ = 0;
-             for (const aZ of SZ) aZ >= ZZ && aZ <= fZ && !dZ.has(aZ) && QZ++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(hh)
+       }, Sh = hh => {
+         ph(hh)
+       }, ah = null === Kh ? [] : (0, Nh.b)(Kh.items), gh = function() {
+         for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+         return ah.filter((hh => bh.includes(hh.items[0].kind)))
+       }, sh = null === Kh && (!mh || xh), ch = null !== Qh && void 0 !== Qh ? Qh : Fh;
+       return (0, Ih.jsxs)("div", {
+         className: Vh()("MetaInventoryPage", (0, kh.o)()),
+         children: [(0, Ih.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, Ih.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Zh})`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L805-L846` → after: `L454-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L454-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L454-L472) · [Before (L805-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L805-L846)

```diff
-           }), [SZ, eZ, hZ, dZ]),
-           xZ = (0, aZ.useMemo)((() => {
-             const ZZ = [{
-               value: "last12Months",
-               label: qZ("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let fZ = TZ; fZ >= Af.d; fZ--) ZZ.push({
-               value: String(fZ),
-               label: String(fZ)
-             });
-             return ZZ
-           }), [TZ, qZ]),
-           wZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(zZ.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [zZ.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, Ih.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, Ih.jsx)(Hh.b, {
+             onClick: ih,
+             children: hh("general:back")
+           })
+         }), (0, Ih.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, Ih.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, Ih.jsx)(Xh.e, {}), hh("metaInventory:title")]
+           }), sh && (0, Ih.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, Ih.jsx)(Wh.c, {})
+           }), null === Kh && !sh && (0, Ih.jsxs)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L848-L849` → after: `L474-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L474-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L474-L480) · [Before (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L848-L849)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: qZ("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: hh("metaInventory:loadFailed")
+             }), (0, Ih.jsx)(Hh.c, {
+               onClick: () => {
+                 (0, dh.o)(Bh)
+               },
+               children: hh("general:tryAgain")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L851-L903` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L482-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L482-L488) · [Before (L851-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L851-L903)

```diff
-           }), !yZ && (0, LZ.jsxs)(LZ.Fragment, {
-             children: [(0, LZ.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, LZ.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === mZ ? qZ("homePage:profileDaysPlayedCountOne") : qZ("homePage:profileDaysPlayedCount", {
-                   count: mZ.toLocaleString(zZ.code)
-                 })
-               }), lZ > 0 && (0, LZ.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: qZ("homePage:profileDaysPlayedStreak", {
-                   count: lZ.toLocaleString(zZ.code)
-                 })
-               }), (null !== EZ || null !== tZ) && (0, LZ.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== HZ && null !== EZ && (0, LZ.jsx)(ef.d, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== Kh && 0 === ah.length && (0, Ih.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, Ih.jsx)(Xh.e, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, Ih.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: hh("metaInventory:empty")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L905-L950` → after: `L490-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L490-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L490-L516) · [Before (L905-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L905-L950)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: Zf,
-               onPointerLeave: ff,
-               onClick: Qf,
-               children: RZ.map((ZZ => {
-                 let {
-                   start: fZ,
-                   days: QZ
-                 } = ZZ;
-                 const aZ = function(ZZ) {
-                   for (const fZ of ZZ)
-                     if (null !== fZ && 1 === new Date(fZ.day * pf.e).getUTCDate()) return fZ.day;
-                   return null
-                 }(QZ);
-                 return (0, LZ.jsxs)("div", {
-                   className: "PlayerProfilePlayGraphWeek",
- ... (30 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: hh("metaInventory:emptyDetail")
+             })]
+           }), null !== Kh && (0, Ih.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, Ih.jsx)(zh, {
+               title: hh("metaInventory:boosts"),
+               stacks: gh("xpBoost"),
+               busy: lh,
+               newIds: ch,
+               onAct: Sh,
+               note: null !== Kh.runningBoost && (0, Ih.jsx)(qh, {
+                 boost: Kh.runningBoost
+               })
+             }), (0, Ih.jsx)(zh, {
+               title: hh("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L952-L1012` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L518-L519) · [Before (L952-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L952-L1012)

```diff
-         })
-       })),
-       tf = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (45 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1014` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L521-L522) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L1014)

```diff
- 
+   },
+   10518: (hh, bh, Bh) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1016-L1043` → after: `L524-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L524-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L524-L530) · [Before (L1016-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L1016-L1043)

```diff
-       const [fZ, QZ] = ZZ.split("-").map(Number);
-       return Date.UTC(fZ, QZ - 1, 1)
-     }
-     var Df = QZ(1782),
-       Yf = QZ(5378),
-       Of = QZ(1599);
-     const Ff = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
- 
-     function Tf() {
-       const {
-         t: ZZ,
-         selectedLanguage: fZ
- ... (12 more removed lines; see GitHub link above)
+       switch (hh.kind) {
+         case "giftVoucher":
+           return `voucher:${hh.pack}`;
+         case "xpBoost":
+           return `boost:${hh.multiplier}:${hh.minutes}`;
+         case "gameGold":
+           return `gold:${hh.currency}:${hh.amount}`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1048-L1079` → after: `L535-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L535-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L535-L547) · [Before (L1048-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L1048-L1079)

```diff
-       var fZ;
-       let {
-         profileTags: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, AZ.J)(), sZ = Tf(), GZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.tags.filter(Uf)) && void 0 !== fZ ? fZ : [];
-       return QZ && 0 !== GZ.length ? (0, LZ.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, LZ.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: aZ("homePage:profileTagsTitle")
-         }), (0, LZ.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: GZ.map((ZZ => {
-             const fZ = sZ(ZZ);
- ... (16 more removed lines; see GitHub link above)
+       const bh = new Map;
+       for (const Vh of hh) {
+         var Bh;
+         const hh = xh(Vh);
+         bh.set(hh, [...null !== (Bh = bh.get(hh)) && void 0 !== Bh ? Bh : [], Vh])
+       }
+       return [...bh.entries()].map((hh => {
+         let [bh, Bh] = hh;
+         return {
+           key: bh,
+           items: [...Bh].sort(((hh, bh) => {
+             var Bh, xh;
+             return (null !== (Bh = hh.expiresAt) && void 0 !== Bh ? Bh : 1 / 0) - (null !== (xh = bh.expiresAt) && void 0 !== xh ? xh : 1 / 0) || hh.createdAt - bh.createdAt
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1081-L1082` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L549-L550) · [Before (L1081-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L1081-L1082)

```diff
-         })]
-       }) : null
+         }
+       }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L1995-L2540` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L554) · [Before (L1995-L2540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L1995-L2540)

```diff
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7544),
-       pZ = QZ(1509),
-       yZ = QZ(1829),
-       rZ = QZ(1909),
-       NZ = QZ(1957),
-       gZ = QZ(1782),
-       IZ = QZ(4748),
-       CZ = QZ(1581),
-       KZ = QZ(1395);
-     const vZ = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
- ... (530 more removed lines; see GitHub link above)
+     })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L2542` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/181.js#L556) · [Before (L2542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/181.js#L2542)

```diff
-   10455: () => {}
+   10514: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L239) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L4)

```diff
-   39588: (ZZ, fZ, QZ) => {
+   10516: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => vh,
+       h: () => Zh
+     });
+     var xh = Bh(5596),
+       Vh = Bh(4715),
+       kh = Bh(5781),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       let {
+         item: bh
+       } = hh;
+       if ("giftVoucher" === bh.kind) {
+         const hh = (0, xh.c)(bh.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/182.js#L241) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/182.js#L6)

```diff
-       MetaInventoryTutorial: () => EZ
+       default: () => mB
```
