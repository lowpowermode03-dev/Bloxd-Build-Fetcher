# Changed — Bundle Modifications Report (Part 022 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `22 / 97` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L283` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L172-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L172-L176) · [Before (L273-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L273-L283)

```diff
-     }
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
-           }
-         }))
+       wantsCause() {
+         return this.causeStep >= 0 || this.gpuBoundRung >= 0
+       }
+       gpuFrames(hh, bh) {
+         this.windowGpuTimed += hh, this.windowGpuUs += bh
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L285-L286` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L178-L180) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L285-L286)

```diff
-       get dev() {
-         return this.opened.dev
+       mainWork(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.wantsCause() && (bh ? this.ownMainMs += hh : this.pendingMainMs += hh)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L288` → after: `L182-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L182-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L182-L259) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L288)

```diff
-       isReady() {
+       frame(hh, bh, Bh) {
+         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(hh, Bh && !xh), !Bh) return void this.leave(hh);
+         const Vh = hh - this.lastFrameMs,
+           kh = this.resizeStall(hh);
+         if (Vh > 2e3 && !kh && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = hh, this.quietUntilMs = Math.max(this.quietUntilMs, hh + gh), this.graceUntilMs = hh + gh, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         Vh > 500 && (this.hitch(hh), kh && (this.slowStartMs = -1)), this.lastFrameMs = hh, hh >= this.quietUntilMs && this.countWindow(hh, bh, xh) || bh && hh >= this.graceUntilMs && this.countSlow(hh, xh)
+       }
+       countWindow(hh, bh, Bh) {
+         if (this.windowStartMs < 0) return !!bh && (this.windowStartMs = hh, this.lastDrawnMs = hh, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Bh, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
+         if (this.windowMasked ||= Bh, !bh) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, hh - this.lastDrawnMs), this.lastDrawnMs = hh;
+         const xh = hh - this.windowStartMs;
+         if (xh < ah) return !1;
+         const Vh = this.windowIntervals,
+           kh = 1e3 * Vh / xh,
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L290` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L261-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L261-L265) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L290)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
+         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
+         const xh = this.phase;
+         "watch" !== xh.kind && (this.phase = {
+           kind: "watch"
+         }, "recheck" === xh.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, hh + zh)), "down" !== xh.kind && "confirm" !== xh.kind || this.unjudgedDown(xh.from, hh), this.setStep(xh.from, 0, hh, "left"), "up" === xh.kind && (this.climbed = xh.fromClimbed)), null ===  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L292-L294` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L267-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L267-L271) · [Before (L292-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L292-L294)

```diff
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
+       unjudgedDown(hh, bh) {
+         this.downUntilMs[hh] = bh + zh, this.noGainFps[hh] = 0, 0 === hh && null !== this.noGain && (this.noGain = {
+           ...this.noGain,
+           untilMs: Math.min(this.noGain.untilMs, bh + zh)
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L296-L298` → after: `L273-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L273-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L273-L288) · [Before (L296-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L296-L298)

```diff
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
+       decide(hh, bh, Bh, xh) {
+         var Vh, kh, Oh, vh;
+         const {
+           dropping: Zh,
+           masked: Rh
+         } = Bh;
+         128 === this.windows.length && this.windows.shift();
+         const nh = {
+           atMs: xh,
+           step: this.step,
+           fps: Math.round(10 * hh) / 10,
+           windows: bh,
+           masked: Rh,
+           dropping: Zh
+         };
+         this.windows.push(nh), null === (Vh = (kh = this.hooks).window) || void 0 === Vh || Vh.call(kh, nh), this.decideFrom(hh, bh, Bh, xh), null === (Oh = (vh = this.hooks).decided) || void 0 === Oh || Oh.call(vh)
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L300-L302` → after: `L290-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L290-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L290-L354) · [Before (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L300-L302)

```diff
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
+       decideFrom(hh, bh, Bh, xh) {
+         const {
+           dropping: Vh,
+           masked: kh
+         } = Bh, Oh = this.phase;
+         switch (Oh.kind) {
+           case "watch": {
+             if (this.held) return;
+             kh || 1 !== bh || (this.baseFps[this.baseNext] = hh, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const Oh = !Vh && this.keptAfterDip(this.step) && hh >= this.keptFps[this.step] * lh.recoverGain;
+             return void this.watch(hh, bh, Sh(Bh, Oh, !1), Bh, xh)
+           }
+           case "down": {
+             const Vh = Oh.judged;
+             if (Vh.add(hh, bh, Bh), Vh.windows < wh.judgeWindows) return;
+             const kh = Vh.fps(),
+ ... (49 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L304-L306` → after: `L356-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L356-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L356-L393) · [Before (L304-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L304-L306)

```diff
-       setArmour(ZZ) {
-         var fZ;
-         this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
+       watch(hh, bh, Bh, xh, Vh) {
+         const {
+           dropping: kh,
+           masked: Oh
+         } = xh, vh = this.climbed;
+         if (null !== vh && !kh && !Oh && ++vh.heldWindows >= lh.heldWindows && (this.climbed = null, this.record(Vh, hh, "held"), this.hooks.held(this.step)), kh ? this.dropRun.add(hh, bh, xh) : this.dropRun.reset(), "hold" !== Bh && (this.cleanRun = "rise" === Bh ? this.cleanRun … [truncated]
+         const Zh = null !== this.climbed ? lh : wh,
+           Rh = this.dropRun;
+         if (Rh.windows >= (Rh.masked ? Zh.maskedWindows : Zh.dropWindows)) {
+           const bh = Rh.fps(),
+             Bh = Rh.clean >= wh.dropWindows && bh < this.noGainFps[this.step] * Ch.heavierShare,
+             xh = Rh.cause(bh);
+           this.dropRun.reset();
+           const kh = this.climbed;
+           if (this.step !== this.causeStep || null !== kh || this.slowReported || (this.slowReported = !0, this.hooks.slow(xh)), null !== kh) this.failUp(this.step, kh.from, hh, Vh), this.climbed = kh.below;
+           else if (this.step < this.lowest && (Bh || this.waitOver(Vh))) {
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L308-L310` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L395-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L395-L400) · [Before (L308-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L308-L310)

```diff
-       showScene(ZZ) {
-         var fZ;
-         this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
+       rungBlock(hh) {
+         let {
+           mainShare: bh,
+           gpuBusy: Bh
+         } = hh;
+         return null !== bh && bh >= Yh.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Bh ? "gpu_unread" : Bh < Yh.gpuBusyShare ? "gpu_light" : null : null
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L312-L314` → after: `L402-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L402-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L402-L416) · [Before (L312-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L312-L314)

```diff
-       setParked(ZZ) {
-         var fZ;
-         this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
+       tryUp(hh, bh, Bh) {
+         const xh = this.probeShare > 0 ? this.baseMedian() : 0;
+         this.phase = {
+           kind: "up",
+           from: this.step,
+           judged: 0,
+           fpsSum: 0,
+           holds: 0,
+           maskedHolds: 0,
+           fromClimbed: this.climbed,
+           baseFps: xh,
+           probe: "probe" === Bh,
+           cleanJudged: 0,
+           cleanFpsSum: 0
+         }, this.setStep(this.step - 1, hh, bh, Bh)
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L316-L318` → after: `L418-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L418-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L418-L439) · [Before (L316-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L316-L318)

```diff
-       setStill(ZZ) {
-         var fZ;
-         this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
+       judgeRung(hh, bh, Bh, xh) {
+         const Vh = {
+           gain: Dh(bh, hh.fromFps),
+           afterGain: null,
+           ...hh.cause
+         };
+         if (!this.gpuBoundBarMet(bh, hh.fromFps)) return void this.noGainFrom(hh, this.rungNoGainFps(bh, hh.fromFps), xh, Vh);
+         const {
+           from: kh,
+           fromFps: Oh,
+           early: vh
+         } = hh;
+         this.watchAt(this.step), this.phase = {
+           kind: "confirm",
+           from: kh,
+           fromFps: Oh,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L322` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L441-L442) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L320-L322)

```diff
-       setOrbit(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
+       rungNoGainFps(hh, bh) {
+         return Math.min(hh, bh * wh.keepGain)
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L324-L326` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L444-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L444-L445) · [Before (L324-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L324-L326)

```diff
-       resetCamera() {
-         var ZZ;
-         null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
+       judgingRungTrial(hh, bh, Bh, xh, Vh, kh) {
+         return Bh === qh ? (this.spoilRungTrial(hh, bh, kh), !1) : (hh.judged.add(bh, Bh, xh), !(hh.judged.windows < Vh) && (0 !== hh.judged.clean || (this.spoilRungTrial(hh, bh, kh), !1)))
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L328-L330` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L447-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L447-L448) · [Before (L328-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L328-L330)

```diff
-       setZoom(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
+       spoilRungTrial(hh, bh, Bh) {
+         "confirm" === hh.kind ? this.unjudgedDown(hh.from, Bh) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Bh + zh), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L332-L334` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L450-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L450-L456) · [Before (L332-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L332-L334)

```diff
-       async untilDrawn(ZZ) {
-         var fZ;
-         await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
+       gpuBoundBarMet(hh, bh) {
+         const {
+           keepGain: Bh,
+           cleanShare: xh,
+           cleanKeepGain: Vh
+         } = Yh;
+         return hh >= bh * Bh || hh >= this.lastTargetFps * xh && hh >= bh * Vh
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L336-L338` → after: `L458-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L458-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L458-L490) · [Before (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L336-L338)

```diff
-       async untilShown() {
-         var ZZ, fZ;
-         await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
+       recheckWhenSlow(hh, bh, Bh, xh) {
+         const Vh = this.rungSlow;
+         if (!Bh.dropping) return Vh.reset(), !1;
+         if (Vh.add(hh, bh, Bh), Vh.windows < Yh.releaseDropWindows || xh < this.recheckUntilMs) return !1;
+         const kh = Vh.fps(),
+           Oh = this.step;
+         return this.watchAt(Oh), this.phase = {
+           kind: "recheck",
+           from: Oh,
+           rungFps: kh,
+           cause: Vh.cause(kh),
+           judged: new Xh
+         }, this.setStep(Oh - 1, kh, xh, "recheck"), !0
+       }
+       probeBarMet(hh, bh) {
+         return 0 === this.probeShare || 0 === bh || hh >= Math.min(bh, this.lastTargetFps) * this.probeShare
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L340` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L492) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L340)

```diff
-       lastShown() {
+       noGainFrom(hh, bh, Bh, xh) {
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L342` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L494-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L494-L507) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L342)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         let {
+           from: Oh,
+           fromFps: vh,
+           early: Zh
+         } = hh, Rh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
+         const nh = 0 === Oh && this.storesNoGain,
+           oh = nh ? null !== (Vh = null === (kh = this.noGain) || void 0 === kh ? void 0 : kh.backoffMs) && void 0 !== Vh ? Vh : 0 : this.downBackoffMs[Oh],
+           Wh = 0 === oh ? zh : Zh ? oh : Math.min(2 * oh, ch),
+           Th = Math.max(vh, bh);
+         this.downBackoffMs[Oh] = Wh, this.downUntilMs[Oh] = Bh + Wh, this.noGainFps[Oh] = Th, nh && (this.noGain = {
+           untilMs: Bh + Wh,
+           backoffMs: Wh,
+           fps: Th
+         }, this.hooks.noGain(this.noGain)), this.watchAt(Oh), this.setStep(Oh, bh, Bh, Rh, xh)
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L344-L348` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L509-L510) · [Before (L344-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L344-L348)

```diff
-       drawWaitState() {
-         var ZZ, fZ, QZ;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+       spoilTrial(hh, bh, Bh) {
+         hh.probe && (this.probeUntilMs[this.step] = Bh + lh.failWaitsMs[0]), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L350-L352` → after: `L512-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L512-L515) · [Before (L350-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L350-L352)

```diff
-       cantDraw() {
-         var ZZ, fZ, QZ;
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
+       failTrialOf(hh, bh, Bh) {
+         if (!hh.probe) return void this.failUp(this.step, hh.from, bh, Bh);
+         const xh = lh.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Bh + xh[Math.min(++this.probeFailures[this.step], xh.length) - 1], this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "up_failed")
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L354-L356` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L517-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L517-L518) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L354-L356)

```diff
-       resize() {
-         for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
+       failUp(hh, bh, Bh, xh) {
+         this.failTrial(hh, xh), this.watchAt(bh), this.setStep(bh, Bh, xh, "up_failed")
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L358-L360` → after: `L520-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L520-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L520-L543) · [Before (L358-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L358-L360)

```diff
-       close() {
-         var ZZ;
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
+       failTrial(hh, bh) {
+         this.climbing = !1, this.lenientUpFps[hh] = 0;
+         const Bh = lh.failWaitsMs;
+         this.upUntilMs[hh] = bh + Bh[Math.min(++this.upFailures[hh], Bh.length) - 1], this.hooks.upFailed(hh)
+       }
+       watchAt(hh) {
+         this.phase = {
+           kind: "watch"
+         }, this.climbed = hh === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
+       }
+       setStep(hh, bh, Bh, xh, Vh) {
+         const kh = hh !== this.step;
+         kh && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = hh, this.record(Bh, bh, xh, Vh), kh ? (this.slowStartMs = -1, this.resized(Bh), this.hooks.changed(hh, this.log[this.log.length - 1])) : void 0 !== Vh && this.hooks.judg … [truncated]
+       }
+       record(hh, bh, Bh, xh) {
+         64 === this.log.length && this.log.shift();
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L365` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L589) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L365)

```diff
-         this.host = null, this.makeDefault = null
+         this.sent = new Set, this.governorSent = 0
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L367-L368` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L591-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L591-L593) · [Before (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L367-L368)

```diff
-       setHost(ZZ) {
-         this.host = ZZ
+       take(hh) {
+         const bh = !Ph.includes(hh) && !rh.includes(hh);
+         return !(this.sent.has(hh) || bh && this.governorSent >= 3) && (this.sent.add(hh), bh && this.governorSent++, !0)
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L370-L371` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L595-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L595-L601) · [Before (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L370-L371)

```diff
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
+     };
+     var bb = Bh(39660);
+     const Bb = 0,
+       xb = 1;
+     class Vb {
+       constructor(hh, bh, Bh, xh) {
+         this.ZW = hh, this.target = bh, this.now = Bh, this.hooks = xh, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L373-L374` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L603-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L603-L606) · [Before (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L373-L374)

```diff
-       hostNow() {
-         return this.current()
+       start(hh, bh) {
+         var Bh, xh;
+         const Vh = null !== (Bh = null === (xh = this.ZW) || void 0 === xh ? void 0 : xh.sharpness) && void 0 !== Bh ? Bh : "coarse_once";
+         !hh && bh && this.hooks.mark("coarse_once" === Vh ? "steady_open_unpicked" : "coarse" === Vh ? "steady_open_coarse" : "steady_open_sharp"), (hh || "coarse_once" !== Vh) && this.hold(!0)
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L376-L381` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L608-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L608-L615) · [Before (L376-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L376-L381)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       window(hh) {
+         let {
+           windows: bh,
+           masked: Bh,
+           dropping: xh
+         } = hh;
+         const Vh = Bh ? 0 : bh;
+         this.held ? this.watchPick(Vh, xh) : (this.all += bh, this.clean += Vh, null === this.trial ? (this.run = xh ? this.run + bh : 0, this.runClean = xh ? this.runClean + Vh : 0) : this.trial.clean += Vh)
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L383-L384` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L617-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L617-L618) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L383-L384)

```diff
-       openMob(ZZ) {
-         return new yZ(this.current().openMob(ZZ))
+       settle() {
+         this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L386-L387` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L620-L627) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L386-L387)

```diff
-       openPet(ZZ) {
-         return new yZ(this.current().openPet(ZZ))
+       changed(hh) {
+         if (this.held) return;
+         if ("down" === hh) return void(this.trial = {
+           clean: 0,
+           runRead: this.runClean >= 2
+         });
+         const bh = this.trialRead();
+         this.trial = null, "no_gain" === hh && bh ? this.pickSharp(!0) : this.unread()
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L389-L390` → after: `L629-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L629-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L629-L635) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L389-L390)

```diff
-       openMobLineup(ZZ) {
-         return new yZ(this.current().openMobLineup(ZZ))
+       keptCoarse() {
+         var hh;
+         if (this.held) return;
+         const bh = this.trialRead();
+         if (this.trial = null, !bh) return void this.unread();
+         const Bh = "coarse_once" === (null === (hh = this.ZW) || void 0 === hh ? void 0 : hh.sharpness);
+         this.store(Bh ? "coarse" : "coarse_once"), this.hooks.mark(Bh ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Bh)
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L392-L393` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L637-L638) · [Before (L392-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L392-L393)

```diff
-       client() {
-         return this.current().client
+       stopped() {
+         this.run = 0, this.runClean = 0
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L395-L396` → after: `L640-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L640-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L640-L671) · [Before (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L395-L396)

```diff
-       openCharacter(ZZ, fZ) {
-         return new rZ(this.current().openCharacter(ZZ, fZ))
+       disturbed() {
+         this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
+       }
+       reopens() {
+         return !this.settled
+       }
+       trialRead() {
+         return null !== this.trial && this.trial.runRead && this.trial.clean >= 2
+       }
+       pickSharp(hh) {
+         this.store(hh ? "sharp_no_gain" : "sharp"), this.hooks.mark(hh ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
+       }
+       unread() {
+         this.hooks.mark("steady_unread"), this.hold(!1)
+       }
+       hold(hh) {
+ ... (16 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L399-L406` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L674-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L674-L680) · [Before (L399-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L399-L406)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
+     var kb = Bh(6785),
+       Ob = Bh(3166),
+       vb = Bh(6600),
+       Zb = Bh(7420),
+       Rb = Bh(7427);
+     const nb = Rh.c.windows.windowMs,
+       ob = Rh.c.target.maxFps * Rh.c.target.dropShare;
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L409-L416` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L683) · [Before (L409-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L409-L416)

```diff
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
-           return ZZ(fZ)
-         }))
+         this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L418-L419` → after: `L685-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L685-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L685-L691) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L418-L419)

```diff
-       openMob(ZZ) {
-         return this.open((fZ => fZ.openMob(ZZ)))
+       frame(hh, bh, Bh) {
+         const xh = hh - this.lastMs;
+         if (this.lastMs = hh, this.startMs < 0 || xh > 15e3) return this.startMs = bh ? hh : -1, this.drawn = 0, void(this.lowMs = 0);
+         if (Bh && (this.lowMs += xh), !bh) return;
+         this.drawn++;
+         const Vh = hh - this.startMs;
+         Vh < nb || ((0, Rb.e)(Vh, 1e3 * this.drawn / Vh < ob, this.lowMs), this.startMs = hh, this.drawn = 0, this.lowMs = 0)
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L421-L422` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L693-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L693-L694) · [Before (L421-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L421-L422)

```diff
-       openPet(ZZ) {
-         return this.open((fZ => fZ.openPet(ZZ)))
+       stop() {
+         this.startMs = -1
```

#### 51. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L424-L428` → after: `L696-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L696-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L696-L725) · [Before (L424-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L424-L428)

```diff
-       openMobLineup(ZZ) {
-         return this.open((fZ => fZ.openMobLineup(ZZ)))
-       }
-       openCharacter(ZZ, fZ) {
-         return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
+     }
+     var Tb = Bh(1594),
+       Hb = Bh(886);
+     const tb = "autoGraphics",
+       fb = "autoGraphicsProbe",
+       Xb = 6048e5,
+       Kb = "startScale";
+ 
+     function mb() {
+       return (0, Zh.H)(Vh.d.get("clientEscMenuOptions").pixelScale) * (0, Zh.D)()
+     }
+ 
+     function wb() {
+       return (0, nh.d)() || (0, th.j)()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L433` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L739) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L433)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return null === (0, oh.g)() || ib() ? null : (0, oh.e)((0, Zh.u)(hh), hh)
```

#### 53. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L435-L467` → after: `L741-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L741-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L741-L748) · [Before (L435-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L435-L467)

```diff
-     aZ.h.setDefaultHost((() => new sZ))
-   },
-   42087: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => LZ,
-       B: () => cZ,
-       F: () => AZ,
-       d: () => dZ,
-       h: () => oZ,
-       i: () => XZ,
-       j: () => WZ,
-       m: () => JZ,
-       q: () => bZ,
-       r: () => nZ,
-       u: () => EZ,
-       y: () => SZ
- ... (17 more removed lines; see GitHub link above)
+     let Lb = null,
+       pb = -1;
+     const db = new Set;
+ 
+     function Ib(hh, bh) {
+       db.has(hh) || (db.add(hh), (0, Tb.t)(bh))
+     }
+     let Jb = null;
```

#### 54. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L470-L473` → after: `L751-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L751-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L751-L762) · [Before (L470-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L470-L473)

```diff
-       0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
-       let ZZ = !1;
-       return () => {
-         ZZ || (ZZ = !0, NZ--)
+       if (null === Jb) {
+         const hh = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: bh,
+             weakKeepShare: Bh
+           } = Rh.c.probe;
+         if (null === hh) Jb = 0;
+         else {
+           const xh = Number(hh),
+             Vh = 1 === xh ? (0, Ob.d)() ? Bh : bh : xh > .5 && xh < 1 ? xh : 0;
+           0 !== xh && 0 === Vh && console.warn(`?stepProbe=${hh} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Jb = Vh
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L478-L488` → after: `L768-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L768-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L768-L780) · [Before (L478-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L478-L488)

```diff
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
-         QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       NZ + gZ.length === 0 && (IZ = !1);
-       const aZ = {
-         fps: fZ,
-         costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
-       };
-       return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
-         const ZZ = gZ.indexOf(aZ);
-         ZZ >= 0 && gZ.splice(ZZ, 1)
+       return Sb() > 0 ? fb : tb
+     }
+ 
+     function Nb() {
+       const hh = fh.e.getItem(ab());
+       return "object" !== typeof hh || null === hh || "string" !== typeof hh.gpu ? null : hh
+     }
+ 
+     function gb(hh) {
+       return {
+         untilEpochMs: Date.now() + (hh.untilMs - performance.now()),
+         backoffMs: hh.backoffMs,
+         fps: hh.fps
```

#### 56. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L493` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L785-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L785-L789) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L493)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
+       return void 0 === hh || "number" !== typeof hh.fps ? null : {
+         untilMs: performance.now() + (hh.untilEpochMs - Date.now()),
+         backoffMs: hh.backoffMs,
+         fps: hh.fps
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L501` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L806-L807) · [Before (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L501)

```diff
-       vZ = ZZ
+       const bh = "number" === typeof hh ? Date.now() - hh : -1;
+       return bh >= 0 && bh < Xb
```

#### 58. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L505` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L812) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L505)

```diff
-       return vZ
+       return Db ??= (0, kh.getDeviceDefaultPixelScale)(), eb(Db)
```

#### 59. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L509` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L816-L817) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L509)

```diff
-       IZ = ZZ
+       const bh = Vh.d.get("clientEscMenuOptions");
+       return bh.pixelSmoothing && !(0, vh.d)("pixelScale") && bh.pixelScale === hh
```

#### 60. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L513` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L821-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L821-L823) · [Before (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L513)

```diff
-       return NZ > 0
+       var hh;
+       const bh = null === (hh = Nb()) || void 0 === hh ? void 0 : hh.steady;
+       return (null === bh || void 0 === bh ? void 0 : bh.target) === mb() && cb(bh.at) ? bh : null
```

#### 61. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L516-L521` → after: `L826-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L826-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L826-L845) · [Before (L516-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L516-L521)

```diff
-     function LZ(ZZ) {
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+     function yb() {
+       return Zb.d.isHeld() || vb.c.isHeld()
+     }
+     let Pb = null,
+       rb = 0;
+ 
+     function Ub() {
+       if (null === Pb || rb !== mb()) {
+         var hh;
+         rb = mb();
+         const Bh = Number(null !== (hh = new URLSearchParams(window.location.search).get(Kb)) && void 0 !== hh ? hh : ""),
+           xh = Cb();
+         if (Bh > 0 && Bh <= 1) Pb = (0, Zh.B)(xh, xh[0] / Bh);
+         else if (lb()) Pb = Math.min("coarse" === (null === (bh = Gb()) || void 0 === bh ? void 0 : bh.sharpness) ? xb : Bb, xh.length - 1);
+         else {
+           const hh = Nb(),
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L523` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L847-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L847-L848) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L523)

```diff
-       return uZ = ZZ, !0
+       var bh;
+       return Pb
```

#### 63. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L527` → after: `L851-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L851-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L851-L861) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L526-L527)

```diff
-     function eZ(ZZ) {
-       return ZZ.costAware
+     function Ab(hh, bh) {
+       return (0, Zh.B)(hh, (0, Zh.C)(bh))
+     }
+ 
+     function Mb(hh, bh) {
+       var Bh;
+       const xh = bh.indexOf(null !== (Bh = hh.failedUpN) && void 0 !== Bh ? Bh : -1);
+       return xh >= 0 && cb(hh.failedUpAt) ? {
+         step: xh,
+         untilMs: performance.now() + Rh.c.stepUp.failWaitsMs[0]
+       } : null
```

#### 64. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L531` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L870) · [Before (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L531)

```diff
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       for (const hh of BB) hh()
```

#### 65. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L540` → after: `L874-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L874-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L874-L911) · [Before (L535-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L535-L540)

```diff
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
+       return hB ? null : (CB(), null === Eb ? (null !== Db || null !== (0, kh.peekGpuVendor)() ? jb() : eb(1)) ? Ub() : null : jb() ? Eb.currentStep() : null)
+     }
+ 
+     function kB() {
+       const hh = function(hh) {
+         return Th() ? Wh ? (0, oh.n)(hh) : (0, Zh.C)(hh) : null
+       }(mb());
+       if (null !== hh) return hh === OB() ? null : hh;
+       const bh = VB();
+       if (null === bh) return null;
+       const Bh = Cb(),
+         xh = Bh[Math.min(bh, Bh.length - 1)];
+       return xh === OB() ? null : xh
+     }
+ 
+     function OB() {
+ ... (22 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L544-L545` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L915-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L915-L916) · [Before (L544-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L544-L545)

```diff
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+       return BB.add(hh), () => {
+         BB.delete(hh)
```

#### 67. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L550-L558` → after: `L953-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L953-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L953-L1132) · [Before (L550-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L550-L558)

```diff
-       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
-       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
-       if (0 === qZ.length) return;
-       const fZ = qZ;
-       qZ = [];
-       for (const aZ of fZ) try {
-         aZ()
-       } catch (QZ) {
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+       tB && pB(hh)
+     }
+ 
+     function lB(hh) {
+       var bh;
+       const Bh = null !== (bh = Nb()) && void 0 !== bh ? bh : {
+           gpu: bB
+         },
+         xh = Cb();
+       TB = mb();
+       const Vh = Ub(),
+         Oh = lb();
+       HB = !Oh && xh[0] === (0, Zh.u)(TB)[0] && null === (0, nh.l)(), tB = !Oh && !(0, th.j)();
+       const vh = function(hh, bh, Bh) {
+           const xh = hh.length - 1;
+           if (!(0, kh.isMobile)()) return (0, Hh.j)() ? xh : Math.max(Bh, (0, Zh.m)(hh, bh));
+ ... (164 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L561-L585` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1135-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1135-L1137) · [Before (L561-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L561-L585)

```diff
-   },
-   42108: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ
-     });
-     const aZ = {
-       wait: function(ZZ) {
-         return new Promise((fZ => {
-           setTimeout(fZ, ZZ)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class sZ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (9 more removed lines; see GitHub link above)
+     const iB = new class {
+       constructor(hh, bh) {
+         this.send = hh, this.read = bh, this.last = null
```

#### 69. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L587-L588` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1139-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1139-L1142) · [Before (L587-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L587-L588)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 70. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L590-L591` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1144-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1144-L1145) · [Before (L590-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L590-L591)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 71. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L593-L594` → after: `L1147-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1147-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1147-L1165) · [Before (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L593-L594)

```diff
-       get href() {
-         return this.url.href
+       note(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const xh = this.last;
+         null !== xh && this.guarded((() => {
+           const Vh = this.read();
+           if (Bh || Vh.n !== xh.n || Vh.target !== xh.target) {
+             const Bh = "target" === hh && Vh.pixelScale !== xh.pixelScale ? "chosen" : hh;
+             this.send({
+               fromN: xh.n,
+               toN: Vh.n,
+               fromTarget: xh.target,
+               toTarget: Vh.target,
+               pixelScale: Vh.pixelScale,
+               why: Bh,
+               ...bh
+             })
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L596-L604` → after: `L1167-L1171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1167-L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1167-L1171) · [Before (L596-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L596-L604)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(ZZ) {
-         for (let fZ = 0;; fZ++) {
-           const QZ = new URL(this.url);
-           if (fZ > 0 && QZ.searchParams.set("cache-bust", `${Date.now()}-${fZ}`), await this.fetchWhole(QZ, ZZ)) return this.scriptUrl = QZ, !0;
-           if (fZ >= 3 || ZZ.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** fZ), ZZ.aborted) return !1
+       guarded(hh) {
+         try {
+           hh()
+         } catch (bh) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", bh)
```

#### 73. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L629` → after: `L1174-L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1174-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1174-L1188) · [Before (L607-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L607-L629)

```diff
-       async fetchWhole(ZZ, fZ) {
-         const QZ = new AbortController;
-         let aZ;
-         const sZ = () => {
-             clearTimeout(aZ), aZ = setTimeout((() => {
-               QZ.abort()
-             }), this.timing.stallMs)
-           },
-           GZ = () => {
-             QZ.abort()
-           };
-         fZ.addEventListener("abort", GZ, {
-           once: !0
-         }), sZ();
-         try {
-           var pZ;
- ... (7 more removed lines; see GitHub link above)
+     }((function(hh) {
+       try {
+         if (!hb.take(hh.why)) return;
+         const bh = function(hh) {
+             var bh;
+             return {
+               ...hh,
+               dpr: (0, Zh.j)(),
+               displayScale: null !== (bh = (0, Gh.d)()) && void 0 !== bh ? bh : null,
+               fullscreen: uh(),
+               iframe: (0, yh.c)(),
+               pageMs: performance.now()
+             }
+           }(hh),
+           xh = function(hh) {
```

#### 74. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L631-L640` → after: `L1190-L1230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1190-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1190-L1230) · [Before (L631-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/290.js#L631-L640)

```diff
-               done: ZZ
-             } = await aZ.read();
-             if (ZZ) return !0;
-             sZ()
-           }
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(aZ), fZ.removeEventListener("abort", GZ)
-         }
+               fromN: bh,
+               toN: Bh,
+               why: xh,
+               fullscreen: Vh,
+               iframe: kh
+             } = hh;
+             return [`pixel n ${Ah(bh)} to ${Ah(Bh)}`, xh, Mh(hh), Eh(hh), "fullscreen " + (Vh ? "yes" : "no"), "iframe " + (kh ? "yes" : "no")].join(", ")
+           }(bh),
+           Vh = function(hh) {
+             return {
+               why: hh.why,
+               fps: null === hh.fps ? "unread" : "read",
+               displayScale: null === hh.displayScale ? "none" : "measured",
+               fullscreen: String(hh.fullscreen),
+               iframe: String(hh.iframe)
+             }
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L4-L31) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L4-L6)

```diff
-   42698: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
+   39790: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       MAX_BLOCK_ID: () => xh,
+       armourReductionOf: () => eh,
+       clipSizeOf: () => jh,
+       creativeAltNames: () => ob,
+       creativeCategoryOf: () => xb,
+       creativeItemCategories: () => Zh,
+       creativeItemCategoryIcons: () => Rh,
+       creativeItemIds: () => hb,
+       dashImpulseOf: () => Gh,
+       descriptionOf: () => zh,
+       displayNameOf: () => qh,
+       dropsNothing: () => rh,
+       enchantmentPerksOf: () => Eh,
+       gunTypeOf: () => Ph,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L33-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L33-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L33-L62) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
+     const xh = 13186,
+       Vh = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       kh = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       Oh = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       vh = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Zh = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Rh = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L12-L26` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L65-L71) · [Before (L12-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L12-L26)

```diff
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
-       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
-         GZ.current.show(QZ)
-       }), [QZ])
+       const xh = Th(hh);
+       let Vh = null,
+         kh = [];
+       return hh => {
+         const Oh = xh(hh);
+         if (0 !== Oh) return null === Vh && (Vh = bh.split(oh.t), kh = new Array(Vh.length)), kh[Oh - 1] ??= Bh(Vh[Oh - 1])
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L38-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L74-L79) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L38-L46)

```diff
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
+     function th(hh) {
+       return hh
+     }
+ 
+     function fh(hh) {
+       return hh === oh.d ? null : (0, oh.C)(hh)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L50-L79` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L88-L90) · [Before (L50-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L50-L79)

```diff
-       return {
-         KG: 3200,
-         loop: !0,
-         uG: {
-           Root: {
-             timeline: [0, .5, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               position: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .5 === ZZ ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ZZ => ({
-               timeFraction: ZZ,
- ... (14 more removed lines; see GitHub link above)
+       lh !== (0, nh.e)() && (lh = (0, nh.e)(), mh.clear(), wh.clear());
+       let xh = hh.get(bh);
+       return void 0 === xh && (xh = Bh(), void 0 !== xh && hh.set(bh, xh)), xh
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L81-L94` → after: `L92-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L92-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L92-L105) · [Before (L81-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L81-L94)

```diff
-     const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
-       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
-       NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
-       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
-   },
-   39902: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       h: () => NZ
-     });
-     var aZ = QZ(2017),
-       sZ = QZ(4822);
+     const ih = Hh("_$E`/###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Yh = Hh("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Qh = Hh(".KM0#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Lh = Hh("&Da/#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       ph = Hh("$Vb0#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       dh = Hh(">KM0#%#)$)%9$", "none|sniper", th),
+       Ih = Hh("*KM0#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", th),
+       Jh = Th("]%aF0#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       Sh = Th("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       ah = Hh("$X`/#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (hh => "" === hh ? null : Number(hh))),
+       Nh = Hh("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       gh = Hh(",E`/####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       Fh = Hh(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+       sh = Hh("$b&#$R)#$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$_7%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$a$#$T%%$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$>#B#'$V$&4%'$%'6%'$)#$b%#$%)$G$%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$' … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L97-L101` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L108-L112) · [Before (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L97-L101)

```diff
-       var fZ;
-       return {
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
-       }
+       const bh = Xh(hh);
+       return null !== bh ? bh : Ch(mh, hh, (() => {
+         const bh = (0, nh.d)(hh);
+         return void 0 === bh ? void 0 : (0, oh.F)(bh)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L104-L126` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L115-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L115-L117) · [Before (L104-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L104-L126)

```diff
-     function pZ(ZZ, fZ) {
-       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
-         console.error("Couldn't open the preview", ZZ)
-       })) : fZ(ZZ)
-     }
-     class yZ {
-       constructor(ZZ) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
-           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
-         }))
-       }
-       show(ZZ) {
-         var fZ;
-         this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
-       }
-       resize(ZZ, fZ) {
- ... (7 more removed lines; see GitHub link above)
+     function zh(hh) {
+       const bh = Kh(hh);
+       return null !== bh ? bh : Ch(wh, hh, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L128-L129` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L119-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L119-L136) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L128-L129)

```diff
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
-       }
+         return null !== (bh = (0, oh.D)(qh(hh))) && void 0 !== bh ? bh : void 0
+       }))
+     }
+ 
+     function ch(hh) {
+       return ih(hh)
+     }
+ 
+     function Dh(hh) {
+       return Yh(hh)
+     }
+ 
+     function jh(hh) {
+       return Qh(hh)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L131-L138` → after: `L138-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L138-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L138-L196) · [Before (L131-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L131-L138)

```diff
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
+ 
+     function Gh(hh) {
+       return ph(hh)
+     }
+ 
+     function yh(hh) {
+       return dh(hh)
+     }
+ 
+     function Ph(hh) {
+       return Ih(hh)
+     }
+ 
+     function rh(hh) {
+       return 0 !== Sh(hh)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L140-L145` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L198-L200) · [Before (L140-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L140-L145)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
+           return bb
+         }();
+       return hh.some((hh => Bh.has(bh[hh]))) ? hh.sort(((hh, xh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L147-L218` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L202-L203) · [Before (L147-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L147-L218)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
-       }
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
-       }
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
-       }
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
-       }
-       setArmour(ZZ) {
-         var fZ;
- ... (56 more removed lines; see GitHub link above)
+         return (null !== (Vh = Bh.get(bh[hh])) && void 0 !== Vh ? Vh : 0) - (null !== (kh = Bh.get(bh[xh])) && void 0 !== kh ? kh : 0)
+       })) : hh
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L220-L254` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L205-L207) · [Before (L220-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L220-L254)

```diff
-     const NZ = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ZZ) {
-         this.host = ZZ
-       }
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function xb(hh) {
+       return Fh(hh)
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L256-L286` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L209-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L209-L212) · [Before (L256-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L256-L286)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
-     class sZ {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function Vb(hh, bh) {
+       var Bh;
+       return 0 !== ((null !== (Bh = sh(hh)) && void 0 !== Bh ? Bh : 0) & bh)
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L290` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L216-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L216-L252) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/291.js#L290)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return Vb(hh, oh.c.OnlyInSearch)
+     }
+ 
+     function Ob(hh) {
+       return Vb(hh, oh.c.OnlyInCategory)
+     }
+ 
+     function vb(hh) {
+       return Vb(hh, oh.c.DevOnly)
+     }
+ 
+     function Zb(hh) {
+       return !Vb(hh, oh.c.HiddenByDefault) && void 0
+     }
+ 
+     function Rb(hh, bh, Bh, xh) {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L4-L38)

```diff
-   68814: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       MobPreview: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42698),
-       yZ = QZ(39895),
-       rZ = QZ(42682),
-       NZ = QZ(1395);
- 
-     function gZ(ZZ) {
-       return yZ.j.openMob(ZZ)
-     }
-     const IZ = (0, aZ.memo)((function(ZZ) {
- ... (19 more removed lines; see GitHub link above)
+   42041: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L40-L65` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L6) · [Before (L40-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L40-L65)

```diff
-       e: () => GZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
- ... (10 more removed lines; see GitHub link above)
+       b: () => ih,
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L69-L70` → after: `L10-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L10-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L10-L69) · [Before (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L69-L70)

```diff
-     var aZ = QZ(42695),
-       sZ = QZ(42688);
+     var xh = Bh(42027),
+       Vh = Bh(6950),
+       kh = Bh(42048),
+       Oh = Bh(6954);
+     const vh = new(Bh(42054).b)(new URL(Bh.p + Bh.u(43), Bh.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Zh = Bh(1093),
+       Rh = Bh(87);
+     const nh = 3e4,
+       oh = 1e4;
+     let Wh = null,
+       Th = !1,
+       Hh = 0;
+     const th = new Map;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L73-L83` → after: `L72-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L72-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L72-L81) · [Before (L73-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L73-L83)

```diff
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
-     }
- 
-     function pZ(ZZ, fZ, QZ) {
+       try {
+         performance.measure(hh, {
+           start: bh,
+           end: performance.now()
+         })
+       } catch {}
+     }
+ 
+     function ih(hh) {
+       const bh = Math.min(hh.width, Math.round(hh.height * Vh.e));
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L85-L93` → after: `L83-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L83-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L83-L153) · [Before (L85-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L85-L93)

```diff
-         KG: 3200,
-         loop: !0,
-         uG: {
-           Root: {
-             timeline: [0, .5, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               position: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .5 === ZZ ? .18 : 0, 0]
+         canvas: hh,
+         x: Math.round((hh.width - bh) / 2),
+         width: bh,
+         y: 0,
+         height: hh.height
+       }
+     }
+ 
+     function Yh(hh, bh, Bh, Vh) {
+       let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh.c;
+       return new Promise((xh => {
+         let vh = !1;
+         const nh = Vh => {
+           kh((() => {
+             if (!bh() || !hh.isConnected) return void xh();
+             const kh = ih(hh),
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L95-L120` → after: `L155-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L155-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L155-L219) · [Before (L95-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L95-L120)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               rotation: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .25 === ZZ ? .12 : .75 === ZZ ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: GZ(ZZ, QZ)
-           },
-           ArmRightMesh: {
-             timeline: GZ(fZ, -QZ)
- ... (10 more removed lines; see GitHub link above)
+               const bh = await async function(hh, bh, Bh, xh) {
+                 let Vh = null;
+                 if (!Th) try {
+                   Vh = await mh()
+                 } catch (nh) {
+                   Kh(`did not start (${String(nh)})`)
+                 }
+                 if (null === Vh || Th) return hh.close(), "failed";
+                 const kh = ++Hh,
+                   Oh = new Promise((hh => {
+                     th.set(kh, hh)
+                   })),
+                   vh = {
+                     type: "picture",
+                     id: kh,
+                     bitmap: hh,
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L122` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L221-L226) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L122)

```diff
-   39902: (ZZ, fZ, QZ) => {
+   42048: (hh, bh, Bh) => {
+     function xh(hh) {
+       for (let bh = 3; bh < hh.length; bh += 4)
+         if (0 !== hh[bh]) return !0;
+       return !1
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L124-L125` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L228-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L228-L234) · [Before (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L124-L125)

```diff
-       d: () => GZ,
-       h: () => NZ
+       e: () => xh
+     })
+   },
+   39872: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => kh,
+       g: () => Rh
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L127-L128` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L236-L237) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L127-L128)

```diff
-     var aZ = QZ(2017),
-       sZ = QZ(4822);
+     var xh = Bh(2022),
+       Vh = Bh(3675);
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L133-L134` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L242-L243) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L133-L134)

```diff
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
+         ...Vh.e.store,
+         yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L233` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L342) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L233)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L239` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L348) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L239)

```diff
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+         } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L291` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L400) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L291)

```diff
-   39895: (ZZ, fZ, QZ) => {
+   39863: (hh, bh, Bh) => {
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L293-L295` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L402-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L402-L404) · [Before (L293-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L293-L295)

```diff
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
+       c: () => xh.c,
+       f: () => kh,
+       i: () => xh.g
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L297` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L406) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L297)

```diff
-     var aZ = QZ(39902);
+     var xh = Bh(39872);
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L303-L304` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L412-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L412-L413) · [Before (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L303-L304)

```diff
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
+         return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
+           const bh = xh.g.hostNow();
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L324-L326` → after: `L433-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L433-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L433-L642) · [Before (L324-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/292.js#L324-L326)

```diff
-       return aZ.h.openMobLineup(ZZ)
-     }
-     aZ.h.setDefaultHost((() => new sZ))
+       return xh.g.openMobLineup(hh)
+     }
+     xh.g.setDefaultHost((() => new Vh))
+   },
+   42027: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => ph,
+       B: () => Ch,
+       F: () => Yh,
+       c: () => Sh,
+       g: () => mh,
+       j: () => Jh,
+       l: () => Qh,
+       n: () => lh,
+       q: () => ih,
+       s: () => wh,
+ ... (194 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L17` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L4-L9) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L4-L17)

```diff
-   42644: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => pf
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1979);
-     const GZ = "newPlayerDeal",
-       pZ = 36e5,
-       yZ = [4, 12, 20, 20, 30];
-     const rZ = 12 * pZ;
- 
-     function NZ(ZZ) {
-       return ZZ - rZ
-     }
+   42665: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => kh
+     });
+     var xh = Bh(52),
+       Vh = Bh(6195);
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L20-L80` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L12-L16) · [Before (L20-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L20-L80)

```diff
-       const aZ = NZ(QZ);
-       return fZ >= aZ && fZ < QZ && (null === ZZ.lastShownAt || ZZ.lastShownAt < aZ)
-     }
- 
-     function IZ(ZZ, fZ) {
-       const {
-         arrival: QZ,
-         now: aZ,
-         endsAt: sZ,
-         playedOnDevice: GZ
-       } = fZ;
-       return !(aZ >= sZ || !GZ) && (!(!gZ(ZZ, aZ, sZ) && 0 !== ZZ.shownCount && null !== ZZ.lastShownAt) || "open" === QZ && aZ - ZZ.lastShownAt >= (rZ = ZZ.shownCount, yZ[Math.min(Math.max(rZ, 1), yZ.length) - 1] * pZ));
-       var rZ
-     }
-     var CZ = QZ(481),
-       KZ = QZ(1937),
- ... (45 more removed lines; see GitHub link above)
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L82-L259` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L18-L20) · [Before (L82-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L82-L259)

```diff
-         IZ && QZ(!1)
-       }), [IZ, QZ]);
-       const CZ = null !== pZ && void 0 !== pZ ? pZ : fZ;
-       (0, DZ.f)(CZ, NZ), (0, aZ.useLayoutEffect)((() => {
-         sZ.current = performance.now()
-       }), [sZ]);
-       const KZ = ZZ => {
-         (0, VZ.i)(sZ.current, performance.now()) || ZZ()
-       };
-       return (0, YZ.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, YZ.jsx)(PZ.d, {
-           children: GZ("newPlayerDeal:title")
-         }), (0, YZ.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: GZ("newPlayerDeal:samePrice")
- ... (162 more removed lines; see GitHub link above)
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L261-L396` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L22-L26) · [Before (L261-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L261-L396)

```diff
-       }), [KZ, XZ]);
-       const dZ = null !== (yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.endsAt) && void 0 !== yZ ? yZ : null;
-       (0, aZ.useEffect)((() => {
-         if (!KZ || null === dZ) return;
-         const ZZ = NZ(dZ) - Date.now();
-         if (ZZ <= 0 || ZZ > oZ.c) return;
-         const fZ = setTimeout((() => {
-           XZ(!1)
-         }), ZZ);
-         return () => {
-           clearTimeout(fZ)
-         }
-       }), [KZ, dZ, XZ]);
-       const EZ = null !== ZZ && null !== GZ && null === pZ;
-       (0, aZ.useEffect)((() => {
-         if (null === JZ || !EZ || eZ.current >= JZ.seq) return;
- ... (120 more removed lines; see GitHub link above)
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+       }), [Oh, vh]), (0, xh.useEffect)((() => {
+         kh.current.show(Bh)
+       }), [Bh])
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L399` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L29) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L399)

```diff
-   39954: (ZZ, fZ, QZ) => {
+   42646: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L402-L406` → after: `L32-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L32-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L32-L299) · [Before (L402-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L402-L406)

```diff
-       f: () => zZ
-     });
-     QZ(39957);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+       f: () => oh,
+       g: () => Zh
+     });
+     var xh = Bh(42657),
+       Vh = Bh(42648);
+ 
+     function kh(hh, bh) {
+       let [Bh, xh, Vh] = hh;
+       return [0, .5, 1].map((hh => ({
+         timeFraction: hh,
+         rotation: {
+           yx: "catmull-rom-spline",
+           point: [Bh, xh, Vh + (.5 === hh ? bh : 0)]
+         }
+       })))
+     }
+ ... (252 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L408-L418` → after: `L301-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L301-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L301-L305) · [Before (L408-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L408-L418)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(1909),
-       NZ = QZ(4977),
-       gZ = QZ(1829),
-       IZ = QZ(4513),
-       CZ = QZ(5414),
-       KZ = QZ(3289),
-       vZ = QZ(1395);
- 
-     function uZ(ZZ) {
+       Oh = Bh(39863),
+       vh = Bh(42646),
+       Zh = Bh(42665),
+       Rh = Bh(1364);
+     const nh = (0, xh.memo)((function(hh) {
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L420-L422` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L307-L308) · [Before (L420-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L420-L422)

```diff
-         endsAt: fZ,
-         className: QZ,
-         children: aZ
+         players: bh,
+         className: Bh
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L424-L432` → after: `L310-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L310-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L310-L347) · [Before (L424-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L424-L432)

```diff
-       return (0, vZ.jsxs)(yZ.d, {
-         level: 2,
-         as: "span",
-         className: GZ()("NewPlayerDealClock", QZ),
-         children: [(0, vZ.jsx)(gZ.d, {
-           name: "hourglass"
-         }), (0, vZ.jsx)(NZ.e, {
-           toTime: fZ
-         }), aZ]
+       const Vh = (0, xh.useRef)(null),
+         nh = (0, xh.useMemo)((() => bh.map((hh => {
+           let {
+             cosmetics: bh,
+             size: Bh,
+             heldGun: xh
+           } = hh;
+           return {
+             cosmetics: bh,
+             size: Bh,
+             QJ: xh.name,
+             animation: xh.aimed ? vh.c : vh.f
+           }
+         }))), [bh]),
+         oh = function(hh) {
+           const [bh, Bh] = (0, xh.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L434-L700` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L349-L350) · [Before (L434-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/293.js#L434-L700)

```diff
-     }
- 
-     function qZ(ZZ) {
-       let {
-         offered: fZ,
-         needsLogin: QZ,
-         busy: aZ,
-         highlight: sZ,
-         lit: NZ,
-         onBuy: gZ
-       } = ZZ;
-       const {
-         t: uZ
-       } = (0, pZ.J)(), {
-         pack: qZ
-       } = fZ, zZ = (0, CZ.e)(fZ.package), hZ = uZ("newPlayerDeal:split", {
- ... (251 more removed lines; see GitHub link above)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/294.js#L4-L38) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   68770: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       MobPreview: () => oh
+     });
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(42665),
+       vh = Bh(39863),
+       Zh = Bh(42646),
+       Rh = Bh(1364);
+ 
+     function nh(hh) {
+       return vh.i.openMob(hh)
+     }
+     const oh = (0, xh.memo)((function(hh) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L8` → after: `L40-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L40-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/294.js#L40-L326) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/294.js#L6-L8)

```diff
-       b: () => aZ
-     });
-     const aZ = 10
+       d: () => kh
+     });
+     var xh = Bh(52),
+       Vh = Bh(6195);
+ 
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+ ... (271 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [294, 295, 317];
+ export const ids = [295];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L4-L8)

```diff
-   42557: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => qZ,
-       d: () => KZ,
-       g: () => uZ
+   42612: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => vb
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L10-L18` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L8-L64) · [Before (L10-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L10-L18)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(4768),
-       pZ = QZ(42574),
-       yZ = QZ(42606),
-       rZ = QZ(1509),
-       NZ = QZ(42560),
-       gZ = QZ(42598),
-       IZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1986);
+     const kh = "newPlayerDeal",
+       Oh = 36e5,
+       vh = [4, 12, 20, 20, 30];
+     const Zh = 12 * Oh;
+ 
+     function Rh(hh) {
+       return hh - Zh
+     }
+ 
+     function nh(hh, bh, Bh) {
+       const xh = Rh(Bh);
+       return bh >= xh && bh < Bh && (null === hh.lastShownAt || hh.lastShownAt < xh)
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L22-L46` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L68-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L68-L70) · [Before (L22-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L22-L46)

```diff
-         achievementKey: fZ,
-         unlockedAt: QZ
-       } = ZZ;
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
-       if (!yZ || !CZ) return null;
-       const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
-       return (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: KZ,
-         children: (0, IZ.jsx)(NZ.d, {
-           scope: yZ.scope,
-           id: yZ.name,
-           locked: !1
- ... (9 more removed lines; see GitHub link above)
+         shownView: bh,
+         close: Bh,
+         shownAt: Vh
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L50-L59` → after: `L74-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L74-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L74-L248) · [Before (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L50-L59)

```diff
-       } = (0, rZ.J)(), GZ = null === QZ.achKey ? null : pZ.e.getDefinition(QZ.achKey);
-       if (null !== QZ.achKey && !GZ) return null;
-       const yZ = null !== QZ.achKey ? (0, IZ.jsx)(CZ, {
-         achievementKey: QZ.achKey,
-         unlockedAt: QZ.achUnlockedAt
-       }) : (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: sZ("achievements:secretTitle"),
-         children: (0, IZ.jsx)(vZ, {
-           scope: QZ.achScope
+       } = (0, gh.D)(), Oh = (0, ah.T)(), {
+         purchaseUnderWay: vh,
+         notice: Zh,
+         needsLogin: Rh,
+         buyPack: nh
+       } = (0, jh.e)("popup", (() => {
+         Bh(!1)
+       })), oh = null === Oh;
+       (0, xh.useEffect)((() => {
+         oh && Bh(!1)
+       }), [oh, Bh]);
+       const Wh = null !== Oh && void 0 !== Oh ? Oh : bh;
+       return (0, jh.f)(Wh, Rh), (0, xh.useLayoutEffect)((() => {
+         Vh.current = performance.now()
+       }), [Vh]), (0, eh.jsxs)("div", {
+         className: "NewPlayerDealPopup",
+ ... (159 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L61-L66` → after: `L250-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L250-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L250-L420) · [Before (L61-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L61-L66)

```diff
-       });
-       return aZ ? (0, IZ.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.title) && void 0 !== fZ ? fZ : sZ("achievements:secretTitle"),
-         onClick: aZ,
+       }), []);
+       (0, xh.useEffect)((() => {
+         if (!Th) return void Ch(null);
+         Jh(!0);
+         const hh = () => {
+           "visible" === document.visibilityState && Jh(!0)
+         };
+         return document.addEventListener("visibilitychange", hh), () => {
+           document.removeEventListener("visibilitychange", hh)
+         }
+       }), [Th, Jh]);
+       const Sh = null !== (vh = null === hh || void 0 === hh ? void 0 : hh.endsAt) && void 0 !== vh ? vh : null;
+       (0, xh.useEffect)((() => {
+         if (!Th || null === Sh) return;
+         const hh = Rh(Sh) - Date.now();
+         if (hh <= 0 || hh > mh.c) return;
+ ... (155 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L68` → after: `L422-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L422-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L422-L432) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L68)

```diff
-       }) : yZ
+       } = hh;
+       return (0, Hh.jsxs)(vh.c, {
+         level: 2,
+         as: "span",
+         className: kh()("NewPlayerDealClock", Bh),
+         children: [(0, Hh.jsx)(nh.b, {
+           name: "hourglass"
+         }), (0, Hh.jsx)(Rh.c, {
+           toTime: bh
+         }), xh]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L73-L159` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L437-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L437-L442) · [Before (L73-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L73-L159)

```diff
-         scope: fZ
-       } = ZZ;
-       return (0, IZ.jsx)(NZ.d, {
-         scope: fZ,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
-     }
- 
-     function uZ(ZZ) {
-       return pZ.e.getKnownKeys(ZZ)
-     }
- 
-     function qZ(ZZ) {
-       let {
- ... (71 more removed lines; see GitHub link above)
+         offered: bh,
+         needsLogin: Bh,
+         busy: xh,
+         highlight: Vh,
+         lit: Rh,
+         onBuy: nh
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L162-L178` → after: `L445-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L445-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L445-L479) · [Before (L162-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L162-L178)

```diff
-         t: rZ,
-         selectedLanguage: NZ
-       } = (0, sZ.J)();
-       if (!aZ.c && 0 === QZ.achShowcase.length) return null;
-       const IZ = (0, aZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0);
-       return (0, gZ.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [aZ.c && (0, gZ.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, yZ.R)(rZ, NZ.code, IZ),
-           style: {
-             color: (0, aZ.i)(IZ.level)
-           },
-           children: [(0, gZ.jsx)(GZ.d, {
-             name: "trophy"
-           }), rZ("achievements:accountLevel", {
- ... (1 more removed lines; see GitHub link above)
+         t: th
+       } = (0, Oh.D)(), {
+         pack: fh
+       } = bh, Xh = (0, Wh.h)(bh.package), Kh = th("newPlayerDeal:split", {
+         usual: fh.usualGems.toLocaleString(),
+         bonus: (fh.gems - fh.usualGems).toLocaleString()
+       });
+       return (0, Hh.jsxs)(vh.c, {
+         level: 2,
+         className: kh()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: Vh
+         }),
+         children: [(0, Hh.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [Rh && (0, Hh.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L180-L182` → after: `L481-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L481-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L481-L505) · [Before (L180-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L180-L182)

```diff
-         }), (0, gZ.jsx)(pZ.c, {
-           showcase: QZ.achShowcase,
-           compact: !0
+         }), (0, Hh.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, Hh.jsx)(oh.j, {
+             className: "NewPlayerDealPackAmount",
+             amount: fh.gems
+           }), Rh && (0, Hh.jsx)(vh.c, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: Kh
+           }), !Rh && (0, Hh.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: Kh
+           })]
+         }), (0, Hh.jsx)(Zh.l, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L187-L327` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L552) · [Before (L187-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L187-L327)

```diff
-   42612: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getPlayerAchievementsRequest: () => JZ,
-       invalidatePlayerAchievements: () => uZ,
-       prefetchPlayerAchievements: () => cZ,
-       usePlayerAchievements: () => bZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(2174),
-       GZ = QZ.n(sZ),
-       pZ = QZ(459),
-       yZ = QZ(472),
-       rZ = QZ(2379),
-       NZ = QZ(1957),
-       gZ = QZ(2195),
-       IZ = QZ(2188),
- ... (125 more removed lines; see GitHub link above)
+   39930: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L331-L334` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L556) · [Before (L331-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L331-L334)

```diff
-       h: () => IZ,
-       l: () => NZ,
-       p: () => pZ,
-       t: () => yZ
+       f: () => Lh
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L336-L342` → after: `L558-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L558-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L558-L578) · [Before (L336-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L336-L342)

```diff
-     var aZ = QZ(42574),
-       sZ = QZ(4775),
-       GZ = QZ(4768);
- 
-     function pZ(ZZ) {
-       return ZZ.achRecent.length > 0 || ZZ.achSets.some((ZZ => ZZ.achUnlocked > 0))
-     }
+     Bh(39926);
+     var xh = Bh(5363),
+       Vh = Bh(1950),
+       kh = Bh(5355),
+       Oh = Bh(5424),
+       vh = Bh(5489),
+       Zh = Bh(5473),
+       Rh = Bh(5390),
+       nh = Bh(1467),
+       oh = Bh(1804),
+       Wh = Bh(1388),
+       Th = Bh(1924),
+       Hh = Bh(1835),
+       th = Bh(4803),
+       fh = Bh(5300),
+       Xh = Bh(5433),
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L345-L347` → after: `L581-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L581-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L581-L586) · [Before (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L345-L347)

```diff
-       var QZ;
-       return fZ || (null !== (QZ = ZZ.achXp) && void 0 !== QZ ? QZ : 0) > 0 || pZ(ZZ)
-     }
+       return (null === hh || !(0, Kh.q)(hh)) && ((0, Vh.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${bh.pack.packageId}`
+       }), null !== hh && (0, Kh.u)(hh), (0, Xh.t)() || ph(bh.pack.gems), !0)
+     }
+     const Yh = "newPlayerDeal";
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L350-L356` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L589-L592) · [Before (L350-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L350-L356)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.e;
-       const pZ = [],
-         yZ = [];
-       let rZ = 0;
-       for (const aZ of ZZ) {
-         const ZZ = QZ.getDefinition(aZ);
-         ZZ && QZ.givesClaimAt(aZ, fZ) && (QZ.isClaimableIn(aZ, []) ? (pZ.push(aZ), rZ += (0, sZ.ib)(ZZ)) : yZ.push((0, GZ.i)(aZ).scope))
+       const Bh = hh.packs[bh];
+       return void 0 === Bh ? null : {
+         pkg: Bh.package,
+         hostInput: (0, Zh.b)(Yh, null)
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L358-L359` → after: `L594-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L594-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L594-L651) · [Before (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L358-L359)

```diff
-       if (0 === pZ.length && 0 === yZ.length) return null;
-       const NZ = new Set(yZ);
+     }
+ 
+     function Lh(hh, bh) {
+       const Bh = null === (0, mh.i)() && !bh;
+       (0, Zh.l)(Bh ? Qh(hh, 0) : null), (0, Zh.l)(Bh ? Qh(hh, 1) : null)
+     }
+ 
+     function ph(hh) {
+       oh.NotificationProvider.showCustomPopup({
+         body: bh => (0, lh.jsx)(dh, {
+           gems: hh,
+           close: bh
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
+ ... (42 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L361-L364` → after: `L653-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L653-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L653-L695) · [Before (L361-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L361-L364)

```diff
-         keys: pZ,
-         xp: rZ,
-         inGames: yZ.length,
-         inGameScope: 1 === NZ.size ? [...NZ][0] : null
+         purchaseUnderWay: vh,
+         notice: Zh,
+         needsLogin: Hh,
+         buyPack: function(bh, kh) {
+           (0, Kh.F)("new_player_deal.buy", (0, wh.e)(bh.arm, hh, kh.pack.packageId)), null === Th ? nh(function(hh) {
+             return {
+               sku: hh.pack.packageId,
+               tier: hh.tier,
+               amount: hh.pack.gems,
+               bonusPercent: 0,
+               package: hh.package
+             }
+           }(kh), null, Yh, {
+             followPending: !1
+           }).then((hh => {
+             ! function(hh, bh, Bh) {
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L381-L503` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L699) · [Before (L381-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/295.js#L381-L503)

```diff
-   42144: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ,
-       f: () => uZ,
-       i: () => vZ,
-       m: () => IZ
-     });
-     var aZ = QZ(39965);
-     const sZ = !1,
-       GZ = 12e3,
-       pZ = 101,
-       yZ = aZ.b,
-       rZ = (() => {
-         const ZZ = (GZ / 1e3) ** (1 / (pZ - 2)),
-           fZ = 1e3 / yZ,
-           QZ = [0, 0];
- ... (107 more removed lines; see GitHub link above)
+   39926: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [294, 296];
+ export const ids = [296];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L262` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/296.js#L4-L262)

```diff
-   44922: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       GameAchievementsPanel: () => XZ,
-       default: () => MZ
-     });
-     QZ(42554);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(1331),
-       yZ = QZ(42574),
-       rZ = QZ(44944),
-       NZ = QZ(1509),
-       gZ = QZ(44931),
-       IZ = QZ(1581),
-       CZ = QZ(1909),
- ... (243 more removed lines; see GitHub link above)
+   39936: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L264` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/296.js#L6) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/296.js#L264)

```diff
-       b: () => aZ
+       c: () => xh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [294, 297];
+ export const ids = [296, 297, 320];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   45096: (ZZ, fZ, QZ) => {
+   42519: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L6)

```diff
-       e: () => uZ,
+       b: () => fh,
+       c: () => Th,
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L11` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L10) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L9-L11)

```diff
-     QZ(44987);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13-L30` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L12-L18) · [Before (L13-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L13-L30)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(42560),
-       NZ = QZ(44979),
-       gZ = QZ(42598),
-       IZ = QZ(45099),
-       CZ = QZ(1395);
- 
-     function KZ() {
-       const {
-         t: ZZ
-       } = (0, pZ.J)();
-       return (0, CZ.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ZZ("achievements:unverifiedHint"),
-         children: ZZ("achievements:unverified")
- ... (2 more removed lines; see GitHub link above)
+       kh = Bh(5049),
+       Oh = Bh(42542),
+       vh = Bh(42566),
+       Zh = Bh(1467),
+       Rh = Bh(42527),
+       nh = Bh(42561),
+       oh = Bh(1364);
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L34` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L22-L23) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L34)

```diff
-         snapshot: fZ
+         achievementKey: bh,
+         unlockedAt: Bh
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L39-L66` → after: `L28-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L28-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L28-L38) · [Before (L39-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L39-L66)

```diff
-       } = (0, pZ.J)(), sZ = aZ.code, yZ = (0, IZ.g)(fZ);
-       return (0, CZ.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, CZ.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === yZ.length ? QZ("achievements:creatorGamesEmpty") : QZ((0, gZ.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), yZ.map((ZZ => (0, CZ.jsxs)("section", {
-           className: GZ()("AchievementCreatorGame", {
-             Current: ZZ.current
-           }),
-           children: [(0, CZ.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, CZ.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: ZZ.name
-             }), (0, CZ.jsx)(KZ, {}), (0, CZ.jsx)("span", {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Zh.D)(), vh = (0, kh.q)(bh), Wh = Oh.e.getDefinition(bh);
+       if (!vh || !Wh) return null;
+       const Th = null === Bh ? Wh.title : `${Wh.title}\n${xh("achievements:unlockedOn",{date:(0,nh.b)(Vh.code,Bh)})}`;
+       return (0, oh.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Th,
+         children: (0, oh.jsx)(Rh.e, {
+           scope: vh.scope,
+           id: vh.name,
+           locked: !1
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L69` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L41-L43) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L69)

```diff
-     const uZ = (0, aZ.memo)((function(ZZ) {
+ 
+     function Th(hh) {
+       var bh;
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L71` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L45-L46) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L71)

```diff
-         snapshot: fZ
+         unlock: Bh,
+         onPick: xh
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L75-L83` → after: `L50-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L50-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L50-L79) · [Before (L75-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L75-L83)

```diff
-       } = (0, pZ.J)();
-       return 0 === (0, IZ.g)(fZ).length ? null : (0, CZ.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, CZ.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: QZ("achievements:creatorGames")
-         }), (0, CZ.jsx)(vZ, {
-           snapshot: fZ
-         })]
+       } = (0, Zh.D)(), kh = null === Bh.achKey ? null : Oh.e.getDefinition(Bh.achKey);
+       if (null !== Bh.achKey && !kh) return null;
+       const vh = null !== Bh.achKey ? (0, oh.jsx)(Wh, {
+         achievementKey: Bh.achKey,
+         unlockedAt: Bh.achUnlockedAt
+       }) : (0, oh.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Vh("achievements:secretTitle"),
+         children: (0, oh.jsx)(Hh, {
+           scope: Bh.achScope
+         })
+       });
+       return xh ? (0, oh.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (bh = null === kh || void 0 === kh ? void 0 : kh.title) && void 0 !== bh ? bh : Vh("achievements:secretTitle"),
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L85-L87` → after: `L81-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L81-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L81-L157) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L85-L87)

```diff
-     }));
- 
-     function qZ(ZZ) {
+     }
+ 
+     function th(hh) {
+       return Oh.e.getKnownKeys(hh)
+     }
+ 
+     function fh(hh) {
+       let {
+         showcase: bh,
+         compact: Bh = !1,
+         showsEmptySlots: xh = !1,
+         onPick: kh
+       } = hh;
+       const Zh = th(bh);
+       return (0, oh.jsx)("div", {
+         className: Vh()("AchievementShowcaseBanner", {
+ ... (61 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L94-L123` → after: `L164-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L164-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L164-L178) · [Before (L94-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L94-L123)

```diff
-       } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
-       return (0, CZ.jsxs)(yZ.d, {
-         level: 2,
-         surface: sZ ? "panel" : "card",
-         className: GZ()("AchievementRow", {
-           Locked: sZ
-         }),
-         children: [(0, CZ.jsx)(rZ.d, {
-           className: "AchievementRowIcon",
-           scope: fZ.scope,
-           id: fZ.id,
-           locked: sZ
-         }), (0, CZ.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, CZ.jsx)("span", {
-             className: "AchievementRowTitle",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Vh.D)();
+       if (!xh.c && 0 === Bh.achShowcase.length) return null;
+       const oh = (0, xh.j)(null !== (bh = Bh.achXp) && void 0 !== bh ? bh : 0);
+       return (0, nh.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [xh.c && (0, nh.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, vh.M)(Zh, Rh.code, oh),
+           style: {
+             color: (0, xh.f)(oh.level)
+           },
+           children: [(0, nh.jsx)(kh.b, {
+             name: "trophy"
+           }), Zh("achievements:accountLevel", {
+             level: oh.level.toLocaleString(Rh.code)
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L129-L147` → after: `L187-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L187-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L187-L270) · [Before (L129-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L129-L147)

```diff
-   44994: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       f: () => yZ
-     });
-     var aZ = QZ(4775),
-       sZ = QZ(1509),
-       GZ = QZ(42598),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       return `AchievementDifficulty-${ZZ}`
-     }
- 
-     function rZ(ZZ) {
-       let {
- ... (3 more removed lines; see GitHub link above)
+   42568: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getPlayerAchievementsRequest: () => lh,
+       invalidatePlayerAchievements: () => th,
+       prefetchPlayerAchievements: () => Ch,
+       usePlayerAchievements: () => ih
+     });
+     var xh = Bh(52),
+       Vh = Bh(2185),
+       kh = Bh.n(Vh),
+       Oh = Bh(395),
+       vh = Bh(419),
+       Zh = Bh(2419),
+       Rh = Bh(1965),
+       nh = Bh(2198),
+       oh = Bh(2192),
+ ... (68 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L149-L202` → after: `L272-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L272-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L272-L308) · [Before (L149-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L149-L202)

```diff
-         t: rZ
-       } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
-       return (0, pZ.jsxs)("span", {
-         className: `AchievementDifficultyPips ${yZ(fZ)}`,
-         children: [(0, pZ.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
-             className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ZZ)))
-         }), (0, pZ.jsx)("span", {
-           className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, GZ.n)(rZ, fZ)
-         })]
-       })
-     }
- ... (38 more removed lines; see GitHub link above)
+         userContext: bh,
+         isUserContextUpdating: Bh
+       } = (0, Wh.e)(), Vh = null === hh || void 0 === hh ? void 0 : hh.playerUrlId, kh = null === hh || void 0 === hh ? void 0 : hh.playerLowerCaseName, Oh = null === hh || void 0 === hh ? void 0 : hh.achScope, vh = null === hh || void 0 === hh ? void 0 : hh.achAll, Zh = hh && fh … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [oh, Th] = (0, xh.useState)(0);
+       return (0, xh.useEffect)((() => {
+         const hh = () => {
+           Th((hh => hh + 1))
+         };
+         return Hh.add(hh), () => {
+           Hh.delete(hh)
+         }
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L205-L209` → after: `L311-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L311-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L311-L324) · [Before (L205-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L205-L209)

```diff
-         }), (0, pZ.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: NZ
-         })]
-       })
+         })).catch((Bh => {
+           console.error("Failed to load player achievements", Bh), hh && nh({
+             key: Zh,
+             userContext: bh,
+             state: {
+               status: "failed"
+             }
+           })
+         })), () => {
+           hh = !1
+         }
+       }), [Zh, Bh, bh, oh]), Rh.key === Zh ? Rh.state : {
+         status: "loading"
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L212-L265` → after: `L327-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L327-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L327-L342) · [Before (L212-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L212-L265)

```diff
-   55086: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => FZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(481),
-       GZ = QZ(20),
-       pZ = QZ(1364),
-       yZ = QZ(1381),
-       rZ = QZ(44959),
-       NZ = QZ(2158),
-       gZ = QZ(44962);
- 
-     function IZ(ZZ) {
-       switch (ZZ.kind) {
-         case "unlock":
- ... (38 more removed lines; see GitHub link above)
+   42577: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Wh,
+       d: () => Zh,
+       e: () => oh,
+       f: () => Rh,
+       h: () => Oh,
+       l: () => vh
+     });
+     var xh = Bh(42542),
+       Vh = Bh(5052),
+       kh = Bh(5049);
+ 
+     function Oh(hh) {
+       return hh.achRecent.length > 0 || hh.achSets.some((hh => hh.achUnlocked > 0))
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L269-L290` → after: `L346-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L346-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L346-L356) · [Before (L269-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L269-L290)

```diff
-       const aZ = null !== (QZ = (0, qZ.e)(fZ.companions, ZZ)) && void 0 !== QZ ? QZ : null,
-         sZ = (0, MZ.d)(fZ, ZZ);
-       if (sZ) {
-         const {
-           scope: fZ,
-           id: QZ,
-           title: GZ,
-           description: pZ,
-           gameName: yZ
-         } = sZ;
-         return {
-           key: ZZ,
-           scope: fZ,
-           id: QZ,
-           title: GZ,
-           description: pZ,
- ... (6 more removed lines; see GitHub link above)
+       return bh || (null !== (Bh = hh.achXp) && void 0 !== Bh ? Bh : 0) > 0 || Oh(hh)
+     }
+ 
+     function Zh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh.e;
+       const Oh = [],
+         vh = [];
+       let Zh = 0;
+       for (const xh of hh) {
+         const hh = Bh.getDefinition(xh);
+         hh && Bh.givesClaimAt(xh, bh) && (Bh.isClaimableIn(xh, []) ? (Oh.push(xh), Zh += (0, Vh.mb)(hh)) : vh.push((0, kh.q)(xh).scope))
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L292-L333` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L358-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L358-L364) · [Before (L292-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L292-L333)

```diff
-       const GZ = (0, zZ.i)(ZZ),
-         pZ = hZ.e.getDefinition(ZZ);
-       return GZ && pZ ? {
-         key: ZZ,
-         scope: GZ.scope,
-         id: GZ.name,
-         title: pZ.title,
-         description: pZ.description,
-         difficulty: (0, oZ.T)(pZ),
-         claimXp: (0, oZ.ib)(pZ),
-         reward: hZ.e.getReward(ZZ),
-         creatorGameName: null,
-         companion: aZ
-       } : (console.warn(`No achievement ${ZZ} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       if (0 === Oh.length && 0 === vh.length) return null;
+       const Rh = new Set(vh);
+       return {
+         keys: Oh,
+         xp: Zh,
+         inGames: vh.length,
+         inGameScope: 1 === Rh.size ? [...Rh][0] : null
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L335-L643` → after: `L366-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L366-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L366-L378) · [Before (L335-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L335-L643)

```diff
-       const yZ = function(ZZ, fZ, QZ, aZ) {
-           const sZ = QZ.filter((ZZ => aZ.unclaimed.includes(ZZ.key)));
-           let GZ = 0;
-           for (const NZ of sZ) GZ += NZ.claimXp;
-           const pZ = ZZ => aZ.rewardScopes.includes(ZZ.scope),
-             [yZ] = sZ;
-           if (1 === sZ.length && yZ.reward && !pZ(yZ)) return (0, eZ.L)(ZZ, fZ, GZ, [yZ.reward], yZ.scope);
-           const rZ = (0, gZ.h)(sZ.map((ZZ => pZ(ZZ) ? ZZ.reward : null)));
-           return (0, eZ.L)(ZZ, fZ, GZ, rZ, null)
-         }(ZZ, fZ, aZ, sZ),
-         rZ = GZ && null !== yZ ? ZZ("achievements:toastToClaim", {
-           what: yZ
-         }) : yZ;
-       if ("backfill" === QZ.kind) return {
-         name: (0, eZ.H)(ZZ, fZ, QZ.backfill.scope, QZ.backfill.keys),
-         happened: null,
- ... (293 more removed lines; see GitHub link above)
+     }
+ 
+     function Rh(hh) {
+       return hh.achSets.filter((hh => hh.achScope !== Vh.qb && hh.achUnlocked > 0)).sort(((hh, bh) => bh.achUnlocked - hh.achUnlocked || bh.achUnlocked / bh.achTotal - hh.achUnlocked / hh.achTotal))
+     }
+     const nh = 4;
+ 
+     function oh(hh) {
+       return hh > nh + 1 ? nh : hh
+     }
+ 
+     function Wh(hh) {
+       return hh.achRecent.filter((bh => null === bh.achKey || !hh.achShowcase.includes(bh.achKey)))
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L646` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L381) · [Before (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L646)

```diff
-   44955: (ZZ, fZ, QZ) => {
+   42090: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L650-L672` → after: `L385-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L385-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L385-L469) · [Before (L650-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L650-L672)

```diff
-       g: () => KZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(44959);
- 
-     function GZ(ZZ) {
-       let {
-         achRarities: fZ
-       } = ZZ;
-       return new Map(Object.entries(fZ).map((ZZ => {
-         let [fZ, {
-           achPercent: QZ,
-           achTier: aZ
-         }] = ZZ;
-         return [fZ, {
-           percent: QZ,
- ... (7 more removed lines; see GitHub link above)
+       f: () => Hh,
+       j: () => oh
+     });
+     var xh = Bh(39936);
+     const Vh = !1,
+       kh = 12e3,
+       Oh = 101,
+       vh = xh.c,
+       Zh = (() => {
+         const hh = (kh / 1e3) ** (1 / (Oh - 2)),
+           bh = 1e3 / vh,
+           Bh = [0, 0];
+         for (let xh = 2; xh <= Oh; xh++) Bh.push(Bh[xh - 1] + Math.round(bh * hh ** (xh - 2)) * vh);
+         return Bh
+       })();
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L675-L683` → after: `L472-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L472-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L472-L485) · [Before (L675-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L675-L683)

```diff
-       const [ZZ, fZ] = (0, aZ.useState)((() => sZ.achievementClientState.getSnapshot()));
-       return (0, aZ.useEffect)((() => (fZ(sZ.achievementClientState.getSnapshot()), sZ.achievementClientState.subscribe((() => {
-         fZ(sZ.achievementClientState.getSnapshot())
-       })))), []), ZZ
-     }
-     const gZ = new class {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ZZ, this.now = fZ, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       return {
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, xh.f)(),
+         companions: (0, xh.f)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, xh.f)(),
+         schema: oh,
+         unknownFields: (0, xh.f)()
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L685-L728` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L487-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L487-L495) · [Before (L685-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L685-L728)

```diff
-       get() {
-         return this.rarities
-       }
-       subscribe(ZZ) {
-         return this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         }
-       }
-       load() {
-         const ZZ = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ZZ - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ZZ, this.fetchRarities().then((ZZ => {
-           this.mocked || this.set(GZ(ZZ))
-         }), (ZZ => {
-           console.error("Failed to load achievement rarities", ZZ)
-         })).finally((() => {
-           this.fetching = !1
- ... (28 more removed lines; see GitHub link above)
+     }
+ 
+     function Th(hh) {
+       const bh = new Set(hh.filter((hh => {
+           var bh;
+           return "string" === typeof hh && (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === kh.qb
+         }))),
+         Bh = Oh.f.filter((hh => bh.has(hh)));
+       return [...new Set([...Bh, ...bh])].slice(0, nh)
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L731` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L498) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L731)

```diff
-   45114: (ZZ, fZ, QZ) => {
+   39936: (hh, bh, Bh) => {
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L733-L828` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L500) · [Before (L733-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L733-L828)

```diff
-       e: () => yZ,
-       i: () => pZ,
-       k: () => GZ
-     });
-     const aZ = 5e3;
-     let sZ = null;
- 
-     function GZ(ZZ) {
-       sZ = {
-         key: ZZ,
-         atMs: performance.now()
-       }
-     }
- 
-     function pZ() {
-       return sZ && performance.now() - sZ.atMs < aZ ? sZ.key : null
- ... (80 more removed lines; see GitHub link above)
+       c: () => xh
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L831-L832` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L503) · [Before (L831-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/297.js#L831-L832)

```diff
-   },
-   44987: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [298];
+ export const ids = [296, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L4-L262) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   40074: (ZZ, fZ, QZ) => {
+   44867: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       GameAchievementsPanel: () => Jh,
+       default: () => Ih
+     });
+     Bh(42515);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(1305),
+       vh = Bh(42542),
+       Zh = Bh(44881),
+       Rh = Bh(1467),
+       nh = Bh(44869),
+       oh = Bh(1546),
+       Wh = Bh(1924),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L264) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/298.js#L6-L7)

```diff
-       c: () => sZ,
-       g: () => GZ
+       c: () => xh
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L9-L458` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L266) · [Before (L9-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/298.js#L9-L458)

```diff
-     var aZ = QZ(6689);
- 
-     function sZ() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ZZ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const fZ = new BroadcastChannel(aZ.i);
-         fZ.postMessage({
-           stored: ZZ
-         }), fZ.close()
-       } catch {
-         return null
-       }
-       return ZZ
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const xh = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [299];
+ export const ids = [296, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L4-L212) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   40076: (ZZ, fZ, QZ) => {
+   45009: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => th,
+       i: () => Th
+     });
+     Bh(44905);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(1467),
+       vh = Bh(1546),
+       Zh = Bh(42527),
+       Rh = Bh(44902),
+       nh = Bh(42561),
+       oh = Bh(45012),
+       Wh = Bh(1364);
+ ... (193 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L9` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L214) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/299.js#L6-L9)

```diff
-       packDisplayName: () => uZ,
-       packModelMessage: () => qZ,
-       packModelSummary: () => hZ,
-       refusedPackModels: () => zZ
+       default: () => Gh
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11-L21` → after: `L216-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L216-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L216-L762) · [Before (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/299.js#L11-L21)

```diff
-     var aZ = QZ(6615),
-       sZ = QZ(6619);
-     const GZ = "DRACO",
-       pZ = 0,
-       yZ = 1,
-       rZ = 0,
-       NZ = 1,
-       gZ = 32768;
- 
-     function IZ(ZZ) {
-       const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
+     var xh = Bh(52),
+       Vh = Bh(429),
+       kh = Bh(19),
+       Oh = Bh(1334),
+       vh = Bh(1342),
+       Zh = Bh(44890),
+       Rh = Bh(2150),
+       nh = Bh(44892);
+ 
+     function oh(hh) {
+       switch (hh.kind) {
+         case "unlock":
+           return [hh.event.key];
+         case "moreUnlocks":
+           return hh.events.map((hh => hh.key));
+         case "backfill":
+ ... (531 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L23-L36` → after: `L764-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L764-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L764-L793) · [Before (L23-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/299.js#L23-L36)

```diff
-       const aZ = () => {
-           if (QZ >= ZZ.byteLength) throw new RangeError("past the stream");
-           return ZZ[QZ++]
-         },
-         sZ = () => {
-           if (QZ + 4 > ZZ.byteLength) throw new RangeError("past the stream");
-           const aZ = fZ.getUint32(QZ, !0);
-           return QZ += 4, aZ
-         },
-         IZ = () => {
-           let ZZ = 0;
-           for (let fZ = 0; fZ < 35; fZ += 7) {
-             const QZ = aZ();
-             if (ZZ += (127 & QZ) * 2 ** fZ, 0 === (128 & QZ)) return ZZ
+       for (const kh in hh.unlocks) {
+         var Vh;
+         (null === (Vh = (0, xh.q)(kh)) || void 0 === Vh ? void 0 : Vh.scope) === bh && Bh++
+       }
+       return Bh
+     }
+ 
+     function kh(hh) {
+       const {
+         creatorSet: bh
+       } = hh, Bh = [];
+       if (bh) {
+         const {
+           scope: kh,
+           name: Oh
+         } = bh.game, vh = bh.achievements.map((bh => {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L38-L152` → after: `L795-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L795-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L795-L812) · [Before (L38-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/299.js#L38-L152)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let ZZ = 0; ZZ < GZ.length; ZZ++)
-           if (aZ() !== GZ.charCodeAt(ZZ)) return null;
-         const fZ = aZ(),
-           CZ = aZ(),
-           KZ = aZ(),
-           vZ = aZ(),
-           uZ = aZ() | aZ() << 8;
-         if (2 !== fZ) return null;
-         0 !== (uZ & gZ) && function(ZZ, fZ, QZ) {
-           const aZ = () => {
-               fZ(QZ())
-             },
-             sZ = () => {
- ... (99 more removed lines; see GitHub link above)
+         }));
+         Bh.push({
+           scope: kh,
+           name: Oh,
+           current: !0,
+           unlocked: Vh(hh, kh),
+           total: vh.length,
+           achievements: [...vh.filter((hh => null !== hh.unlockedAt)), ...vh.filter((hh => null === hh.unlockedAt))]
+         })
+       }
+       for (const xh of hh.creatorGames) xh.scope !== (null === bh || void 0 === bh ? void 0 : bh.game.scope) && Bh.push({
+         scope: xh.scope,
+         name: xh.name,
+         current: !1,
+         unlocked: Vh(hh, xh.scope),
+         total: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L157-L163` → after: `L817-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L817-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L817-L832) · [Before (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/299.js#L157-L163)

```diff
-       const QZ = Object.keys(fZ);
-       if (0 === QZ.length) return null;
-       if (1 === QZ.length) return qZ(ZZ, QZ[0], fZ[QZ[0]]);
-       const aZ = QZ.map((ZZ => `"${ZZ}" ${fZ[ZZ]}`)).join("; ");
-       return `Texture pack "${ZZ}": ${QZ.length} models were not loaded (${aZ}). The default models are used instead.`
-     }
-   }
+       const Bh = (0, xh.q)(bh);
+       if (!Bh || !(0, xh.m)(Bh.scope)) return null;
+       const [Vh] = kh(hh), Oh = null !== Vh && void 0 !== Vh && Vh.current && Vh.scope === Bh.scope ? Vh.achievements.find((hh => hh.key === bh)) : void 0;
+       return Oh ? {
+         ...Oh,
+         gameName: Vh.name
+       } : null
+     }
+   },
+   39936: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
+     });
+     const xh = 10
+   },
+   44905: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L4-L10) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L5)

```diff
-   43296: (ZZ, fZ, QZ) => {
+   40017: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh,
+       h: () => kh
+     });
+     var xh = Bh(6768);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L12-L22) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const hh = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const bh = new BroadcastChannel(xh.n);
+         bh.postMessage({
+           stored: hh
+         }), bh.close()
+       } catch {
+         return null
+       }
+       return hh
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L26-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L26-L47) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L11)

```diff
-       return ZZ instanceof Uint8Array && (!aZ() || !Buffer.isBuffer(ZZ))
+       const bh = "object" === typeof hh && null !== hh ? hh.stored : null;
+       return "string" === typeof bh ? bh : null
+     }
+   },
+   40010: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh,
+       e: () => Vh,
+       g: () => kh
+     });
+     var xh = Bh(6768);
+     async function Vh(hh, bh, Bh) {
+       let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const kh = Oh(await hh.getItem(xh.h, bh));
+       if (null === kh || Vh()) return null;
+       const vh = await hh.getItem(xh.l, bh);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L51-L53) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L15)

```diff
-       return ZZ instanceof ArrayBuffer
+       return (0, xh.w)() ? Promise.resolve(null) : Vh(hh, !1, (hh => {
+         console.error("Error removing temporary texture pack: ", hh)
+       }), xh.w)
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L57-L59) · [Before (L19-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L19-L37)

```diff
-       return !!aZ() && Buffer.isBuffer(ZZ)
-     }
-     var yZ = QZ(43301).d,
-       rZ = QZ(43303).c,
-       NZ = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     fZ.c = function(ZZ) {
-       if (!sZ(ZZ) && !GZ(ZZ) && !pZ(ZZ)) throw new TypeError(NZ);
-       var fZ = !1,
-         QZ = !1;
-       sZ(ZZ) ? fZ = !0 : GZ(ZZ) && (QZ = !0, ZZ = new Uint8Array(ZZ));
-       var aZ, yZ, gZ, IZ = new rZ(ZZ),
-         CZ = IZ.maxCompressedLength();
-       if (fZ ? (aZ = new Uint8Array(CZ), gZ = IZ.compressToBuffer(aZ)) : QZ ? (aZ = new ArrayBuffer(CZ), yZ = new Uint8Array(aZ), gZ = IZ.compressToBuffer(yZ)) : (aZ = Buffer.alloc(CZ), gZ = IZ.compressToBuffer(aZ)), !aZ.slice) {
-         var KZ = new Uint8Array(Array.prototype.slice.call(aZ, 0, gZ));
-         if (fZ) return KZ;
-         if (QZ) return KZ.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof hh || null === hh) return null;
+       const bh = hh.metaData;
+       return "object" !== typeof bh || null === bh || "string" !== typeof bh.id ? null : hh
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L62-L64) · [Before (L40-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L40-L48)

```diff
-   43303: (ZZ, fZ) => {
-     var QZ = new Array(15);
- 
-     function aZ(ZZ, fZ) {
-       return 506832829 * ZZ >>> fZ
-     }
- 
-     function sZ(ZZ, fZ) {
-       return ZZ[fZ] + (ZZ[fZ + 1] << 8) + (ZZ[fZ + 2] << 16) + (ZZ[fZ + 3] << 24)
+   56081: (hh, bh, Bh) => {
+     function xh(hh) {
+       return null === hh.gameSource ? "player" : "customGame"
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L74-L75) · [Before (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L51-L52)

```diff
-     function GZ(ZZ, fZ, QZ) {
-       return ZZ[fZ] === ZZ[QZ] && ZZ[fZ + 1] === ZZ[QZ + 1] && ZZ[fZ + 2] === ZZ[QZ + 2] && ZZ[fZ + 3] === ZZ[QZ + 3]
+     function kh(hh) {
+       return "" === hh || "string" === typeof hh && Vh.test(hh)
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L78-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L78-L89) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L55-L61)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, sZ) {
-       return QZ <= 60 ? (aZ[sZ] = QZ - 1 << 2, sZ += 1) : QZ < 256 ? (aZ[sZ] = 240, aZ[sZ + 1] = QZ - 1, sZ += 2) : (aZ[sZ] = 244, aZ[sZ + 1] = QZ - 1 & 255, aZ[sZ + 2] = QZ - 1 >>> 8, sZ += 3),
-         function(ZZ, fZ, QZ, aZ, sZ) {
-           var GZ;
-           for (GZ = 0; GZ < sZ; GZ++) QZ[aZ + GZ] = ZZ[fZ + GZ]
-         }(ZZ, fZ, aZ, sZ, QZ), sZ + QZ
-     }
+     function Oh(hh) {
+       return "object" === typeof hh && null !== hh && ("earth" === hh.type || Object.entries(hh).every((hh => {
+         let [bh, Bh] = hh;
+         return "type" === bh || kh(Bh)
+       })))
+     }
+     const vh = /(?:src|image|image-set|cross-fade)\(/i,
+       Zh = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       Rh = /url\(/gi,
+       nh = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       oh = new Set([...nh.map((hh => new URL(hh).origin)), "https://fonts.gstatic.com"]),
+       Wh = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L91-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L91-L110) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L63-L64)

```diff
-     function yZ(ZZ, fZ, QZ, aZ) {
-       return aZ < 12 && QZ < 2048 ? (ZZ[fZ] = 1 + (aZ - 4 << 2) + (QZ >>> 8 << 5), ZZ[fZ + 1] = 255 & QZ, fZ + 2) : (ZZ[fZ] = 2 + (aZ - 1 << 2), ZZ[fZ + 1] = 255 & QZ, ZZ[fZ + 2] = QZ >>> 8, fZ + 3)
+     function Th(hh) {
+       var bh, Bh;
+       if (hh.includes("\\") || vh.test(hh)) return !0;
+       const xh = [...hh.matchAll(Zh)];
+       return xh.length !== (null !== (bh = null === (Bh = hh.match(Rh)) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) || !xh.every((hh => {
+         var bh, Bh, xh;
+         let {
+           groups: Vh
+         } = hh;
+         return function(hh) {
+           try {
+             return nh.every((bh => {
+               const Bh = new URL(hh, bh);
+               return "data:" === Bh.protocol || oh.has(Bh.origin) || Wh.has(Bh.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L113-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L113-L117) · [Before (L67-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L67-L69)

```diff
-     function rZ(ZZ, fZ, QZ, aZ) {
-       for (; aZ >= 68;) fZ = yZ(ZZ, fZ, QZ, 64), aZ -= 64;
-       return aZ > 64 && (fZ = yZ(ZZ, fZ, QZ, 60), aZ -= 60), yZ(ZZ, fZ, QZ, aZ)
+     function Hh(hh) {
+       var bh, Bh, xh, Vh, vh, Zh, Rh;
+       const nh = [...Object.values(null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {}), ...Object.values(null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {})],
+         oh = [...Object.values(null !== (xh = null === (Vh = hh.customCss) || void 0 === Vh ? void 0 : Vh.fontFaces) && void 0 !== xh ? xh : {}), ...Object.values(null !== (vh = null === (Zh = hh.customCss) || void 0 === Zh ? void 0 : Zh.classStyles) && void 0 !== vh ? vh : {})]. … [truncated]
+       return !nh.every(kh) || !Object.values(null !== (Rh = hh.skyBoxes) && void 0 !== Rh ? Rh : {}).every(Oh) || oh.some((hh => "string" === typeof hh && Th(hh)))
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L120-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L120-L135) · [Before (L72-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L72-L103)

```diff
-     function NZ(ZZ, fZ, yZ, NZ, gZ) {
-       for (var IZ = 1; 1 << IZ <= yZ && IZ <= 14;) IZ += 1;
-       var CZ = 32 - (IZ -= 1);
-       "undefined" === typeof QZ[IZ] && (QZ[IZ] = new Uint16Array(1 << IZ));
-       var KZ, vZ = QZ[IZ];
-       for (KZ = 0; KZ < vZ.length; KZ++) vZ[KZ] = 0;
-       var uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ = fZ + yZ,
-         SZ = fZ,
-         LZ = fZ,
-         eZ = !0;
-       if (yZ >= 15)
-         for (uZ = WZ - 15, zZ = aZ(sZ(ZZ, fZ += 1), CZ); eZ;) {
-           nZ = 32, hZ = fZ;
-           do {
-             if (qZ = zZ, JZ = nZ >>> 5, nZ += 1, hZ = (fZ = hZ) + JZ, fZ > uZ) {
-               eZ = !1;
- ... (16 more removed lines; see GitHub link above)
+     function th(hh, bh) {
+       if (null === hh || "player" === bh || !Hh(hh)) return hh;
+       const Bh = {
+         ...hh
+       };
+       return hh.textureOverrides && (Bh.textureOverrides = Xh(hh.textureOverrides, kh, "texture")), hh.modelOverrides && (Bh.modelOverrides = Xh(hh.modelOverrides, kh, "model")), hh.skyBoxes && (Bh.skyBoxes = Xh(hh.skyBoxes, Oh, "sky")), hh.customCss && (Bh.customCss = function(h … [truncated]
+         const bh = hh => Xh(hh, (hh => "string" === typeof hh && !Th(hh)), "CSS"),
+           {
+             fontFaces: Bh,
+             classStyles: xh
+           } = fh(hh) ? hh : {},
+           Vh = {};
+         for (const [kh, Oh] of Object.entries(fh(xh) ? xh : {})) Vh[kh] = bh(Oh);
+         return {
+           fontFaces: (Array.isArray(Bh) ? Bh : []).map(bh),
+           classStyles: Vh
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L137) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L105)

```diff
-       return LZ < WZ && (gZ = pZ(ZZ, LZ, WZ - LZ, NZ, gZ)), gZ
+       }(hh.customCss)), Bh
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L109-L133` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L141) · [Before (L109-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L109-L133)

```diff
-       this.array = ZZ
-     }
-     gZ.prototype.maxCompressedLength = function() {
-       var ZZ = this.array.length;
-       return 32 + ZZ + Math.floor(ZZ / 6)
-     }, gZ.prototype.compressToBuffer = function(ZZ) {
-       var fZ, QZ = this.array,
-         aZ = QZ.length,
-         sZ = 0,
-         GZ = 0;
-       for (GZ = function(ZZ, fZ, QZ) {
-           do {
-             fZ[QZ] = 127 & ZZ, (ZZ >>>= 7) > 0 && (fZ[QZ] += 128), QZ += 1
-           } while (ZZ > 0);
-           return QZ
-         }(aZ, ZZ, GZ); sZ < aZ;) GZ = NZ(QZ, sZ, fZ = Math.min(aZ - sZ, 65536), ZZ, GZ), sZ += fZ;
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof hh && null !== hh && !Array.isArray(hh)
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L136-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L144-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L144-L155) · [Before (L136-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L136-L198)

```diff
-     function sZ(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       for (sZ = 0; sZ < aZ; sZ++) ZZ[fZ + sZ] = ZZ[fZ - QZ + sZ]
-     }
- 
-     function GZ(ZZ) {
-       this.array = ZZ, this.pos = 0
-     }
-     GZ.prototype.readUncompressedLength = function() {
-       for (var ZZ, fZ, QZ = 0, aZ = 0; aZ < 32 && this.pos < this.array.length;) {
-         if (ZZ = this.array[this.pos], this.pos += 1, (fZ = 127 & ZZ) << aZ >>> aZ !== fZ) return -1;
-         if (QZ |= fZ << aZ, ZZ < 128) return QZ;
-         aZ += 7
-       }
-       return -1
-     }, GZ.prototype.uncompressToBuffer = function(ZZ) {
- ... (47 more removed lines; see GitHub link above)
+     function Xh(hh, bh, Bh) {
+       const xh = Object.entries(fh(hh) ? hh : {}),
+         Vh = xh.filter((hh => {
+           let [, Bh] = hh;
+           return !bh(Bh)
+         }));
+       if (Vh.length > 0) {
+         const hh = Vh.map((hh => {
+           let [bh] = hh;
+           return bh
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Bh} files that name another site: ${hh.join(", ")}`)
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L202` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L163) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L202)

```diff
-   43439: (ZZ, fZ, QZ) => {
+   56090: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L310-L313` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L185) · [Before (L310-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L310-L313)

```diff
-         this.bytes = ZZ, this.pos = 0
-       }
-       seekToByte(ZZ) {
-         this.pos = 8 * ZZ
+         this.host = hh, this.ready = void 0, this.state = Th, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L315-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L187-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L187-L190) · [Before (L315-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L315-L320)

```diff
-       readBit() {
-         const ZZ = Math.floor(this.pos / 8),
-           fZ = this.bytes[ZZ] ?? 0,
-           QZ = 7 - (7 & this.pos),
-           aZ = (fZ & 1 << QZ) >> QZ;
-         return this.pos++, aZ
+       readyWithin(hh) {
+         return Promise.race([this.ready, new Promise((bh => {
+           setTimeout(bh, hh)
+         }))])
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L192-L193) · [Before (L322-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L322-L326)

```diff
-       readBits(ZZ) {
-         if (1 === ZZ) return this.readBit();
-         let fZ = 0;
-         for (let QZ = 0; QZ < ZZ; QZ++) fZ <<= 1, fZ |= this.readBit();
-         return fZ
+       current() {
+         return this.state
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L195-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L195-L198) · [Before (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L328-L334)

```diff
-       writeBits(ZZ, fZ) {
-         const QZ = this.pos + ZZ;
-         for (let aZ = this.pos; aZ < QZ; aZ++) {
-           const ZZ = Math.floor(aZ / 8);
-           let sZ = this.bytes[ZZ];
-           const GZ = 7 - (7 & aZ);
-           sZ &= ~(1 << GZ), sZ |= (fZ & 1 << QZ - aZ - 1) >> QZ - aZ - 1 << GZ, this.bytes[ZZ] = sZ
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L201-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L201-L204) · [Before (L338-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L338-L342)

```diff
-       copyBits(ZZ, fZ) {
-         let QZ = 0;
-         for (; QZ < ZZ - 7; QZ += 8) this.writeBits(8, fZ.readBits(8));
-         const aZ = ZZ - QZ;
-         aZ > 0 && this.writeBits(aZ, fZ.readBits(aZ))
+       onPlayerPackChange(hh) {
+         return this.ownListeners.add(hh), () => {
+           this.ownListeners.delete(hh)
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L206-L207) · [Before (L344-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const ZZ = this.pos / 8,
-           fZ = this.bytes[ZZ] ?? 0;
-         return this.pos += 8, fZ
+       isUsingCustomGameTexturePack(hh) {
+         return (0, oh.h)(this.state, hh)
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L209-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L209-L210) · [Before (L350-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L350-L351)

```diff
-       skipBits(ZZ) {
-         this.pos += ZZ
+       setGamePackConfirm(hh) {
+         this.confirmGamePack = hh
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L212-L217) · [Before (L353-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(hh) {
+         return this.listeners.set(hh, null), this.ready.then((() => {
+           this.deliver(hh)
+         })), () => {
+           this.listeners.delete(hh)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L219-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L219-L226) · [Before (L356-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L356-L358)

```diff
-       clone() {
-         const ZZ = new aZ(this.bytes);
-         return ZZ.pos = this.pos, ZZ
+       async setPlayerPack(hh) {
+         const bh = fh(hh) ? null : hh;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(bh), this.change({
+           pack: bh,
+           gameSource: null
+         }, !1);
+         const Bh = await this.storePlayerPack(bh);
+         return Bh && this.announce(), Bh
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L360-L427` → after: `L228-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L228-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L228-L240) · [Before (L360-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L360-L427)

```diff
-     }
-   },
-   43460: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => BZ,
-       h: () => rZ,
-       j: () => Zf,
-       m: () => xZ,
-       q: () => NZ,
-       u: () => OZ,
-       x: () => vf,
-       A: () => zZ,
-       E: () => hZ,
-       I: () => wZ,
-       M: () => JZ,
-       Q: () => PZ,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(hh, bh, Bh) {
+         let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== Bh && void 0 !== Bh ? Bh : performance.now() + nh.b) - performance.now()));
+         const kh = ++this.picks,
+           Oh = () => this.UH || this.picks !== kh || !Vh(),
+           vh = () => {
+             this.UH || this.picks !== kh || Vh() || this.usePlayerPack()
+           },
+           Zh = (0, xh.i)(hh) ? (0, xh.s)(hh) : null;
+         if (null === Zh) return void this.usePlayerPack();
+         let oh = null,
+           Th = null;
+         const Hh = function(hh) {
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L429-L467` → after: `L242-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L242-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L242-L251) · [Before (L429-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L429-L467)

```diff
-           1 === fZ ? ZZ = aZ.getUint8(QZ) : 2 === fZ ? ZZ = aZ.getUint16(QZ, !1) : 3 === fZ ? ZZ = (0, sZ.Eb)(aZ, QZ, !1) : ((0, sZ.V)(4 === fZ), ZZ = aZ.getUint32(QZ, !1)), QZ += fZ, yield {
-             offset: QZ,
-             length: ZZ
-           }, QZ += ZZ
-         }
-       },
-       vZ = ZZ => 31 & ZZ,
-       uZ = ZZ => {
-         const fZ = [],
-           QZ = ZZ.length;
-         for (let aZ = 0; aZ < QZ; aZ++) aZ + 2 < QZ && 0 === ZZ[aZ] && 0 === ZZ[aZ + 1] && 3 === ZZ[aZ + 2] ? (fZ.push(0, 0), aZ += 2) : fZ.push(ZZ[aZ]);
-         return new Uint8Array(fZ)
-       },
-       qZ = new Uint8Array([0, 0, 0, 1]),
-       zZ = ZZ => {
-         const fZ = ZZ.reduce(((ZZ, fZ) => ZZ + qZ.byteLength + fZ.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const Bh = new Promise(((Bh, xh) => {
+             bh = setTimeout((() => {
+               xh(new Error(`no answer in ${hh} ms`))
+             }), hh)
+           }));
+           return Bh.catch((() => {})), {
+             passed: Bh,
+             clear: () => {
+               clearTimeout(bh)
+             }
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L469-L473` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L253) · [Before (L469-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L469-L473)

```diff
-           GZ += fZ, aZ.set(pZ, GZ), GZ += pZ.byteLength
-         }
-         return aZ
-       },
-       oZ = ZZ => {
+         }(2e4);
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L475-L501` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L255-L258) · [Before (L475-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L475-L501)

```diff
-           const fZ = [],
-             QZ = [],
-             aZ = [];
-           for (const sZ of CZ(ZZ)) {
-             const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
-               pZ = vZ(GZ[0]);
-             pZ === rZ.SPS ? fZ.push(GZ) : pZ === rZ.PPS ? QZ.push(GZ) : pZ === rZ.SPS_EXT && aZ.push(GZ)
-           }
-           if (0 === fZ.length) return null;
-           if (0 === QZ.length) return null;
-           const GZ = fZ[0],
-             pZ = bZ(GZ);
-           (0, sZ.V)(null !== pZ);
-           const yZ = 100 === pZ.profileIdc || 110 === pZ.profileIdc || 122 === pZ.profileIdc || 144 === pZ.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const hh = await Promise.race([bh.packKey(Zh), Hh.passed]);
+           if (null !== hh && this.onGamePack && this.state.gameSource === hh) return void vh();
+           if (null !== hh && hh === this.skippedKey) return void(this.UH || this.picks !== kh || this.usePlayerPack());
+           oh = null === hh ? null : await Promise.race([th(Zh, hh, bh), Hh.passed])
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L503-L525` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L260-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L260-L262) · [Before (L503-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L503-L525)

```diff
-           return GZ.b._error("Error building AVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       nZ = ZZ => {
-         const fZ = [];
-         fZ.push(ZZ.configurationVersion), fZ.push(ZZ.avcProfileIndication), fZ.push(ZZ.profileCompatibility), fZ.push(ZZ.avcLevelIndication), fZ.push(252 | 3 & ZZ.lengthSizeMinusOne), fZ.push(224 | 31 & ZZ.sequenceParameterSets.length);
-         for (const QZ of ZZ.sequenceParameterSets) {
-           const ZZ = QZ.byteLength;
-           fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
-           for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
-         }
-         fZ.push(ZZ.pictureParameterSets.length);
-         for (const QZ of ZZ.pictureParameterSets) {
-           const ZZ = QZ.byteLength;
-           fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
-           for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
- ... (7 more removed lines; see GitHub link above)
+           const hh = !this.UH && this.picks === kh && this.holdsOtherGamePack(Zh);
+           this.host.warn(`the texture pack of ${Zh} didn't load: ${hh?"the player's own shows":"the pack in play stays"}`, Kh), hh && this.usePlayerPack(), vh(), Th = {
+             error: Kh
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L527-L530` → after: `L264-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L264-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L264-L285) · [Before (L527-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L527-L530)

```diff
-         }
-         return new Uint8Array(fZ)
-       },
-       JZ = ZZ => {
+         } finally {
+           Hh.clear()
+         }
+         if (null !== Th) return void(Oh() || this.isUsingCustomGameTexturePack(Zh) || !await this.retryAfterFailure(Zh, Th.error) || Oh() || await this.packForGame(hh, bh, void 0, Vh));
+         if (Oh()) return void vh();
+         null !== oh && (0, Rh.f)(oh.pack) && (this.host.warn(`the texture pack of ${Zh} names files on other sites: the player's own shows`, null), oh = null);
+         const fh = null !== oh && null !== this.playerPack && (0, Wh.c)(oh.pack, this.playerPack),
+           Xh = null === oh || fh || await this.confirmed(oh.pack, Zh) ? null : oh.key;
+         Oh() ? vh() : (null !== Xh && (this.skippedKey = Xh, oh = null), null === oh ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: oh.pack,
+           gameSource: oh.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L532-L577` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L287) · [Before (L532-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L532-L577)

```diff
-           const fZ = (0, sZ.xd)(ZZ);
-           let QZ = 0;
-           const aZ = fZ.getUint8(QZ++),
-             GZ = fZ.getUint8(QZ++),
-             pZ = fZ.getUint8(QZ++),
-             yZ = fZ.getUint8(QZ++),
-             rZ = 3 & fZ.getUint8(QZ++),
-             NZ = 31 & fZ.getUint8(QZ++),
-             gZ = [];
-           for (let sZ = 0; sZ < NZ; sZ++) {
-             const aZ = fZ.getUint16(QZ, !1);
-             QZ += 2, gZ.push(ZZ.subarray(QZ, QZ + aZ)), QZ += aZ
-           }
-           const IZ = fZ.getUint8(QZ++),
-             CZ = [];
-           for (let sZ = 0; sZ < IZ; sZ++) {
- ... (30 more removed lines; see GitHub link above)
+           return await Bh(hh, bh)
```

#### 32. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L579-L645` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L289) · [Before (L579-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L579-L645)

```diff
-           return GZ.b._error("Error deserializing AVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       cZ = {
-         1: {
-           num: 1,
-           den: 1
-         },
-         2: {
-           num: 12,
-           den: 11
-         },
-         3: {
-           num: 10,
-           den: 11
-         },
- ... (51 more removed lines; see GitHub link above)
+           return this.host.warn(`the texture pack prompt of ${bh} failed: the pack is skipped`, xh), !1
```

#### 33. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L647-L648` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L291-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L291-L295) · [Before (L647-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L647-L648)

```diff
-       },
-       bZ = ZZ => {
+       }
+       async retryAfterFailure(hh, bh) {
+         var Bh;
+         const xh = null === (Bh = this.confirmGamePack) || void 0 === Bh ? void 0 : Bh.failed;
+         if (void 0 === xh) return !1;
```

#### 34. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L650-L776` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L297) · [Before (L650-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L650-L776)

```diff
-           const fZ = uZ(ZZ),
-             QZ = new gZ.e(fZ);
-           QZ.skipBits(1), QZ.skipBits(2);
-           if (7 !== QZ.readBits(5)) return null;
-           const GZ = QZ.readAlignedByte(),
-             pZ = QZ.readAlignedByte(),
-             yZ = QZ.readAlignedByte();
-           (0, sZ.Pc)(QZ);
-           let rZ = 1,
-             NZ = 0,
-             IZ = 0,
-             CZ = 0;
-           if (100 === GZ || 110 === GZ || 122 === GZ || 244 === GZ || 44 === GZ || 83 === GZ || 86 === GZ || 118 === GZ || 128 === GZ) {
-             rZ = (0, sZ.Pc)(QZ), 3 === rZ && (CZ = QZ.readBits(1)), NZ = (0, sZ.Pc)(QZ), IZ = (0, sZ.Pc)(QZ), QZ.skipBits(1);
-             if (QZ.readBits(1))
-               for (let ZZ = 0; ZZ < (3 !== rZ ? 8 : 12); ZZ++) {
- ... (111 more removed lines; see GitHub link above)
+           return await xh(hh, bh)
```

#### 35. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L778-L790` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L299) · [Before (L778-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L778-L790)

```diff
-           return GZ.b._error("Error parsing AVC SPS:", fZ), null
-         }
-       },
-       AZ = ZZ => {
-         const fZ = (0, sZ.Pc)(ZZ);
-         ZZ.skipBits(4), ZZ.skipBits(4);
-         for (let QZ = 0; QZ <= fZ; QZ++)(0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), ZZ.skipBits(1);
-         ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5)
-       },
-       WZ = (ZZ, fZ) => {
-         if (fZ.description) {
-           const QZ = 3 & (0, sZ.yd)(fZ.description)[21];
-           return KZ(ZZ, QZ + 1)
+           return this.host.warn(`the texture pack failure prompt of ${hh} failed: the pack is skipped`, bh), !1
```

#### 36. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L792-L795` → after: `L301-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L301-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L301-L307) · [Before (L792-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L792-L795)

```diff
-         return CZ(ZZ)
-       },
-       SZ = ZZ => ZZ >> 1 & 63,
-       LZ = ZZ => {
+       }
+       async readPlayerPack() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== hh && this.ownAnnouncements.delete(hh)) return;
+         await this.ready;
+         const bh = this.ownChanges;
+         let Bh;
```

#### 37. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L797-L937` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L309) · [Before (L797-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L797-L937)

```diff
-           const fZ = [],
-             QZ = [],
-             aZ = [],
-             pZ = [];
-           for (const sZ of CZ(ZZ)) {
-             const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
-               yZ = SZ(GZ[0]);
-             yZ === NZ.VPS_NUT ? fZ.push(GZ) : yZ === NZ.SPS_NUT ? QZ.push(GZ) : yZ === NZ.PPS_NUT ? aZ.push(GZ) : yZ !== NZ.PREFIX_SEI_NUT && yZ !== NZ.SUFFIX_SEI_NUT || pZ.push(GZ)
-           }
-           if (0 === QZ.length || 0 === aZ.length) return null;
-           const yZ = (ZZ => {
-             try {
-               const fZ = new gZ.e(uZ(ZZ));
-               fZ.skipBits(16), fZ.readBits(4);
-               const QZ = fZ.readBits(3),
-                 aZ = fZ.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           Bh = await this.host.store.getItem(Oh.d, !0)
```

#### 38. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L939-L1022` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L311) · [Before (L939-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L939-L1022)

```diff
-           return GZ.b._error("Error building HEVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       eZ = (ZZ, fZ) => {
-         const QZ = ZZ.readBits(2),
-           aZ = ZZ.readBits(1),
-           sZ = ZZ.readBits(5);
-         let GZ = 0;
-         for (let gZ = 0; gZ < 32; gZ++) GZ = GZ << 1 | ZZ.readBits(1);
-         const pZ = new Uint8Array(6);
-         for (let gZ = 0; gZ < 6; gZ++) pZ[gZ] = ZZ.readBits(8);
-         const yZ = ZZ.readBits(8),
-           rZ = [],
-           NZ = [];
-         for (let gZ = 0; gZ < fZ; gZ++) rZ.push(ZZ.readBits(1)), NZ.push(ZZ.readBits(1));
-         if (fZ > 0)
- ... (68 more removed lines; see GitHub link above)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Vh)
```

#### 39. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1024-L1065` → after: `L313-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L313-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L313-L365) · [Before (L1024-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1024-L1065)

```diff
-         return ZZ.readBits(1) && ZZ.readBits(1), ZZ.readBits(1) && (ZZ.readBits(3), pZ = ZZ.readBits(1), ZZ.readBits(1) && (QZ = ZZ.readBits(8), aZ = ZZ.readBits(8), GZ = ZZ.readBits(8))), ZZ.readBits(1) && ((0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ)), ZZ.readBits(1), ZZ.readBits(1), ZZ.read … [truncated]
-           pixelAspectRatio: rZ,
-           colourPrimaries: QZ,
-           transferCharacteristics: aZ,
-           matrixCoefficients: GZ,
-           fullRangeFlag: pZ,
-           minSpatialSegmentationIdc: yZ
-         }
-       },
-       tZ = (ZZ, fZ, QZ) => {
-         let aZ = !1,
-           GZ = !1,
-           pZ = !1;
-         fZ && (aZ = 1 === ZZ.readBits(1), GZ = 1 === ZZ.readBits(1), (aZ || GZ) && (pZ = 1 === ZZ.readBits(1), pZ && (ZZ.readBits(8), ZZ.readBits(5), ZZ.readBits(1), ZZ.readBits(5)), ZZ.readBits(4), ZZ.readBits(4), pZ && ZZ.readBits(4), ZZ.readBits(5), ZZ.readBits(5), ZZ.readBits … [truncated]
-         for (let yZ = 0; yZ <= QZ; yZ++) {
-           let fZ = !0;
- ... (26 more removed lines; see GitHub link above)
+         if (this.UH || this.ownChanges !== bh) return;
+         const xh = Xh(Bh);
+         (0, Wh.g)(xh, this.playerPack) || (this.ownChanges++, this.setOwn(xh), this.onGamePack || this.change({
+           pack: xh,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.UH = !0, this.listeners.clear()
+       }
+       async readStored() {
+         const {
+           store: hh,
+ ... (37 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1067-L1129` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L367) · [Before (L1067-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1067-L1129)

```diff
-           const fZ = (0, sZ.xd)(ZZ);
-           let QZ = 0;
-           const aZ = fZ.getUint8(QZ++),
-             GZ = fZ.getUint8(QZ++),
-             pZ = GZ >> 6 & 3,
-             yZ = GZ >> 5 & 1,
-             rZ = 31 & GZ,
-             NZ = fZ.getUint32(QZ, !1);
-           QZ += 4;
-           const gZ = ZZ.subarray(QZ, QZ + 6);
-           QZ += 6;
-           const IZ = fZ.getUint8(QZ++),
-             CZ = (15 & fZ.getUint8(QZ++)) << 8 | fZ.getUint8(QZ++),
-             KZ = 3 & fZ.getUint8(QZ++),
-             vZ = 3 & fZ.getUint8(QZ++),
-             uZ = 7 & fZ.getUint8(QZ++),
- ... (47 more removed lines; see GitHub link above)
+           xh = Xh(await this.host.fetchLatest(bh))
```

#### 41. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1131-L1350` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L369) · [Before (L1131-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1131-L1350)

```diff
-           return GZ.b._error("Error deserializing HEVC Decoder Configuration Record:", fZ), null
-         }
-       };
-     var UZ;
-     ! function(ZZ) {
-       ZZ[ZZ.audAllowed = 0] = "audAllowed", ZZ[ZZ.beforeFirstVcl = 1] = "beforeFirstVcl", ZZ[ZZ.afterFirstVcl = 2] = "afterFirstVcl", ZZ[ZZ.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ZZ[ZZ.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(UZ || (UZ = {}));
-     const kZ = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (204 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${bh} didn't update to version ${Bh}`, kh)
```

#### 42. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1352-L1359` → after: `L371-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L371-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L371-L385) · [Before (L1352-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1352-L1359)

```diff
-       },
-       TZ = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
-       RZ = ZZ => {
-         const fZ = ZZ[0] >> 3,
-           QZ = 3 & ZZ[0];
-         let aZ;
-         return aZ = 0 === QZ ? 1 : 1 === QZ || 2 === QZ ? 2 : 63 & ZZ[1], {
-           durationInSamples: TZ[fZ] * aZ
+         null === xh || this.UH || this.playerPack !== hh || (this.ownChanges++, this.setOwn(xh), this.onGamePack || this.change({
+           pack: xh,
+           gameSource: null
+         }, !1), await this.storePlayerPack(xh) && this.announce())
+       }
+       announce() {
+         const hh = (0, vh.e)();
+         null !== hh && this.ownAnnouncements.add(hh)
+       }
+       setOwn(hh) {
+         this.playerPack = hh;
+         for (const Bh of [...this.ownListeners]) try {
+           Bh()
+         } catch (bh) {
+           this.host.warn("a texture pack listener threw", bh)
```

#### 43. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1361-L1389` → after: `L387-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L387-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L387-L398) · [Before (L1361-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1361-L1389)

```diff
-       },
-       mZ = ZZ => {
-         if (ZZ.length < 7) throw new Error("Setup header is too short.");
-         if (5 !== ZZ[0]) throw new Error("Wrong packet type in Setup header.");
-         if ("vorbis" !== String.fromCharCode(...ZZ.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
-         const fZ = ZZ.length,
-           QZ = new Uint8Array(fZ);
-         for (let gZ = 0; gZ < fZ; gZ++) QZ[gZ] = ZZ[fZ - 1 - gZ];
-         const aZ = new gZ.e(QZ);
-         let sZ = 0;
-         for (; aZ.getBitsLeft() > 97;)
-           if (1 === aZ.readBits(1)) {
-             sZ = aZ.pos;
-             break
-           } if (0 === sZ) throw new Error("Invalid Setup header: framing bit not found.");
-         let GZ = 0,
- ... (13 more removed lines; see GitHub link above)
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(hh) {
+         try {
+           return null === hh ? (await this.host.store.removeItem(Oh.d), !0) : await this.host.store.setItem(Oh.d, hh)
+         } catch (bh) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", bh), !1
```

#### 44. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1391-L1398` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L400-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L400-L404) · [Before (L1391-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1391-L1398)

```diff
-         if (!pZ) throw new Error("Invalid Setup header: mode header not found.");
-         if (yZ > 63) throw new Error(`Unsupported mode count: ${yZ}.`);
-         const rZ = yZ;
-         aZ.pos = 0, aZ.skipBits(sZ);
-         const NZ = Array(rZ).fill(0);
-         for (let gZ = rZ - 1; gZ >= 0; gZ--) aZ.skipBits(40), NZ[gZ] = aZ.readBits(1);
-         return {
-           modeBlockflags: NZ
+       }
+       change(hh, bh) {
+         if (!this.UH) {
+           this.changes++, this.onGamePack = bh, this.state = hh;
+           for (const hh of [...this.listeners.keys()]) this.deliver(hh)
```

#### 45. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1400-L1477` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L406-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L406-L413) · [Before (L1400-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1400-L1477)

```diff
-       },
-       lZ = (ZZ, fZ, QZ) => {
-         switch (ZZ) {
-           case "avc":
-             for (const ZZ of ((ZZ, fZ) => {
-                 if (fZ.description) {
-                   const QZ = 3 & (0, sZ.yd)(fZ.description)[4];
-                   return KZ(ZZ, QZ + 1)
-                 }
-                 return CZ(ZZ)
-               })(QZ, fZ)) {
-               const fZ = QZ[ZZ.offset],
-                 aZ = vZ(fZ);
-               if (aZ >= rZ.NON_IDR_SLICE && aZ <= rZ.SLICE_DPC) return "delta";
-               if (aZ === rZ.IDR) return "key";
-               if (aZ === rZ.SEI && !(0, sZ.Rb)()) {
- ... (62 more removed lines; see GitHub link above)
+       }
+       deliver(hh) {
+         if (!this.UH && this.listeners.has(hh) && this.listeners.get(hh) !== this.state) {
+           this.listeners.set(hh, this.state);
+           try {
+             hh(this.state)
+           } catch (bh) {
+             this.host.warn("a texture pack listener threw", bh)
```

#### 46. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1485-L2855` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L424-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L424-L430) · [Before (L1485-L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L1485-L2855)

```diff
-     var xZ;
-     ! function(ZZ) {
-       ZZ[ZZ.STREAMINFO = 0] = "STREAMINFO", ZZ[ZZ.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ZZ[ZZ.PICTURE = 6] = "PICTURE"
-     }(xZ || (xZ = {}));
-     const wZ = (ZZ, fZ, QZ) => {
-         const aZ = [ZZ],
-           GZ = sZ.td.encode(IZ.c);
-         let pZ = new Uint8Array(4 + GZ.length),
-           yZ = new DataView(pZ.buffer);
-         yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ);
-         const rZ = [],
-           NZ = (ZZ, fZ) => {
-             const QZ = `${ZZ}=${fZ}`,
-               GZ = sZ.td.encode(QZ);
-             pZ = new Uint8Array(4 + GZ.length), yZ = new DataView(pZ.buffer), yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ), rZ.push(ZZ)
-           };
- ... (1355 more removed lines; see GitHub link above)
+       const Vh = await Bh.packKey(hh);
+       if (null === Vh) return null;
+       const kh = (0, Zh.c)(await Bh.fetchPack(Vh));
+       if (null === kh) throw new Error(`no texture pack at ${Vh}`);
+       return {
+         pack: kh,
+         key: Vh
```

#### 47. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2858-L2952` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L433) · [Before (L2858-L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L2858-L2952)

```diff
-     class gZ extends NZ {
-       constructor(ZZ) {
-         super(ZZ)
-       }
-       add(ZZ, fZ) {
-         if (!(ZZ instanceof sZ.e)) throw new TypeError("packet must be an EncodedPacket.");
-         if (ZZ.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
-         if (void 0 !== fZ && (!fZ || "object" !== typeof fZ)) throw new TypeError("meta, when provided, must be an object.");
-         return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ZZ, fZ)
-       }
-     }
-     class IZ extends GZ {
-       constructor(ZZ) {
-         if (super(), !aZ.r.includes(ZZ)) throw new TypeError(`Invalid subtitle codec '${ZZ}'. Must be one of: ${aZ.r.join(", ")}.`);
-         this._codec = ZZ
-       }
- ... (79 more removed lines; see GitHub link above)
+ 
```

#### 48. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2954-L3597` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L435) · [Before (L2954-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L2954-L3597)

```diff
-       if (!ZZ) throw new Error("Assertion failed.")
-     }
-     QZ.d(fZ, {
-       $c: () => jZ,
-       Bb: () => BZ,
-       Bc: () => vZ,
-       Bd: () => Jf,
-       C: () => XZ,
-       Eb: () => YZ,
-       Ed: () => Mf,
-       Fc: () => pZ,
-       G: () => WZ,
-       Gd: () => Df,
-       Hb: () => Zf,
-       Hd: () => JZ,
-       Ic: () => bf,
- ... (628 more removed lines; see GitHub link above)
+       return null === hh || hh.metaData.id === Vh.e
```

#### 49. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L3599-L3632` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L437-L440) · [Before (L3599-L3632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L3599-L3632)

```diff
-     const NZ = (ZZ, fZ) => {
-         if (ZZ.filePos < ZZ.start || ZZ.filePos + fZ > ZZ.end) throw new RangeError(`Tried reading [${ZZ.filePos}, ${ZZ.filePos+fZ}), but slice is [${ZZ.start}, ${ZZ.end}). This is likely an internal error, please report it alongside the file that caused it.`)
-       },
-       gZ = (ZZ, fZ) => {
-         NZ(ZZ, fZ);
-         const QZ = ZZ.bytes.subarray(ZZ.bufferPos, ZZ.bufferPos + fZ);
-         return ZZ.bufferPos += fZ, QZ
-       };
-     var IZ, CZ;
-     ! function(ZZ) {
-       ZZ[ZZ.Unsynchronisation = 128] = "Unsynchronisation", ZZ[ZZ.ExtendedHeader = 64] = "ExtendedHeader", ZZ[ZZ.ExperimentalIndicator = 32] = "ExperimentalIndicator", ZZ[ZZ.Footer = 16] = "Footer"
-     }(IZ || (IZ = {})),
-     function(ZZ) {
-       ZZ[ZZ.ISO_8859_1 = 0] = "ISO_8859_1", ZZ[ZZ.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ZZ[ZZ.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ZZ[ZZ.UTF_8 = 3] = "UTF_8"
-     }(CZ || (CZ = {}));
-     var KZ = QZ(43423);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function Xh(hh) {
+       const bh = (0, Zh.c)(hh);
+       return fh(bh) ? null : bh
```

#### 50. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L3634-L3684` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L442-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L442-L448) · [Before (L3634-L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L3634-L3684)

```diff
-     var uZ = QZ(43460),
-       qZ = QZ(43445);
-     var zZ = QZ(43472),
-       hZ = QZ(43469);
-     class oZ {
-       constructor(ZZ) {
-         this.writer = ZZ, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(ZZ) {
-         this.helperView.setUint32(0, ZZ, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(ZZ) {
-         this.helperView.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), this.helperView.setUint32(4, ZZ, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(ZZ) {
-         for (let fZ = 0; fZ < ZZ.length; fZ++) this.helperView.setUint8(fZ % 8, ZZ.charCodeAt(fZ)), fZ % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function Kh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.b;
+       if (null === hh.pack) return null;
+       const {
+         packAssets: xh
+       } = await Bh.e(63).then((() => Bh(67069)));
+       return xh(hh, bh)
```

#### 51. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L3686-L8303` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L450-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L450-L457) · [Before (L3686-L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/300.js#L3686-L8303)

```diff
-     const nZ = new Uint8Array(8),
-       JZ = new DataView(nZ.buffer),
-       cZ = ZZ => [(ZZ % 256 + 256) % 256],
-       bZ = ZZ => (JZ.setUint16(0, ZZ, !1), [nZ[0], nZ[1]]),
-       AZ = ZZ => (JZ.setInt16(0, ZZ, !1), [nZ[0], nZ[1]]),
-       WZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[1], nZ[2], nZ[3]]),
-       SZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       LZ = ZZ => (JZ.setInt32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       eZ = ZZ => (JZ.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
-       MZ = ZZ => (JZ.setInt32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
-       XZ = ZZ => (JZ.setInt16(0, 256 * ZZ, !1), [nZ[0], nZ[1]]),
-       dZ = ZZ => (JZ.setInt32(0, 65536 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       EZ = ZZ => (JZ.setInt32(0, 2 ** 30 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
-       tZ = (ZZ, fZ) => {
-         const QZ = [];
-         let aZ = ZZ;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function mh(hh) {
+       const bh = (0, Oh.z)();
+       return null === bh ? () => {} : (bh.onmessage = bh => {
+         hh.readPlayerPack((0, vh.h)(bh.data))
+       }, () => {
+         bh.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   44389: (ZZ, fZ, QZ) => {
+   40019: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L6-L9) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/301.js#L6)

```diff
-       default: () => GZ
+       packDisplayName: () => th,
+       packModelMessage: () => fh,
+       packModelSummary: () => Kh,
+       refusedPackModels: () => Xh
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L11-L18) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/301.js#L8-L9)

```diff
-     var aZ = QZ(42033),
-       sZ = QZ.n(aZ);
+     var xh = Bh(6697),
+       Vh = Bh(6705);
+     const kh = "DRACO",
+       Oh = 0,
+       vh = 1,
+       Zh = 0,
+       Rh = 1,
+       nh = 32768;
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L20-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L20-L39) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/301.js#L11-L17)

```diff
-     function GZ() {
-       return sZ()('/*! For license information please see replayMoments.worker.f8f1c62d.worker.js.LICENSE.txt */\n(()=>{var ZZ={4:(ZZ,fZ,QZ)=>{var aZ=QZ(7),sZ=QZ(23);ZZ.exports={Protocol:aZ.Service,assemble:aZ.assembleProtocol},sZ.copyOwnProperties(aZ,ZZ.exports)},7:(ZZ,fZ,QZ)=>{ … [truncated]
-     }
-   },
-   42033: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       var sZ = self || window;
+     function oh(hh) {
+       const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
+       let Bh = 0;
+       const xh = () => {
+           if (Bh >= hh.byteLength) throw new RangeError("past the stream");
+           return hh[Bh++]
+         },
+         Vh = () => {
+           if (Bh + 4 > hh.byteLength) throw new RangeError("past the stream");
+           const xh = bh.getUint32(Bh, !0);
+           return Bh += 4, xh
+         },
+         oh = () => {
+           let hh = 0;
+           for (let bh = 0; bh < 35; bh += 7) {
+             const Bh = xh();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L41-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L41-L81) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/301.js#L19-L24)

```diff
-         try {
-           var GZ;
-           try {
-             GZ = new sZ.Blob([ZZ])
-           } catch (NZ) {
-             (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
+         for (let hh = 0; hh < kh.length; hh++)
+           if (xh() !== kh.charCodeAt(hh)) return null;
+         const bh = xh(),
+           Wh = xh(),
+           Th = xh(),
+           Hh = xh(),
+           th = xh() | xh() << 8;
+         if (2 !== bh) return null;
+         0 !== (th & nh) && function(hh, bh, Bh) {
+           const xh = () => {
+               bh(Bh())
+             },
+             Vh = () => {
+               let Bh = 1,
+                 Vh = !0;
+               for (; Bh > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L84-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/301.js#L84-L93) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/301.js#L33-L35)

```diff
-       } catch (NZ) {
-         if (!aZ) throw Error("Inline worker is not supported");
-         return new sZ[fZ](aZ, QZ)
+         if (Hh !== Rh) return null;
+         xh(), Wh < 2 && oh();
+         const Xh = oh();
+         return {
+           faces: oh(),
+           vertices: Xh,
+           minor: Wh
+         }
+       } catch {
+         return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L12` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L5-L8) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/302.js#L4-L12)

```diff
-   42041: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CAPPED_COUNTS_VISIT_CAP: () => GZ,
-       reportCappedWasmFailure: () => rZ,
-       reportUncappedWasmFailure: () => yZ,
-       reportWasmCrash: () => sZ,
-       reportWasmFailure: () => pZ
-     });
-     var aZ = QZ(2379);
+   43189: (hh, bh, Bh) => {
+     function xh() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L15` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L11-L60) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/302.js#L15)

```diff
-       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
+       return hh instanceof Uint8Array && (!xh() || !Buffer.isBuffer(hh))
+     }
+ 
+     function kh(hh) {
+       return hh instanceof ArrayBuffer
+     }
+ 
+     function Oh(hh) {
+       return !!xh() && Buffer.isBuffer(hh)
+     }
+     var vh = Bh(43197).c,
+       Zh = Bh(43201).e,
+       Rh = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     bh.e = function(hh) {
+       if (!Vh(hh) && !kh(hh) && !Oh(hh)) throw new TypeError(Rh);
+       var bh = !1,
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L20-L22` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L64) · [Before (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/302.js#L20-L22)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
-         context: sZ
-       })
+       return xh < 12 && Bh < 2048 ? (hh[bh] = 1 + (xh - 4 << 2) + (Bh >>> 8 << 5), hh[bh + 1] = 255 & Bh, bh + 2) : (hh[bh] = 2 + (xh - 1 << 2), hh[bh + 1] = 255 & Bh, hh[bh + 2] = Bh >>> 8, bh + 3)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L28` → after: `L68-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L68-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L68-L133) · [Before (L26-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/302.js#L26-L28)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
-         context: sZ
-       })
+       for (; xh >= 68;) bh = vh(hh, bh, Bh, 64), xh -= 64;
+       return xh > 64 && (bh = vh(hh, bh, Bh, 60), xh -= 60), vh(hh, bh, Bh, xh)
+     }
+ 
+     function Rh(hh, bh, vh, Rh, nh) {
+       for (var oh = 1; 1 << oh <= vh && oh <= 14;) oh += 1;
+       var Wh = 32 - (oh -= 1);
+       "undefined" === typeof Bh[oh] && (Bh[oh] = new Uint16Array(1 << oh));
+       var Th, Hh = Bh[oh];
+       for (Th = 0; Th < Hh.length; Th++) Hh[Th] = 0;
+       var th, fh, Xh, Kh, mh, wh, lh, Ch, ih, Yh, Qh = bh + vh,
+         Lh = bh,
+         ph = bh,
+         dh = !0;
+       if (vh >= 15)
+         for (th = Qh - 15, Xh = xh(Vh(hh, bh += 1), Wh); dh;) {
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L32-L34` → after: `L137-L8303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L137-L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/302.js#L137-L8303) · [Before (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/302.js#L32-L34)

```diff
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
-         context: sZ
-       })
+       var Vh;
+       for (Vh = 0; Vh < xh; Vh++) hh[bh + Vh] = hh[bh - Bh + Vh]
+     }
+ 
+     function kh(hh) {
+       this.array = hh, this.pos = 0
+     }
+     kh.prototype.readUncompressedLength = function() {
+       for (var hh, bh, Bh = 0, xh = 0; xh < 32 && this.pos < this.array.length;) {
+         if (hh = this.array[this.pos], this.pos += 1, (bh = 127 & hh) << xh >>> xh !== bh) return -1;
+         if (Bh |= bh << xh, hh < 128) return Bh;
+         xh += 7
+       }
+       return -1
+     }, kh.prototype.uncompressToBuffer = function(hh) {
+       for (var bh, kh, Oh, vh, Zh = this.array, Rh = Zh.length, nh = this.pos, oh = 0; nh < Zh.length;)
+ ... (8151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/303.js#L4-L7)

```diff
-   44896: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       e: () => pZ
+   44315: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L8-L9) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/303.js#L9-L10)

```diff
-     var aZ = QZ(2648);
-     let sZ = !1;
+     var xh = Bh(41990),
+       Vh = Bh.n(xh);
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L13-L250` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L12) · [Before (L13-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/303.js#L13-L250)

```diff
-       sZ = !0
-     }
- 
-     function pZ() {
-       sZ && (sZ = !1, (0, aZ.d)())
-     }
-   },
-   42760: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       h: () => pZ,
-       k: () => yZ
-     });
-     let aZ = !1;
-     const sZ = [];
- 
- ... (222 more removed lines; see GitHub link above)
+       return Vh()('/*! For license information please see replayMoments.worker.1c4ae234.worker.js.LICENSE.txt */\n(()=>{var hh={6:(hh,bh,Bh)=>{var xh=Bh(13),Vh=Bh(24);hh.exports={Protocol:xh.Service,assemble:xh.assembleProtocol},Vh.copyOwnProperties(xh,hh.exports)},13:(hh,bh,Bh)= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L253-L290` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L15-L19) · [Before (L253-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/303.js#L253-L290)

```diff
-   44857: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => CZ,
-       f: () => rZ,
-       g: () => gZ
-     });
-     var aZ = QZ(2645),
-       sZ = QZ(1610),
-       GZ = QZ(44476),
-       pZ = QZ(44481),
-       yZ = QZ(44501);
-     const rZ = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ZZ) {
- ... (22 more removed lines; see GitHub link above)
+   41990: hh => {
+     hh.exports = function(hh, bh, Bh, xh) {
+       var Vh = self || window;
+       try {
+         try {
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L292-L541` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L21-L24) · [Before (L292-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/303.js#L292-L541)

```diff
-           if (ZZ) this.members.delete(aZ), fZ.removed.push({
-             playerId: aZ,
-             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
-           })
-         }
-         return fZ
-       }
-       has(ZZ) {
-         return this.members.has(ZZ)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(ZZ) {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
- ... (234 more removed lines; see GitHub link above)
+           try {
+             kh = new Vh.Blob([hh])
+           } catch (Rh) {
+             (kh = new(Vh.BlobBuilder || Vh.WebKitBlobBuilder || Vh.MozBlobBuilder || Vh.MSBlobBuilder)).append(hh), kh = kh.getBlob()
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L543-L636` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L26-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/303.js#L26-L35) · [Before (L543-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/303.js#L543-L636)

```diff
-         }
-       },
-       tZ = {
-         localPos() {
-           const ZZ = (0, NZ.h)();
-           if (null === ZZ) return MZ;
-           const fZ = ZZ.api.apiView;
-           for (let QZ = 0; QZ < 3; QZ++) XZ[QZ] = yZ.t.localPos(fZ, 0, QZ);
-           return XZ
-         },
-         targetedBlockPos() {
-           const ZZ = (0, NZ.h)();
-           if (null === ZZ || yZ.t.targetBlockId(ZZ.api.apiView, 0) === yZ.Xc) return null;
-           for (let fZ = 0; fZ < 3; fZ++) dZ[fZ] = yZ.t.targetBlock(ZZ.api.apiView, 0, fZ);
-           return dZ
-         }
- ... (78 more removed lines; see GitHub link above)
+           var Oh = Vh.URL || Vh.webkitURL,
+             vh = Oh.createObjectURL(kh),
+             Zh = new Vh[bh](vh, Bh);
+           return Oh.revokeObjectURL(vh), Zh
+         } catch (Rh) {
+           return new Vh[bh]("data:application/javascript,".concat(encodeURIComponent(hh)), Bh)
+         }
+       } catch (Rh) {
+         if (!xh) throw Error("Inline worker is not supported");
+         return new Vh[bh](xh, Bh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L4-L10) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/304.js#L4-L8)

```diff
-   42420: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ,
-       f: () => gZ,
-       j: () => NZ
+   41994: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CAPPED_COUNTS_VISIT_CAP: () => kh,
+       reportCappedWasmFailure: () => Zh,
+       reportUncappedWasmFailure: () => vh,
+       reportWasmCrash: () => Vh,
+       reportWasmFailure: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L10-L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L12) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/304.js#L10-L11)

```diff
-     var aZ = QZ(1866),
-       sZ = QZ(826);
+     var xh = Bh(2419);
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L13-L14` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L14-L15) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/304.js#L13-L14)

```diff
-     function GZ() {
-       return "mobileAndroid" === sZ.siteUsed
+     function Vh(hh) {
+       (0, xh.reportClientError)("wasm_load", hh.message, hh.code)
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L16` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L17) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/304.js#L16)

```diff
-     let pZ;
+     const kh = xh.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/304.js#L18-L19)

```diff
-     function yZ() {
-       return pZ ??= new URLSearchParams(window.location.search).has("warmBeforeJoin"), pZ
+     function Oh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, xh.MAX_ERRORS_PER_VISIT, {
+         context: Vh
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L22-L23` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L25-L28) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/304.js#L22-L23)

```diff
-     function rZ(ZZ) {
-       return ZZ && GZ() && !yZ()
+     function vh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, 1 / 0, {
+         context: Vh
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L26-L1039` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/304.js#L31-L34) · [Before (L26-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/304.js#L26-L1039)

```diff
-     function NZ() {
-       const ZZ = navigator.userAgent.includes("Chrome/") ? new URLSearchParams(window.location.search).get("warmBeforeJoin") : null;
-       return null !== ZZ ? "0" === ZZ ? "warm_off" : "warm_on" : GZ() ? "warm_app" : (0, aZ.g)("userAgentData" in navigator, navigator.userAgent, navigator.platform) ? "warm_on" : "warm_none"
-     }
- 
-     function gZ() {
-       return GZ() ? "Android app hold" + (yZ() ? " (?warmBeforeJoin= overrides)" : "") : null
-     }
-   },
-   42131: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ, QZ) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ZZ, fZ).getContext("2d", QZ);
-       const aZ = document.createElement("canvas");
-       return aZ.width = ZZ, aZ.height = fZ, aZ.getContext("2d", QZ)
-     }
- 
- ... (998 more removed lines; see GitHub link above)
+     function Zh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, kh, {
+         context: Vh
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L10` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/305.js#L4-L8) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/305.js#L4-L10)

```diff
-   42071: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ITEM_FILES_WITHOUT_SPRITE: () => yZ,
-       ITEM_SPRITES: () => GZ,
-       ITEM_SPRITES_WITHOUT_FILE: () => pZ,
-       ITEM_SPRITE_RUNS: () => sZ,
-       MAX_SPRITE_ITEM_ID: () => aZ
+   41996: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       c: () => Vh,
+       f: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L12-L16` → after: `L10-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L10-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/305.js#L10-L310) · [Before (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/305.js#L12-L16)

```diff
-     const aZ = 14758,
-       sZ = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       GZ = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       pZ = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       yZ = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const xh = 1024,
+       Vh = 1024 * xh;
+ 
+     function kh(hh) {
+       return (hh / Vh).toFixed(1)
+     }
+   },
+   42262: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Ih,
+       g: () => rh,
+       h: () => Ph,
+       j: () => yh,
+       n: () => qh,
+       r: () => Gh,
+       v: () => jh
+ ... (285 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L4-L8) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   42114: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       rasterNametag: () => pZ
+   41996: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       c: () => Vh,
+       f: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L33` → after: `L10-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L10-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L10-L28) · [Before (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L8-L33)

```diff
-     var aZ = QZ(42120),
-       sZ = QZ(42129),
-       GZ = QZ(42205);
-     async function pZ(ZZ) {
-       var fZ;
-       await GZ.l.load();
-       const QZ = {
-           name: ZZ.name,
-           info: null,
-           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
-           ranks: ZZ.ranks,
-           effects: [],
-           health: null,
-           lg: null,
-           hideNameSeed: null,
-           player: !ZZ.isYou && void 0 === ZZ.relation
- ... (10 more removed lines; see GitHub link above)
+     const xh = 1024,
+       Vh = 1024 * xh;
+ 
+     function kh(hh) {
+       return (hh / Vh).toFixed(1)
+     }
+   },
+   42340: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       f: () => nh,
+       g: () => Oh,
+       k: () => Vh,
+       m: () => vh,
+       q: () => Rh
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L37-L43` → after: `L59-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L59-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L59-L69) · [Before (L37-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L37-L43)

```diff
-   42078: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       holdPreviewsLow: () => GZ.h,
-       openLiveFigure: () => SZ,
-       pageRenderBackend: () => nZ.C,
-       rasterNametag: () => oZ.rasterNametag,
-       yoursOnly: () => JZ
+   42390: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => xh,
+       f: () => Xh,
+       h: () => th,
+       j: () => fh,
+       m: () => Wh,
+       n: () => Th,
+       q: () => nh,
+       u: () => oh,
+       w: () => Hh
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L45-L54` → after: `L71-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L71-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L71-L81) · [Before (L45-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L45-L54)

```diff
-     var aZ = QZ(4822),
-       sZ = QZ(39895),
-       GZ = QZ(42087),
-       pZ = QZ(42092),
-       yZ = QZ(6099),
-       rZ = QZ(6883);
-     var NZ = QZ(42100),
-       gZ = QZ(42102);
-     const IZ = 16,
-       CZ = 40;
+     class xh extends Error {
+       constructor(hh) {
+         super(`the join's code did not load: ${hh instanceof Error?hh.message:String(hh)}`, {
+           cause: hh
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === hh || void 0 === hh ? void 0 : hh.request
+       }
+     }
+     let Vh = null,
+       kh = null,
+       Oh = null;
+     const vh = [];
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L58-L73` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L85-L88) · [Before (L58-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L58-L73)

```diff
-       let {
-         canvas: QZ,
-         x: aZ,
-         width: sZ
-       } = ZZ;
-       if (0 === sZ || 0 === QZ.height) return null;
-       if (KZ ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === KZ) return null;
-       const GZ = KZ.canvas;
-       GZ.height = Math.min(QZ.height, fZ), GZ.width = Math.max(1, Math.round(sZ * GZ.height / QZ.height));
-       const pZ = KZ;
-       return pZ.imageSmoothingQuality = "high", pZ.drawImage(QZ, aZ, 0, sZ, QZ.height, 0, 0, GZ.width, GZ.height), {
-         cols: GZ.width,
-         rows: GZ.height,
-         pixels: pZ.getImageData(0, 0, GZ.width, GZ.height).data
+       try {
+         hh(bh)
+       } catch (Bh) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Bh)
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L96-L160` → after: `L92-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L92-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L92-L104) · [Before (L96-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L96-L160)

```diff
-     function SZ(ZZ, fZ, QZ, rZ) {
-       const KZ = sZ.j.openCharacter(ZZ, "player");
-       let oZ = !1,
-         nZ = !1,
-         JZ = null,
-         bZ = {
-           alpha: aZ.c.player.yaw,
-           beta: aZ.c.player.pitch
-         };
-       let AZ = null,
-         SZ = null,
-         LZ = !1;
-       const eZ = ZZ => fZ => {
-           const QZ = () => {
-             (0, GZ.d)((() => {
-               const aZ = KZ.lastShown();
- ... (49 more removed lines; see GitHub link above)
+     function nh() {
+       return Zh
+     }
+ 
+     function oh(hh) {
+       null === Zh ? vh.push(hh) : Rh(hh, Zh)
+     }
+ 
+     function Wh(hh) {
+       return Vh ??= Promise.all([Bh.e(102), Bh.e(139), Bh.e(227), Bh.e(106), Bh.e(265), Bh.e(308), Bh.e(166), Bh.e(291), Bh.e(136), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(113), Bh.e(290), Bh.e(170), Bh.e(269), Bh.e(60), Bh.e(127), Bh.e(349), Bh.e(335), Bh.e(322), Bh.e(3 … [truncated]
+         bh.loadAudio(hh), Zh = bh;
+         for (const hh of vh.splice(0)) Rh(hh, bh);
+         return bh
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L162-L208` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L106-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L106-L114) · [Before (L162-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L162-L208)

```diff
-         console.warn("[loading-character] a figure couldn't draw", ZZ)
-       })), {
-         resize: (ZZ, fZ) => {
-           const aZ = (0, pZ.k)(ZZ, fZ, window.devicePixelRatio, void 0, WZ),
-             sZ = null !== JZ && (JZ[0] !== aZ[0] || JZ[1] !== aZ[1]);
-           JZ = aZ, KZ.resize(ZZ, fZ, WZ), sZ && nZ && (nZ = !1, QZ(!1), MZ())
-         },
-         turn: (ZZ, fZ) => {
-           !oZ && KZ.isReady() && ((ZZ, fZ) => {
-             bZ = (0, yZ.j)(bZ, ZZ, fZ), KZ.setOrbit({
-               yaw: bZ.alpha,
-               pitch: bZ.beta
-             })
-           })(ZZ, fZ)
-         },
-         readHitMask: () => {
- ... (31 more removed lines; see GitHub link above)
+         throw Vh = null, hh
+       })), Vh
+     }
+     async function Th(hh, bh) {
+       try {
+         const Bh = await Wh(hh);
+         await Bh.loadClientGame(bh)
+       } catch (Bh) {
+         throw new xh(Bh)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L222-L225` → after: `L118-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L118-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/306.js#L118-L141) · [Before (L222-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/306.js#L222-L225)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
-       const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
-       return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
+     function Hh(hh, bh) {
+       kh = {
+         running: hh,
+         shell: bh
+       }
+     }
+ 
+     function th() {
+       return Oh
+     }
+     async function fh(hh) {
+       const bh = kh;
+       if ((null === bh || void 0 === bh ? void 0 : bh.running) !== hh) throw new Error("the core's session has ended");
+       const Bh = await Wh(bh.shell.audio).catch((hh => {
+         throw new xh(hh)
+       }));
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   44816: (ZZ, fZ, QZ) => {
+   44839: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       c: () => IZ
+       b: () => kh,
+       d: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L14` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L9-L10) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L8-L14)

```diff
-     var aZ = QZ(1621),
-       sZ = QZ(1247);
-     const GZ = "canvas gave no texture",
-       pZ = 8,
-       yZ = 5,
-       rZ = "canvasTextureLines",
-       NZ = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+     var xh = Bh(2653);
+     let Vh = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L16-L23` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L12-L13) · [Before (L16-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L16-L23)

```diff
-     function gZ(ZZ) {
-       try {
-         var fZ;
-         const QZ = Number(null !== (fZ = sessionStorage.getItem(rZ)) && void 0 !== fZ ? fZ : 0);
-         return QZ < ("preview" === ZZ ? yZ : pZ) && (sessionStorage.setItem(rZ, String(QZ + 1)), !0)
-       } catch {
-         return !1
-       }
+     function kh() {
+       Vh = !0
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L26-L40` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L16-L17) · [Before (L26-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L26-L40)

```diff
-     function IZ(ZZ) {
-       var fZ;
-       let QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.oR) || void 0 === fZ ? void 0 : fZ.call(ZZ);
-       for (; void 0 !== QZ;) {
-         var pZ, yZ;
-         const [, fZ, rZ, IZ, CZ, KZ] = null !== (pZ = NZ.exec(QZ)) && void 0 !== pZ ? pZ : [];
-         void 0 !== fZ && gZ(fZ) && (0, aZ.logClientLineFromEveryPage)(GZ, {
-           ...(0, sZ.d)(),
-           canvas: fZ,
-           what: rZ,
-           why: IZ,
-           frames: CZ,
-           ms: KZ
-         }), QZ = null === ZZ || void 0 === ZZ || null === (yZ = ZZ.oR) || void 0 === yZ ? void 0 : yZ.call(ZZ)
-       }
+     function Oh() {
+       Vh && (Vh = !1, (0, xh.e)())
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L43` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L20) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L43)

```diff
-   44805: (ZZ, fZ, QZ) => {
+   42727: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L45-L46` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L22-L24) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L45-L46)

```diff
-       d: () => pZ,
-       e: () => GZ
+       c: () => kh,
+       e: () => Oh,
+       g: () => vh
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L48-L49` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L26-L27) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L48-L49)

```diff
-     var aZ = QZ(3085),
-       sZ = QZ(164);
+     let xh = !1;
+     const Vh = [];
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L51-L52` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L29-L30) · [Before (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L51-L52)

```diff
-     function GZ(ZZ, fZ) {
-       return null !== ZZ.gameSource && (0, aZ.o)(fZ, ZZ.gameSource)
+     function kh() {
+       return xh
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L55-L58` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L33-L41) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L55-L58)

```diff
-     function pZ(ZZ, fZ) {
-       if (null === ZZ.gameSource || "" === ZZ.gameSource || null === fZ) return !0;
-       const QZ = (0, sZ.l)(fZ) ? (0, sZ.v)(fZ) : null;
-       return null !== QZ && GZ(ZZ, QZ)
+     function Oh(hh) {
+       if (xh === hh) return !1;
+       xh = hh;
+       for (const bh of Vh) bh();
+       return !0
+     }
+ 
+     function vh(hh) {
+       Vh.push(hh)
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L61` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L44) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L61)

```diff
-   44735: (ZZ, fZ, QZ) => {
+   44836: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L63` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L46-L48) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L63)

```diff
-       c: () => NZ
+       d: () => Oh,
+       g: () => kh,
+       h: () => vh
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L65` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L50-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L50-L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L65)

```diff
-     var aZ = QZ(461);
+     var xh = Bh(44382),
+       Vh = Bh(42390);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+       glBufferWrites: !0,
+       glBufferBytes: !0,
+       glTextureUploads: !0,
+       glTextureBytes: !0,
+       glPrograms: !0,
+       glTextureBinds: !0
+     }));
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L67-L87` → after: `L67-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L67-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L67-L96) · [Before (L67-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L67-L87)

```diff
-     function sZ(ZZ, fZ) {
-       const {
-         width: QZ,
-         height: aZ
-       } = ZZ, sZ = 32 - Math.clz32(Math.max(QZ, aZ)), pZ = Array.from({
-         length: sZ
-       }, ((ZZ, fZ) => [Math.max(QZ >> fZ, 1), Math.max(aZ >> fZ, 1)])), yZ = new Uint8Array(pZ.reduce(((ZZ, fZ) => {
-         let [QZ, aZ] = fZ;
-         return ZZ + QZ * aZ * 4
-       }), 0));
-       let rZ = ZZ.pixels,
-         NZ = pZ[0],
-         gZ = 0;
-       for (const [IZ, CZ] of pZ.entries()) {
-         const ZZ = yZ.subarray(gZ, gZ + CZ[0] * CZ[1] * 4);
-         0 !== IZ || fZ ? GZ(rZ, NZ, ZZ, CZ, fZ) : ZZ.set(rZ), rZ = ZZ, NZ = CZ, gZ += ZZ.length
- ... (5 more removed lines; see GitHub link above)
+     function kh(hh) {
+       if (hh.queries.drawCensus() < xh.qb.BYTES) return null;
+       const bh = hh.memoryData(hh.scratch(), xh.qb.BYTES, 4, "the draw census");
+       return null === bh ? null : {
+         terrainOpaque: xh.qb.terrainOpaque(bh, 0),
+         terrainTransparent: xh.qb.terrainTransparent(bh, 0),
+         terrainPack: xh.qb.terrainPack(bh, 0),
+         earthSky: xh.qb.earthSky(bh, 0),
+         skyMeshes: xh.qb.skyMeshes(bh, 0),
+         regular: xh.qb.regular(bh, 0),
+         thin: xh.qb.thin(bh, 0),
+         line: xh.qb.line(bh, 0),
+         text: xh.qb.text(bh, 0),
+         particles: xh.qb.particles(bh, 0),
+         terrainParts: xh.qb.terrainParts(bh, 0),
+         terrainCompiling: xh.qb.terrainCompiling(bh, 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L91-L194` → after: `L100-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L100-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L100-L112) · [Before (L91-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L91-L194)

```diff
-     function GZ(ZZ, fZ, QZ, aZ, sZ) {
-       let [GZ, pZ] = fZ, [yZ, rZ] = aZ;
-       const NZ = new Float64Array(7),
-         gZ = (fZ, QZ, aZ, sZ) => {
-           NZ.fill(0);
-           for (let pZ = QZ; pZ < sZ; pZ++)
-             for (let QZ = fZ; QZ < aZ; QZ++) {
-               const fZ = 4 * (pZ * GZ + QZ),
-                 aZ = ZZ[fZ + 3];
-               NZ[3] += aZ;
-               for (let QZ = 0; QZ < 3; QZ++) NZ[QZ] += ZZ[fZ + QZ] * aZ, NZ[4 + QZ] += ZZ[fZ + QZ]
-             }
-         },
-         IZ = (ZZ, fZ, QZ) => Math.floor(Math.max(ZZ, 0) * QZ / fZ),
-         CZ = (ZZ, fZ, QZ) => Math.min(Math.ceil((Math.min(ZZ, fZ - 1) + 1) * QZ / fZ), QZ);
-       for (let KZ = 0, vZ = 0; KZ < rZ; KZ++) {
- ... (88 more removed lines; see GitHub link above)
+     function Oh(hh) {
+       const {
+         terrainOpaque: bh,
+         terrainTransparent: Bh,
+         earthSky: xh,
+         skyMeshes: Vh,
+         regular: kh,
+         thin: Oh,
+         line: vh,
+         text: Zh,
+         particles: Rh
+       } = hh;
+       return bh + Bh + xh + Vh + kh + Oh + vh + Zh + Rh
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L209-L259` → after: `L115-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L115-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L115-L119) · [Before (L209-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L209-L259)

```diff
-     function gZ(ZZ, fZ) {
-       const QZ = ZZ;
-       return {
-         lastKillAt: "number" === typeof(null === QZ || void 0 === QZ ? void 0 : QZ.lastKillAt) && Number.isFinite(QZ.lastKillAt) && QZ.lastKillAt <= fZ ? QZ.lastKillAt : null,
-         restoresAt: Array.isArray(null === QZ || void 0 === QZ ? void 0 : QZ.restoresAt) ? QZ.restoresAt.filter((ZZ => "number" === typeof ZZ && ZZ > fZ - 864e5 && ZZ <= fZ)) : []
-       }
-     }
-     const IZ = new class {
-       constructor(ZZ) {
-         this.deps = ZZ, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack … [truncated]
-       }
-       beforeFrame(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
-           aZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this.enabled ??= this.deps.on();
-         let sZ = null;
- ... (35 more removed lines; see GitHub link above)
+     function vh() {
+       const hh = (0, Vh.h)();
+       return !0 === (null === hh || void 0 === hh ? void 0 : hh.isCoreRunning) ? function(hh) {
+         const bh = kh(hh);
+         if (null === bh) return [];
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L261-L304` → after: `L121-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L121-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L121-L149) · [Before (L261-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L261-L304)

```diff
-           unshown: QZ
-         } = this;
-         if (null !== QZ && null === this.due) {
-           const aZ = this.deps.drewAt();
-           null !== aZ && aZ > QZ.since ? this.unshown = null : fZ && !this.deps.pageHidden() && null !== this.gameFrameAt && (QZ.shownMs += Math.min(Math.max(0, ZZ - this.gameFrameAt), 1e3), QZ.shownMs >= 2e4 && (this.due = "unshown"))
-         }
-         const aZ = this.due;
-         return null === aZ || null !== this.fellBack ? null : (this.fellBack = aZ, this.unshown = null, aZ)
-       }
-       lost(ZZ, fZ) {
-         var QZ, sZ;
-         this.lossCount++;
-         const GZ = !0 === this.enabled && !0 === (null === ZZ || void 0 === ZZ || null === (QZ = (sZ = ZZ).kR) || void 0 === QZ ? void 0 : QZ.call(sZ));
-         var pZ;
-         (this.frameHidden && this.noteKill(GZ), GZ) ? (this.restoredCount++, this.unshown = {
-           since: null !== (pZ = this.frameAt) && void 0 !== pZ ? pZ : 0,
- ... (28 more removed lines; see GitHub link above)
+           terrainOpaque: Bh,
+           terrainTransparent: xh,
+           terrainPack: Vh,
+           earthSky: vh,
+           skyMeshes: Zh,
+           regular: Rh,
+           thin: nh,
+           line: oh,
+           text: Wh,
+           particles: Th
+         } = bh;
+         return [{
+           label: "Drawn",
+           value: `${Oh(bh)}`
+         }, {
+           label: "Terrain",
+ ... (13 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L306` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L151) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L306)

```diff
-   44733: (ZZ, fZ, QZ) => {
+   44801: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L312` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L155) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L312)

```diff
-       j: () => oZ
+       l: () => Th
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L314-L342` → after: `L157-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L157-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L157-L165) · [Before (L314-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L314-L342)

```diff
-     var aZ = QZ(3420),
-       sZ = QZ(1770),
-       GZ = QZ(42451),
-       pZ = QZ(42505),
-       yZ = QZ(42499),
-       rZ = QZ(44735),
-       NZ = QZ(44739);
-     const gZ = 396,
-       IZ = 1,
-       CZ = 2,
-       KZ = 3,
-       vZ = 1,
-       uZ = 2,
-       qZ = {
-         Glb: 1,
-         LifeformAtlas: 2,
- ... (13 more removed lines; see GitHub link above)
+     var xh = Bh(2662),
+       Vh = Bh(13467),
+       kh = Bh(1587),
+       Oh = Bh(44411),
+       vh = Bh(44810),
+       Zh = Bh(44414),
+       Rh = Bh(44431);
+     const nh = new kh.b;
+     let oh = !1;
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L344-L487` → after: `L167-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L167-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L167-L177) · [Before (L344-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L344-L487)

```diff
-     function oZ(ZZ) {
-       (0, pZ.h)().catch((() => {}));
-       let fZ = null;
-       return {
-         glbUrl: ZZ,
-         lifeformAtlasUrl: async ZZ => (await (0, pZ.h)()).lifeformAtlasUrl(ZZ),
-         armourAtlasUrl: async () => (await QZ.e(9).then((() => QZ(40079)))).armourAtlasUrl,
-         capeUrl: async ZZ => (await (0, pZ.h)()).capeUrl(ZZ),
-         attachmentImageUrl: async ZZ => (await (0, pZ.h)()).attachmentImageUrl(ZZ),
-         blockImageUrl: async ZZ => (await (0, pZ.h)()).blockImageUrl(ZZ),
-         groupAtlasUrl: async ZZ => (await (0, pZ.h)()).groupAtlasUrl(ZZ),
-         particleTextureUrl: async ZZ => (await (0, pZ.h)()).particleTextureUrl(ZZ),
-         particleItemUrl: async ZZ => (fZ ??= QZ.e(52).then((() => QZ(55994))).catch((ZZ => {
-           throw fZ = null, ZZ
-         })), (await fZ).particleItemUrl(ZZ))
-       }
- ... (128 more removed lines; see GitHub link above)
+     function Wh() {
+       oh || (oh = !0, (0, Rh.f)(Oh.k, (hh => {
+         var bh, Bh;
+         const xh = (0, Zh.c)(Oh.k, hh);
+         if (!(0, Zh.b)(xh)) return;
+         const kh = xh;
+         (0, Vh.h)(kh.WB, vh.c) && Th(kh.TB, {
+           icon: kh.tB,
+           level: kh.XB,
+           displayName: null !== (bh = kh.HB) && void 0 !== bh ? bh : null,
+           durationMs: null !== (Bh = kh.fB) && void 0 !== Bh ? Bh : null
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L489-L568` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L179-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L179-L188) · [Before (L489-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L489-L568)

```diff
-       }
-       tryLater(ZZ, fZ, QZ) {
-         if (QZ >= hZ.length || WZ.includes(fZ) || ZZ.kind === qZ.Particle) return;
-         const aZ = JZ(ZZ),
-           sZ = setTimeout((() => {
-             this.loadKey(ZZ).then((fZ => {
-               var QZ;
-               this.late.get(aZ) === GZ ? (this.late.delete(aZ), this.answerLoaded(ZZ, fZ), null === (QZ = this.onLateAnswer) || void 0 === QZ || QZ.call(this)) : this.release(fZ.id)
-             }), (fZ => {
-               this.late.get(aZ) === GZ && (this.late.delete(aZ), this.tryLater(ZZ, AZ(fZ), QZ + 1))
-             }))
-           }), hZ[QZ]),
-           GZ = {
-             key: ZZ,
-             timer: sZ
-           };
- ... (64 more removed lines; see GitHub link above)
+       })), (0, Rh.f)(Oh.P, (hh => {
+         const bh = (0, Zh.c)(Oh.P, hh);
+         if (!(0, Zh.b)(bh)) return;
+         const Bh = bh;
+         (0, Vh.h)(Bh.WB, vh.c) && xh.d.remove(Bh.TB)
+       })), (0, Rh.d)((() => {
+         xh.d.clear()
+       })), (0, Vh.s)((() => {
+         xh.d.clear()
+       })))
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L572-L595` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L192-L194) · [Before (L572-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L572-L595)

```diff
-       if (null === ZZ) throw new bZ(GZ.d.NoUrl, `no URL for image ${JZ(fZ)}`);
-       return ZZ
-     }
-     class bZ extends Error {
-       constructor(ZZ, fZ) {
-         super(`${fZ} is missing`), this.status = ZZ, this.name = "MissingImageError"
-       }
-     }
- 
-     function AZ(ZZ) {
-       if (ZZ instanceof bZ) return ZZ.status;
-       const fZ = !(ZZ instanceof NZ.c);
-       if (fZ && !(0, sZ.i)(ZZ)) return GZ.d.Other;
-       if (!fZ && "decode" === ZZ.stage) return GZ.d.Decode;
-       const QZ = fZ ? null : ZZ.cause;
-       return QZ instanceof aZ.e ? QZ.retryable ? GZ.d.HttpServer : GZ.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? GZ.d.Offline : fZ ? GZ.d.gC : QZ instanceof aZ.j ? GZ.d.Stalled : GZ.d.Fetch
- ... (8 more removed lines; see GitHub link above)
+       xh.d.update(hh, bh), nh.forEach((bh => {
+         bh(hh)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L597-L609` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L196-L198) · [Before (L597-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L597-L609)

```diff
-     const LZ = 1179937895,
-       eZ = 1313821514,
-       MZ = 5130562;
- 
-     function XZ(ZZ) {
-       var fZ;
-       const QZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
-       if (ZZ.byteLength < 20 || QZ.getUint32(0, !0) !== LZ || QZ.getUint32(16, !0) !== eZ) return [];
-       let aZ, sZ = 20 + QZ.getUint32(12, !0);
-       try {
-         aZ = JSON.parse((new TextDecoder).decode(ZZ.subarray(20, sZ)))
-       } catch {
-         return []
+     const Hh = {
+       localEffectUpdated: {
+         watch: hh => nh.add(hh)
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L625` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L202) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L625)

```diff
-   44660: (ZZ, fZ, QZ) => {
+   44816: (hh, bh, Bh) => {
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L629-L692` → after: `L206-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L206-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L206-L239) · [Before (L629-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L629-L692)

```diff
-     var aZ = QZ(1267),
-       sZ = QZ(1024),
-       GZ = QZ(1018),
-       pZ = QZ(42544);
-     const yZ = new class {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-         this.report = ZZ, this.now = fZ, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
-       }
-       setGameInView(ZZ) {
-         this.gameInView = ZZ
-       }
-       watch(ZZ, fZ) {
-         this.watched.has(ZZ) || (this.watched.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
-           this.watched.has(ZZ) && this.lost(fZ())
-         })), ZZ.addEventListener("webglcontextrestored", (() => {
- ... (48 more removed lines; see GitHub link above)
+     var xh = Bh(8393),
+       Vh = Bh(8389),
+       kh = Bh(44417),
+       Oh = Bh(44431);
+     const vh = new Set(xh.$),
+       Zh = xh.$.map((hh => (new TextEncoder).encode(hh))),
+       Rh = new Map;
+ 
+     function nh(hh, bh) {
+       var Bh;
+       return null === (Bh = Rh.get(hh)) || void 0 === Bh ? void 0 : Bh[bh]
+     }(0, Oh.f)(xh.Mc.NewOtherEntitySettings, (hh => {
+       hh.payloadKind === Vh.Bc.Msgpack && Zh.some((bh => function(hh, bh) {
+         const Bh = bh[0];
+         for (let xh = hh.indexOf(Bh); - 1 !== xh && xh + bh.length <= hh.length; xh = hh.indexOf(Bh, xh + 1)) {
+           let Bh = 1;
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L695` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L242) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L695)

```diff
-   44795: (ZZ, fZ, QZ) => {
+   44810: (hh, bh, Bh) => {
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L697-L700` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L244) · [Before (L697-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L697-L700)

```diff
-       c: () => gZ,
-       e: () => GZ,
-       g: () => IZ,
-       i: () => pZ
+       c: () => Vh
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L702-L703` → after: `L246-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L246-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L246-L263) · [Before (L702-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L702-L703)

```diff
-     var aZ = QZ(44733),
-       sZ = QZ(42505);
+     var xh = Bh(42390);
+ 
+     function Vh(hh) {
+       const bh = (0, xh.h)();
+       return null !== bh && String(hh) === String(bh.api.localId)
+     }
+   },
+   44799: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Wh,
+       f: () => Zh,
+       h: () => nh
+     });
+     var xh = Bh(2647),
+       Vh = Bh(1587),
+       kh = Bh(44411),
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L706-L709` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L266) · [Before (L706-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L706-L709)

```diff
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+         this.members = new Map
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L711-L728` → after: `L268-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L268-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L268-L287) · [Before (L711-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L711-L728)

```diff
-       setPageFiles(ZZ) {
-         this.change((() => {
-           this.page = ZZ
-         }))
-       }
-       setSessionFiles(ZZ) {
-         const fZ = void 0 !== this.session && void 0 === ZZ;
-         if (this.change((() => {
-             this.session = ZZ
-           })), fZ)
-           for (const QZ of [...this.pageListeners]) QZ()
-       }
-       showsPage() {
-         return void 0 === this.session
-       }
-       onPageShown(ZZ) {
- ... (2 more removed lines; see GitHub link above)
+       apply(hh) {
+         const bh = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const xh of hh.WO) {
+           let hh = this.members.get(xh.HO);
+           if (hh || (hh = {
+               name: null,
+               settings: {}
+             }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
+             const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
+             Object.assign(hh.settings, Bh);
+             for (const bh of xh.XO) delete hh.settings[bh], Bh[bh] = void 0;
+             bh.settingChanges.push({
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L730-L741` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L289-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L289-L295) · [Before (L730-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L730-L741)

```diff
-       }
-       setFollower(ZZ) {
-         this.follower = ZZ, this.startFollower()
-       }
-       wanted() {
-         this.isWanted = !0;
-         for (const ZZ of [...this.wantedListeners]) ZZ();
-         this.startFollower()
-       }
-       onWanted(ZZ) {
-         return this.wantedListeners.add(ZZ), () => {
-           this.wantedListeners.delete(ZZ)
+         for (const xh of hh.KO) {
+           const hh = this.members.get(xh);
+           var Bh;
+           if (hh) this.members.delete(xh), bh.removed.push({
+             playerId: xh,
+             name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
+           })
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L744-L747` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L299-L300) · [Before (L744-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L744-L747)

```diff
-       onChange(ZZ) {
-         return this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         }
+       has(hh) {
+         return this.members.has(hh)
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L749-L753` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L302-L303) · [Before (L749-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L749-L753)

```diff
-       startFollower() {
-         const ZZ = this.follower;
-         this.isWanted && null !== ZZ && (this.follower = null, ZZ((() => {
-           this.follower = ZZ
-         })))
+       ids() {
+         return [...this.members.keys()]
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L755-L758` → after: `L305-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L305-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L305-L307) · [Before (L755-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L755-L758)

```diff
-       change(ZZ) {
-         const fZ = this.current;
-         if (ZZ(), this.current !== fZ)
-           for (const QZ of this.listeners) QZ()
+       getName(hh) {
+         var bh, Bh;
+         return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L760-L778` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L309-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L309-L311) · [Before (L760-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L760-L778)

```diff
-     };
- 
-     function pZ(ZZ, fZ) {
-       return {
-         ...ZZ,
-         armourAtlasUrl: () => {
-           var QZ, aZ;
-           return null !== (QZ = null === (aZ = fZ()) || void 0 === aZ ? void 0 : aZ.armourAtlasUrl()) && void 0 !== QZ ? QZ : ZZ.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.LIFEFORM_ATLAS_PATHS[QZ]), (() => ZZ.lifeformAtlasUrl(QZ))),
-         groupAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.GROUP_ATLAS_PATHS[QZ]), (() => ZZ.groupAtlasUrl(QZ))),
-         particleItemUrl: aZ => NZ(fZ(), (async () => {
-           const ZZ = await QZ.e(52).then((() => QZ(55994))).catch((() => null));
-           return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.particleItemSprite(aZ)) || null
-         }), (() => ZZ.particleItemUrl(aZ))),
-         blockImageUrl: QZ => NZ(fZ(), (async () => {
- ... (3 more removed lines; see GitHub link above)
+       getSettings(hh) {
+         var bh;
+         return null === (bh = this.members.get(hh)) || void 0 === bh ? void 0 : bh.settings
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L780-L787` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L313) · [Before (L780-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L780-L787)

```diff
-     }
- 
-     function yZ() {
-       return (0, sZ.h)().catch((() => null))
-     }
- 
-     function rZ(ZZ, fZ, QZ) {
-       return NZ(ZZ, (async () => {
+       getSetting(hh, bh) {
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L789-L799` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L315) · [Before (L789-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L789-L799)

```diff
-         const QZ = await yZ(),
-           aZ = null === QZ ? null : fZ(QZ),
-           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.slice(aZ.lastIndexOf("/") + 1)) && void 0 !== ZZ ? ZZ : null;
-         return "Player_Atlas" === sZ ? null : sZ
-       }), QZ)
-     }
-     async function NZ(ZZ, fZ, QZ) {
-       if (null !== ZZ) {
-         const QZ = await fZ(),
-           aZ = null === QZ ? null : ZZ.textureUrl(QZ);
-         if (null !== aZ) return aZ
+         return null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.settings[bh]
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L801-L836` → after: `L317-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L317-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L317-L321) · [Before (L801-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L801-L836)

```diff
-       return QZ()
-     }
-     const gZ = 0;
- 
-     function IZ(ZZ) {
-       const fZ = [aZ.e.ArmourAtlas, aZ.e.LifeformAtlas, aZ.e.GroupAtlas, aZ.e.BlockImage, aZ.e.Particle];
-       ZZ.reload(fZ, (ZZ => {
-         switch (ZZ.kind) {
-           case aZ.e.Particle:
-             return ZZ.index === aZ.h.Item;
-           case aZ.e.LifeformAtlas:
-             return ZZ.word !== gZ;
-           default:
-             return !0
-         }
-       }))
- ... (20 more removed lines; see GitHub link above)
+       clear() {
+         this.members.clear()
+       }
+     };
+     let Rh = {};
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L839-L841` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L324) · [Before (L839-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L839-L841)

```diff
-       rZ((() => {
-         window.location.replace(ZZ(window.location.href))
-       }))
+       return Rh[hh]
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L845-L852` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L329) · [Before (L845-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L845-L852)

```diff
-       Promise.resolve().then((() => QZ(128))).then((fZ => {
-         let {
-           currentUrl: QZ
-         } = fZ;
-         pZ((() => QZ.mergeSearchParamsInto(ZZ)))
-       }), (() => {
-         pZ((() => ZZ))
-       }))
+       return oh.add(hh)
```

#### 42. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L856-L863` → after: `L333-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L333-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L333-L358) · [Before (L856-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L856-L863)

```diff
-       null !== window.onbeforeunload ? Promise.resolve().then((() => QZ(2333))).then((fZ => {
-         let {
-           prepareForUnloadWithoutConfirmation: QZ
-         } = fZ;
-         try {
-           QZ()
-         } catch (aZ) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", aZ), window.onbeforeunload = null
+       oh.callEach(hh, "a roster listener")
+     }(0, vh.f)(kh.bb, (hh => {
+       const bh = (0, Oh.c)(kh.bb, hh);
+       if (void 0 === bh) return;
+       const Bh = bh.WO.some((hh => {
+           let {
+             HO: bh,
+             tO: Bh
+           } = hh;
+           return null !== Bh && Zh.has(bh) && Zh.getName(bh) !== Bh
+         })),
+         {
+           added: Vh,
+           removed: vh,
+           settingChanges: Rh
+         } = Zh.apply(bh),
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L865-L869` → after: `L360-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L360-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L360-L393) · [Before (L865-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L865-L869)

```diff
-         ZZ()
-       }), (() => {
-         window.onbeforeunload = null, ZZ()
-       })) : ZZ()
-     }
+         xh.e.replaceAll(hh)
+       }(), Th({
+         kind: "roster",
+         members: oh,
+         settings: nh
+       })
+     })), (0, vh.f)(kh.N, (hh => {
+       const bh = (0, Oh.c)(kh.N, hh);
+       if (void 0 !== bh) {
+         for (const {
+             ZV: hh,
+             RV: Bh,
+             nV: xh
+           }
+           of bh) Rh[hh] = {
+           ...Rh[hh],
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L871` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L395) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L871)

```diff
-   42087: (ZZ, fZ, QZ) => {
+   44833: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L877-L884` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L398-L400) · [Before (L877-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L877-L884)

```diff
-       h: () => oZ,
-       i: () => XZ,
-       j: () => WZ,
-       m: () => JZ,
-       q: () => bZ,
-       r: () => nZ,
-       u: () => EZ,
-       y: () => SZ
+       e: () => Xh,
+       g: () => ah,
+       j: () => Nh
```

#### 46. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L886-L924` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L402-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L402-L413) · [Before (L886-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L886-L924)

```diff
-     var aZ = QZ(7599);
-     const sZ = 30,
-       GZ = 4,
-       pZ = 10,
-       yZ = 5,
-       rZ = 3;
-     let NZ = 0,
-       gZ = [],
-       IZ = !1,
-       CZ = !1,
-       KZ = null,
-       vZ = !1,
-       uZ = Number.NEGATIVE_INFINITY,
-       qZ = [],
-       zZ = [],
-       hZ = [];
- ... (23 more removed lines; see GitHub link above)
+     var xh = Bh(1535),
+       Vh = Bh(402),
+       kh = Bh(87),
+       Oh = Bh(8393),
+       vh = Bh(44382),
+       Zh = Bh(44404),
+       Rh = Bh(42390),
+       nh = Bh(44816),
+       oh = Bh(44810),
+       Wh = Bh(44799),
+       Th = Bh(44414),
+       Hh = Bh(44431);
```

#### 47. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L927-L931` → after: `L416-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L416-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L416-L433) · [Before (L927-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L927-L931)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
-     }
- 
-     function cZ() {
-       return KZ
+       let {
+         deadEId: bh,
+         killerEId: Bh,
+         killerLifeformType: xh,
+         withItem: Vh,
+         killstreak: kh
+       } = hh;
+       return {
+         killer: lh({
+           eId: Bh,
+           lifeformType: xh
+         }),
+         victim: lh({
+           eId: bh
+         }),
+         withItem: Vh,
+ ... (2 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L935-L939` → after: `L437-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L437-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L437-L447) · [Before (L935-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L935-L939)

```diff
-       vZ = ZZ
-     }
- 
-     function AZ() {
-       return vZ
+       let {
+         killer: bh,
+         victim: Bh,
+         withItem: xh
+       } = hh;
+       return {
+         killer: lh(bh),
+         victim: lh(Bh),
+         withItem: xh,
+         killstreak: 0
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L943` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L451) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L943)

```diff
-       IZ = ZZ
+       Qh && ph((() => "killed" === hh.kind ? th(hh.body) : fh(hh.body)))
```

#### 50. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L946-L947` → after: `L456-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L456-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L456-L458) · [Before (L946-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L946-L947)

```diff
-     function SZ() {
-       return NZ > 0
+     function wh(hh, bh) {
+       var Bh;
+       return Wh.f.has(hh) ? null === (Bh = Wh.f.getSettings(hh)) || void 0 === Bh ? void 0 : Bh[bh] : (0, nh.d)(hh, bh)
```

#### 51. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L951-L955` → after: `L462-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L462-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L462-L497) · [Before (L951-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L951-L955)

```diff
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+       var bh, Bh, Oh, vh, nh;
+       let {
+         eId: Th,
+         name: Hh,
+         colour: th,
+         lifeformType: fh
+       } = hh;
+       if (void 0 === Th || null === Th || "" === Th) {
+         const hh = Hh || null;
+         return {
+           id: null,
+           shownName: hh,
+           lifeformType: null === hh && null !== fh && void 0 !== fh ? fh : null,
+           colour: th || null,
+           local: !1,
+           realName: null
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L961-L965` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L507) · [Before (L961-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L961-L965)

```diff
-       return ZZ.costAware
-     }
- 
-     function MZ() {
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       null === Yh ? (ih.length === Ch && ih.shift(), ih.push(hh)) : Yh(hh())
```

#### 53. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L969-L979` → after: `L511-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L511-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L511-L558) · [Before (L969-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L969-L979)

```diff
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
-     }
- 
-     function dZ(ZZ) {
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+       Lh || (Lh = !0, (0, Hh.f)(Oh.Mc.PlayerKilled, (hh => {
+         const bh = (0, Th.f)(hh);
+         (0, Th.b)(bh) && ph((() => th(bh)))
+       })), (0, Hh.f)(Oh.Mc.CustomKillfeed, (hh => {
+         const bh = (0, Th.f)(hh);
+         (0, Th.b)(bh) && (0, Th.b)(bh.killer) && (0, Th.b)(bh.victim) && ph((() => fh(bh)))
+       })), (0, Hh.d)((() => {
+         ih = []
+       })))
+     }
+     const Ih = Object.freeze([0, 0, 0]),
+       Jh = [0, 0, 0],
+       Sh = [0, 0, 0],
+       ah = {
+         kill: {
+           watch(hh) {
+ ... (32 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L981` → after: `L560-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L560-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L560-L568) · [Before (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L981)

```diff
-     }
+   },
+   41996: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       c: () => Vh,
+       f: () => kh
+     });
+     const xh = 1024,
+       Vh = 1024 * xh;
```

#### 55. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L984-L993` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L571) · [Before (L984-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L984-L993)

```diff
-       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
-       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
-       if (0 === qZ.length) return;
-       const fZ = qZ;
-       qZ = [];
-       for (const aZ of fZ) try {
-         aZ()
-       } catch (QZ) {
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
-       }
+       return (hh / Vh).toFixed(1)
```

#### 56. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L996` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L574) · [Before (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L996)

```diff
-   44799: (ZZ, fZ, QZ) => {
+   44824: (hh, bh, Bh) => {
```

#### 57. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L998` → after: `L576-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L576-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L576-L578) · [Before (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L998)

```diff
-       e: () => GZ
+       d: () => vh,
+       e: () => Vh,
+       i: () => Oh
```

#### 58. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1000-L1020` → after: `L580-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L580-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L580-L616) · [Before (L1000-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L1000-L1020)

```diff
-     var aZ = QZ(44805),
-       sZ = QZ(44795);
-     const GZ = new class {
-       constructor(ZZ) {
-         this.pack = ZZ, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ZZ.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(ZZ) {
-         if (void 0 === ZZ && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const fZ = this.inGame();
-         if (this.game = ZZ, this.update(), this.inGame() !== fZ)
-           for (const QZ of this.gameListeners) QZ()
-       }
-       inGame() {
- ... (5 more removed lines; see GitHub link above)
+     var xh = Bh(44587);
+     const Vh = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let kh = 0;
+ 
+     function Oh() {
+       kh++
+     }
+     class vh {
+       constructor() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => kh;
+         this.menus = hh, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = hh()
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1023-L1040` → after: `L619-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L619-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L619-L632) · [Before (L1023-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L1023-L1040)

```diff
-       unwantedLeave(ZZ) {
-         ZZ && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
-       }
-       rejoinHold() {
-         return this.hold
-       }
-       releaseHold(ZZ) {
-         null !== ZZ && ZZ === this.hold && this.release()
-       }
-       release() {
-         if (null === this.hold) return;
-         const ZZ = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, ZZ && this.setGame(void 0)
-       }
- ... (2 more removed lines; see GitHub link above)
+       listen() {
+         const hh = hh => {
+             this.blurred(hh.timeStamp)
+           },
+           bh = hh => {
+             this.focused(hh.timeStamp)
+           };
+         window.addEventListener("blur", hh), window.addEventListener("focus", bh);
+         const Bh = (0, xh.C)(((hh, bh) => {
+           this.lockChanged(hh, (0, xh.f)(), bh)
+         }));
+         this.unlisten = () => {
+           window.removeEventListener("blur", hh), window.removeEventListener("focus", bh), Bh()
+         }
```
