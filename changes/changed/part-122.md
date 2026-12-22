# Changed — Bundle Modifications Report (Part 122 / 139)

- **Updated at**: `2026-12-23T03:01 JST`
- **Part**: `122 / 139` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 121](part-121.md) · [Part 123 →](part-123.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (149 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043) · [Before (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043)

```diff
-         (0, tm.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = mk, "stopped_error" === kk && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(kk, mk))
+         (0, hL.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = LF, "stopped_error" === FF && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(FF, LF))
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2046` → after: `L2046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2046) · [Before (L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2046)

```diff
-         this.videoStatus = kk, (0, tm.q)(kk) || (0, bm.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Bm.p)(kk, mk)
+         this.videoStatus = FF, (0, hL.p)(FF) || (0, mL.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, zL.m)(FF, LF)
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2051` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2051) · [Before (L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2051)

```diff
-         console.warn(`Session replay stats: ${mk} fps encoded, ${kk.encodeWidth}x${kk.encodeHeight} ${kk.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${LF} fps encoded, ${FF.encodeWidth}x${FF.encodeHeight} ${FF.hardwareAcceleration}`)
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2054` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2054) · [Before (L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2054)

```diff
-         (0, tm.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
+         (0, hL.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2071` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2071) · [Before (L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2071)

```diff
-     const Fm = 3 * Dk.b / 4,
+     const jL = 3 * nF.c / 4,
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2077) · [Before (L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2077)

```diff
-     var rm = Gk(42843);
+     var xL = yF(42930);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2080` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2080) · [Before (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2080)

```diff
-         maxBytes: Ik.m
+         maxBytes: fF.i
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2099` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2099) · [Before (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2099)

```diff
-         const ck = Gk.byteLength <= sm.maxBytes ? Gk : Qk;
+         const UF = yF.byteLength <= TL.maxBytes ? yF : EF;
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2109` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2109) · [Before (L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2109)

```diff
-         if (this.stopped || null === Gk || Gk.atMs <= (null !== (kk = null === (mk = this.queued) || void 0 === mk ? void 0 : mk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
+         if (this.stopped || null === yF || yF.atMs <= (null !== (FF = null === (LF = this.queued) || void 0 === LF ? void 0 : LF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139) · [Before (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139)

```diff
-         if (this.stopped || null === hk || hk.atMs <= (null !== (kk = null === (mk = this.manifest.contents.still) || void 0 === mk ? void 0 : mk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
+         if (this.stopped || null === VF || VF.atMs <= (null !== (FF = null === (LF = this.manifest.contents.still) || void 0 === LF ? void 0 : LF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2142` → after: `L2142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2142) · [Before (L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2142)

```diff
-         const xk = null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.sequence) && void 0 !== Qk ? Qk : this.nextSequence,
+         const ZF = null !== (EF = null === UF || void 0 === UF ? void 0 : UF.sequence) && void 0 !== EF ? EF : this.nextSequence,
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2154) · [Before (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2154)

```diff
-         }, mk, kG, this.keepalive)) && void 0 !== Gk ? Gk : null;
+         }, LF, iL, this.keepalive)) && void 0 !== yF ? yF : null;
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2173-L2178` → after: `L2173-L2178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2173-L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2173-L2178) · [Before (L2173-L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2173-L2178)

```diff
-     var GG = Gk(7254),
-       QG = Gk(42847),
-       hG = Gk(42850),
-       cG = Gk(42862),
-       xG = Gk(9653),
-       HG = Gk(9655);
+     var Fy = yF(7251),
+       Ly = yF(42939),
+       yy = yF(42947),
+       Ey = yF(42967),
+       Vy = yF(9582),
+       Uy = yF(9586);
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2185) · [Before (L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2185)

```diff
-         this.writer = new xG.d((0, vk.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new Vy.b((0, XF.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2189-L2190` → after: `L2189-L2190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2189-L2190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2189-L2190) · [Before (L2189-L2190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2189-L2190)

```diff
-           const Hk = (0, HG.h)(kk);
-           ck || !Gk ? this.writer.writeKey(JG(xk), Hk, mk, Qk, hk) : 0 !== Hk && null === (0, HG.k)(kk) && this.writer.writeKey(JG(xk), 0, mk, Qk, hk)
+           const pF = (0, Uy.e)(FF);
+           UF || !yF ? this.writer.writeKey(Zy(ZF), pF, LF, EF, VF) : 0 !== pF && null === (0, Uy.i)(FF) && this.writer.writeKey(Zy(ZF), 0, LF, EF, VF)
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2195-L2196` → after: `L2195-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2195-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2195-L2196) · [Before (L2195-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2195-L2196)

```diff
-         })))), this.unsubscribers.push((0, gm.S)((() => {
-           const kk = (0, gm.h)();
+         })))), this.unsubscribers.push((0, eL.Y)((() => {
+           const FF = (0, eL.g)();
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2249` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2249) · [Before (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2249)

```diff
-     var ZG = Gk(42871);
+     var uy = yF(42973);
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2254-L2256` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2254-L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2254-L2256) · [Before (L2254-L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2254-L2256)

```diff
-         const Qk = mk.dryRun ? null : null !== (Gk = kk.partJoiner) && void 0 !== Gk ? Gk : null,
-           hk = null === Qk ? null : (0, sk.h)(Qm(Qk)),
-           xk = mk.dryRun ? new rm.c : new rm.g((0, uk.c)().segmentUploadUrl, {
+         const EF = LF.dryRun ? null : null !== (yF = FF.partJoiner) && void 0 !== yF ? yF : null,
+           VF = null === EF ? null : (0, iF.e)(yL(EF)),
+           ZF = LF.dryRun ? new xL.d : new xL.g((0, PF.b)().segmentUploadUrl, {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2265-L2268` → after: `L2265-L2268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2265-L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2265-L2268) · [Before (L2265-L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2265-L2268)

```diff
-               maxFps: null !== (mk = Ak("replayMaxFps")) && void 0 !== mk ? mk : xk.maxFps,
-               maxMacroblocks: null !== (Gk = Ak("replayMaxMacroblocks")) && void 0 !== Gk ? Gk : xk.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (Qk = Ak("replayCaptureBudgetMs")) && void 0 !== Qk ? Qk : xk.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (hk = Ak("replayCaptureCostFloorMs")) && void 0 !== hk ? hk : xk.captureFrameCostFloorMs,
+               maxFps: null !== (LF = OF("replayMaxFps")) && void 0 !== LF ? LF : ZF.maxFps,
+               maxMacroblocks: null !== (yF = OF("replayMaxMacroblocks")) && void 0 !== yF ? yF : ZF.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (EF = OF("replayCaptureBudgetMs")) && void 0 !== EF ? EF : ZF.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (VF = OF("replayCaptureCostFloorMs")) && void 0 !== VF ? VF : ZF.captureFrameCostFloorMs,
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2282-L2283` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2282-L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283) · [Before (L2282-L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283)

```diff
-         const jk = (0, tm.d)(Hk);
-         this.videoConfig = Hk && (0, tm.k)(Hk), (0, bm.m)((0, tm.q)(jk) ? "video" : "dom_only", kk), this.manifest = new Ok(kk.recordingId, kk.uploadToken, !mk.dryRun, {
+         const rF = (0, hL.b)(pF);
+         this.videoConfig = pF && (0, hL.j)(pF), (0, mL.i)((0, hL.p)(rF) ? "video" : "dom_only", FF), this.manifest = new cF(FF.recordingId, FF.uploadToken, !LF.dryRun, {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296) · [Before (L2296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296)

```diff
-             if ("videoSegments" === mk) null === (Qk = this.video.uploads) || void 0 === Qk || Qk.listed(Gk.sequence, null !== (hk = Gk.parts) && void 0 !== hk ? hk : null);
+             if ("videoSegments" === LF) null === (EF = this.video.uploads) || void 0 === EF || EF.listed(yF.sequence, null !== (VF = yF.parts) && void 0 !== VF ? VF : null);
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305) · [Before (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305)

```diff
-         }), !mk.dryRun && cG.b.supported && (this.journal = new xm(new cG.b, kk, this.manifest.contents, (0, uk.c)())), this.debug = function() {
+         }), !LF.dryRun && Ey.b.supported && (this.journal = new UL(new Ey.b, FF, this.manifest.contents, (0, PF.b)())), this.debug = function() {
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2325` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2325) · [Before (L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2325)

```diff
-             this.debug.uploadedBytesByKind[kk.kind] = (null !== (Gk = this.debug.uploadedBytesByKind[kk.kind]) && void 0 !== Gk ? Gk : 0) + kk.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(kk.meta, mk, kk.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[FF.kind] = (null !== (yF = this.debug.uploadedBytesByKind[FF.kind]) && void 0 !== yF ? yF : 0) + FF.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(FF.meta, LF, FF.bytes), this.pageExi … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2329)

```diff
-             if (console.warn(`Session replay dropped a ${kk.kind} segment: ${mk}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === kk.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Qk = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${FF.kind} segment: ${LF}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === FF.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (EF = this.video.uplo … [truncated]
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2340) · [Before (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2340)

```diff
-             this.stop(`uploads refused: ${kk}`)
+             this.stop(`uploads refused: ${FF}`)
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2376` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2376) · [Before (L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2376)

```diff
-             logStats: !0 === Wk.j.getItem("replayLogStats")
+             logStats: !0 === sF.g.getItem("replayLogStats")
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2384` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2384) · [Before (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2384)

```diff
-           const mk = null !== (kk = (0, Vk.h)() ? Nk.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== kk ? kk : Wk.j.getItem("replayPostHogHost");
+           const LF = null !== (FF = (0, SF.d)() ? oF.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== FF ? FF : sF.g.getItem("replayPostHogHost");
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2397` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2397) · [Before (L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2397)

```diff
-           }) : null, Jk.l.subscribe("sessionReplayLowFps", (kk => {
+           }) : null, uF.j.subscribe("sessionReplayLowFps", (FF => {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402) · [Before (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402)

```diff
-           })), Jk.l.subscribe("sessionReplayStayProgress", (kk => {
+           })), uF.j.subscribe("sessionReplayStayProgress", (FF => {
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2404` → after: `L2404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2404) · [Before (L2404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2404)

```diff
-           })), Jk.l.subscribe("sessionReplayGameQuit", (kk => {
+           })), uF.j.subscribe("sessionReplayGameQuit", (FF => {
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2410` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2410) · [Before (L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2410)

```diff
-           })), null !== mk.currentGame && (this.listStay(mk.currentGame), Jk.l.Ij("sessionReplayStayOpened", mk.currentGame.gameNameWithVariation)), this.start(kk.expiresAtMs), this.dom = null, null !== Mk) {
+           })), null !== LF.currentGame && (this.listStay(LF.currentGame), uF.j.Hr("sessionReplayStayOpened", LF.currentGame.gameNameWithVariation)), this.start(FF.expiresAtMs), this.dom = null, null !== AF) {
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2415` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2415) · [Before (L2415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2415)

```diff
-           this.dom = Gk, (0, Bm.e)({
+           this.dom = yF, (0, zL.d)({
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429) · [Before (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429)

```diff
-         return null !== (kk = null === (mk = this.videoConfig) || void 0 === mk ? void 0 : mk.manifestIntervalMs) && void 0 !== kk ? kk : 3e4
+         return null !== (FF = null === (LF = this.videoConfig) || void 0 === LF ? void 0 : LF.manifestIntervalMs) && void 0 !== FF ? FF : 3e4
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2439` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2439) · [Before (L2439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2439)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === mk ? Gk : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === LF ? yF : {
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2447` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2447) · [Before (L2447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2447)

```diff
-         }), this.flushTelemetry(), this.listStay(kk), Jk.l.Ij("sessionReplayStayOpened", kk.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(FF), uF.j.Hr("sessionReplayStayOpened", FF.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469) · [Before (L2469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469)

```diff
-         }), Math.max(0, kk - Date.now() - 6e4))), this.pageExit.listen(mk), this.telemetry.attach((0, hG.b)(), (() => {
+         }), Math.max(0, FF - Date.now() - 6e4))), this.pageExit.listen(LF), this.telemetry.attach((0, yy.e)(), (() => {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472) · [Before (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472)

```diff
-         }), (0, xk.t)(this.recording));
+         }), (0, ZF.A)(this.recording));
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2474` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2474) · [Before (L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2474)

```diff
-           (0, QG.d)(kk) && this.manifest.flagCurrentGame("hadError")
+           (0, Ly.e)(FF) && this.manifest.flagCurrentGame("hadError")
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         (0, tm.h)((() => {
+         (0, hL.f)((() => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2480) · [Before (L2480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2480)

```diff
-         }), mk), null !== this.journal && (0, GG.e)(mk)
+         }), LF), null !== this.journal && (0, Fy.b)(LF)
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2485` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2485) · [Before (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2485)

```diff
-           console.warn(`Session replay stopped recording: ${kk}`), this.debug.stoppedReason = kk, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${FF}`), this.debug.stoppedReason = FF, this.lifetime.abort();
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2487` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2487) · [Before (L2487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2487)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Bm.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (mk = this.dom) || void 0 === mk || mk.cut(), null === (Gk = this.dom) || void 0 === Gk || Gk.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, zL.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (LF = this.dom) || void 0 === LF || LF.cut(), null === (yF = this.dom) || void 0 === yF || yF.close(), this.video.endVideo(), this … [truncated]
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-           canvas: null !== (kk = Gk.backing) && void 0 !== kk ? kk : Gk.canvas,
+           canvas: null !== (FF = yF.backing) && void 0 !== FF ? FF : yF.canvas,
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2561` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2561) · [Before (L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2561)

```diff
-   38928: (kk, mk, Gk) => {
+   39061: (FF, LF, yF) => {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-   38919: (kk, mk, Gk) => {
+   39056: (FF, LF, yF) => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2581-L2584` → after: `L2581-L2584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2581-L2584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2581-L2584) · [Before (L2581-L2584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2581-L2584)

```diff
-       i: () => xk,
-       j: () => Zk,
-       k: () => dk,
-       m: () => jk
+       l: () => ZF,
+       o: () => NF,
+       s: () => HF,
+       v: () => rF
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2586` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2586) · [Before (L2586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2586)

```diff
-     var Qk = Gk(38928);
+     var EF = yF(39061);
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2599) · [Before (L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2599)

```diff
-   9653: (kk, mk, Gk) => {
+   9582: (FF, LF, yF) => {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2601-L2602` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2601-L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602) · [Before (L2601-L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602)

```diff
-       d: () => Ik,
-       h: () => Tk
+       b: () => fF,
+       f: () => tF
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2604` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2604) · [Before (L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2604)

```diff
-     var Qk = Gk(9655);
+     var EF = yF(9586);
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2650) · [Before (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2650)

```diff
-         Gk.setUint8(Qk, dk), Gk.setUint32(Qk + 1, this.timeUnits(kk), !0), Gk.setUint16(Qk + 5, ik(mk.backingWidth), !0), Gk.setUint16(Qk + 7, ik(mk.backingHeight), !0), Gk.setUint16(Qk + 9, ik(mk.cssWidth), !0), Gk.setUint16(Qk + 11, ik(mk.cssHeight), !0), Gk.setUint16(Qk + 13,  … [truncated]
+         yF.setUint8(EF, HF), yF.setUint32(EF + 1, this.timeUnits(FF), !0), yF.setUint16(EF + 5, gF(LF.backingWidth), !0), yF.setUint16(EF + 7, gF(LF.backingHeight), !0), yF.setUint16(EF + 9, gF(LF.cssWidth), !0), yF.setUint16(EF + 11, gF(LF.cssHeight), !0), yF.setUint16(EF + 13,  … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665) · [Before (L2665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665)

```diff
-         this.view.setUint8(ck, Mk), this.view.setUint32(ck + 1, this.timeUnits(kk), !0), this.view.setUint8(ck + 5, mk), this.view.setUint8(ck + 6, (Gk ? lk : 0) | (Qk ? pk : 0) | (hk ? qk : 0)), this.length += gk
+         this.view.setUint8(UF, AF), this.view.setUint32(UF + 1, this.timeUnits(FF), !0), this.view.setUint8(UF + 5, LF), this.view.setUint8(UF + 6, (yF ? vF : 0) | (EF ? QF : 0) | (VF ? MF : 0)), this.length += bF
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2687` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687) · [Before (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687)

```diff
-       if (Gk < xk || Gk > ck || mk.getUint32(0, !0) !== hk) throw new Error(`Not a version ${xk}-${ck} replay telemetry chunk`);
+       if (yF < ZF || yF > UF || LF.getUint32(0, !0) !== VF) throw new Error(`Not a version ${ZF}-${UF} replay telemetry chunk`);
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2717) · [Before (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2717)

```diff
-             renderer: null !== (Sk = Pk[mk.getUint8(vk + 15)]) && void 0 !== Sk ? Sk : "unknown",
+             renderer: null !== (kF = RF[LF.getUint8(XF + 15)]) && void 0 !== kF ? kF : "unknown",
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726) · [Before (L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726)

```diff
-             event: null !== (uk = Lk[mk.getUint8(vk + 5)]) && void 0 !== uk ? uk : "none"
+             event: null !== (PF = qF[LF.getUint8(XF + 5)]) && void 0 !== PF ? PF : "none"
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2733` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2733) · [Before (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2733)

```diff
-           if (kk !== Mk || !Ik.inputRecorded) throw new Error(`Unknown replay telemetry record type ${kk} at byte ${vk}`);
+           if (FF !== AF || !fF.inputRecorded) throw new Error(`Unknown replay telemetry record type ${FF} at byte ${XF}`);
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2739` → after: `L2739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739) · [Before (L2739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739)

```diff
-               code: null !== (Dk = Qk.e[mk.getUint8(vk + 5)]) && void 0 !== Dk ? Dk : Qk.e[0],
+               code: null !== (nF = EF.d[LF.getUint8(XF + 5)]) && void 0 !== nF ? nF : EF.d[0],
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750) · [Before (L2750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750)

```diff
-   42779: (kk, mk, Gk) => {
+   42851: (FF, LF, yF) => {
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2766-L2767` → after: `L2766-L2767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2766-L2767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767) · [Before (L2766-L2767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767)

```diff
-     var Hk = Gk(42781).b,
-       Jk = Gk(42789).e,
+     var pF = yF(42859).b,
+       uF = yF(42867).c,
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2785` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2785) · [Before (L2785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2785)

```diff
-   42789: (kk, mk) => {
+   42867: (FF, LF) => {
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2871) · [Before (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2871)

```diff
-     }, mk.e = Zk
+     }, LF.c = NF
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2873)

```diff
-   42781: (kk, mk) => {
+   42859: (FF, LF) => {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41397: kk => {
+   41546: FF => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   42894: (kk, mk, Gk) => {
+   43003: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var Qk = Gk(42811),
-       hk = Gk(39),
-       ck = Gk(42794),
-       xk = Gk(42774),
-       Hk = Gk(42804),
-       Jk = Gk(1450);
+     var EF = yF(42888),
+       VF = yF(36),
+       UF = yF(42870),
+       ZF = yF(42848),
+       pF = yF(42879),
+       uF = yF(1494);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         hk = (0, Jk.A)(dk),
-         ck = void 0 === Gk ? hk : (0, Jk.q)([Gk, hk]);
+         VF = (0, uF.C)(HF),
+         UF = void 0 === yF ? VF : (0, uF.n)([yF, VF]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
+         if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${mk}; uploading it from the journal.`, Hk), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${LF}; uploading it from the journal.`, pF), null
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L46-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var jk = Gk(42825),
-       Mk = Gk(42862),
-       nk = Gk(7258),
-       ek = Gk(42887);
-     var Xk = Gk(42827);
+     var rF = yF(42906),
+       AF = yF(42967),
+       CF = yF(7256),
+       JF = yF(42998);
+     var GF = yF(42911);
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${Qk} segment ${hk}; skipping it.`, Hk), "refused"
+         return console.warn(`Session replay couldn't mux late ${EF} segment ${VF}; skipping it.`, pF), "refused"
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in Hk ? (console.warn(`Session replay late ${Qk} segment ${hk} refused: ${Hk.reason}`), Hk.retryable ? "retryLater" : "refused") : (await Gk.put(Hk.uploadUrl, xk, ck, Hk.ifNoneMatch), "uploaded")
+         return "rejected" in pF ? (console.warn(`Session replay late ${EF} segment ${VF} refused: ${pF.reason}`), pF.retryable ? "retryLater" : "refused") : (await yF.put(pF.uploadUrl, ZF, UF, pF.ifNoneMatch), "uploaded")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${Qk} segment ${hk} upload failed; trying again later.`, Hk), "retryLater"
+         return console.warn(`Session replay late ${EF} segment ${VF} upload failed; trying again later.`, pF), "retryLater"
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         ck = (null !== (Qk = Gk.domSegments) && void 0 !== Qk ? Qk : []).filter((kk => kk.endMs <= hk));
+         UF = (null !== (EF = yF.domSegments) && void 0 !== EF ? EF : []).filter((FF => FF.endMs <= VF));
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84)

```diff
-       for (const xk of (0, Xk.e)({
+       for (const ZF of (0, GF.g)({
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var lk = Gk(42896),
-       pk = Gk(42912),
-       qk = Gk(42971),
-       Ck = Gk(43001),
-       Rk = Gk(42984);
+     var vF = yF(43010),
+       QF = yF(43026),
+       MF = yF(43075),
+       wF = yF(43106),
+       aF = yF(43087);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L107) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L107)

```diff
-           format: new pk.h({
+           format: new QF.j({
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new qk.f
-         }), this.source = new Ck.g(kk), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new MF.g
+         }), this.source = new wF.i(FF), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (kk = this.addingTimestampUs) && void 0 !== kk ? kk : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (FF = this.addingTimestampUs) && void 0 !== FF ? FF : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     Gk(42802);
+     yF(42873);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== hk && (null === Gk || hk.partsLanded > Gk.partsLanded) ? hk : Gk
+       return void 0 !== VF && (null === yF || VF.partsLanded > yF.partsLanded) ? VF : yF
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${dk} in time; uploading it from the journal.`, Hk), mk = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${HF} in time; uploading it from the journal.`, pF), LF = null
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${mk.recordingId}; trying again later.`, Ck), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${LF.recordingId}; trying again later.`, wF), {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === Gk ? kk : Math.max(kk, Gk + 1)
+             return null === yF ? FF : Math.max(FF, yF + 1)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 ek = null !== (ck = null !== (xk = null === Mk || void 0 === Mk ? void 0 : Mk.completeUntilUs) && void 0 !== xk ? xk : null === jk || void 0 === jk ? void 0 : jk.completeUntilUs) && void 0 !== ck ? ck : null,
+                 JF = null !== (UF = null !== (ZF = null === AF || void 0 === AF ? void 0 : AF.completeUntilUs) && void 0 !== ZF ? ZF : null === rF || void 0 === rF ? void 0 : rF.completeUntilUs) && void 0 !== UF ? UF : null,
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === ek ? Zk : Zk.filter((kk => kk.timestampUs >= ek))),
+                 }(null === JF ? NF : NF.filter((FF => FF.timestampUs >= JF))),
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (Gk = mk.nextDomSequence) && void 0 !== Gk ? Gk : 0);
+           }), null !== (yF = LF.nextDomSequence) && void 0 !== yF ? yF : 0);
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${mk.recordingId} from its journal.`, Ck)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${LF.recordingId} from its journal.`, wF)
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 Qk = null !== (jk = null === Gk || void 0 === Gk ? void 0 : Gk.sequence) && void 0 !== jk ? jk : dk.nextSequence;
+                 EF = null !== (rF = null === yF || void 0 === yF ? void 0 : yF.sequence) && void 0 !== rF ? rF : HF.nextSequence;
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${mk.recordingId} from its journal.`, Ck)
+               console.warn(`Session replay couldn't drop what it sent of ${LF.recordingId} from its journal.`, wF)
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           Jk = (0, ek.j)(mk.uploadToken, Hk, ck, kk.nowMs());
+           uF = (0, JF.k)(LF.uploadToken, pF, UF, FF.nowMs());
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L550-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var wk = Gk(42829),
-       Ek = Gk(42843);
+     var DF = yF(42919),
+       WF = yF(42930);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Qk.recordingId}; forgetting it.`, Gk), hk = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${EF.recordingId}; forgetting it.`, yF), VF = {
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${Qk.recordingId}'s journal.`, Gk)
+               console.warn(`Session replay couldn't forget ${EF.recordingId}'s journal.`, yF)
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new Ek.g((null !== (mk = kk.endpoints) && void 0 !== mk ? mk : (0, Hk.c)()).segmentUploadUrl, {
+             return new WF.g((null !== (LF = FF.endpoints) && void 0 !== LF ? LF : (0, pF.b)()).segmentUploadUrl, {
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, jk.d)((null !== (Gk = kk.endpoints) && void 0 !== Gk ? Gk : (0, Hk.c)()).manifestUrl, mk)
+             return (0, rF.e)((null !== (yF = FF.endpoints) && void 0 !== yF ? yF : (0, pF.b)()).manifestUrl, LF)
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: ek.d,
+           postTimeline: JF.e,
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (mk = kk.lateUploadUntilMs) && void 0 !== mk ? mk : kk.expiresAtMs + Qk.g
+             return null !== (LF = FF.lateUploadUntilMs) && void 0 !== LF ? LF : FF.expiresAtMs + EF.d
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L630-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const Qk of dk) "live" !== Qk.outcome && console.info(`Session replay: ${Qk.outcome} what an earlier page load left of ${Qk.recordingId} (${Qk.videoSegments} video, ${Qk.telemetrySegments} telemetry, ${Qk.domSegments} page recording, ${Qk.timelineEvents} timeline event … [truncated]
-       0 === (await mk.listRecordings()).length && hk.j.removeItem(nk.k)
+       for (const EF of HF) "live" !== EF.outcome && console.info(`Session replay: ${EF.outcome} what an earlier page load left of ${EF.recordingId} (${EF.videoSegments} video, ${EF.telemetrySegments} telemetry, ${EF.domSegments} page recording, ${EF.timelineEvents} timeline event … [truncated]
+       0 === (await LF.listRecordings()).length && VF.g.removeItem(CF.j)
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   42887: (kk, mk, Gk) => {
+   42998: (FF, LF, yF) => {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636)

```diff
-       d: () => Jk,
+       e: () => uF,
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L638)

```diff
-       j: () => xk
+       k: () => ZF
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var Qk = Gk(42820),
-       hk = Gk(1450);
+     var EF = yF(42897),
+       VF = yF(1494);
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680)

```diff
-       const Qk = (0, hk.A)(ck);
+       const EF = (0, VF.C)(UF);
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === Gk ? Qk : (0, hk.q)([Qk, Gk])
+             signal: void 0 === yF ? EF : (0, VF.n)([EF, yF])
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === xk || "dropped" === xk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Jk&&void 0!==Jk?Jk:ck.status}`), xk) : "sent" === xk ? "uploaded" : "retryLater"
+         return "refused" === ZF || "dropped" === ZF ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uF&&void 0!==uF?uF:UF.status}`), ZF) : "sent" === ZF ? "uploaded" : "retryLater"
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   42978: () => {}
+   43081: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/spawnDebug.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a)

#### 1. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   55357: (kk, mk, Gk) => {
+   55382: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var Qk = Gk(1612);
+     var EF = yF(1669);
```

#### 3. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/spawnDebug.js#L12)

```diff
-       return `${kk[0].toFixed(1)}, ${kk[1].toFixed(1)}, ${kk[2].toFixed(1)}`
+       return `${FF[0].toFixed(1)}, ${FF[1].toFixed(1)}, ${FF[2].toFixed(1)}`
```

#### 4. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, Qk.m)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, EF.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 5. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47)

```diff
-             (0, Qk.m)("spawn", `spawn at ${ck(mk)}, ${Math.round(kk-this.joinedMs)} ms after join: chunk ${xk(Gk)}, chunk under ${xk(hk)}`), Gk && hk && this.stop()
-           } else kk - this.joinedMs >= hk && ((0, Qk.m)("spawn", "no spawn position 60 s after join"), this.stop());
+             (0, EF.i)("spawn", `spawn at ${UF(LF)}, ${Math.round(FF-this.joinedMs)} ms after join: chunk ${ZF(yF)}, chunk under ${ZF(VF)}`), yF && VF && this.stop()
+           } else FF - this.joinedMs >= VF && ((0, EF.i)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 6. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (Hk && Jk)(0, Qk.m)("spawn", `chunk and chunk under stored ${Math.round(kk-this.spawnMs)} ms after spawn, at ${ck(mk)}`), this.stop();
+         if (pF && uF)(0, EF.i)("spawn", `chunk and chunk under stored ${Math.round(FF-this.spawnMs)} ms after spawn, at ${UF(LF)}`), this.stop();
```

#### 7. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const kk = Gk ? `at ${ck(mk)}: chunk ${xk(Hk)}, chunk under ${xk(Jk)}` : "position unknown";
-           (0, Qk.m)("spawn", `chunks still not both stored 60 s after spawn, ${kk}`), this.stop()
+           const FF = yF ? `at ${UF(LF)}: chunk ${ZF(pF)}, chunk under ${ZF(uF)}` : "position unknown";
+           (0, EF.i)("spawn", `chunks still not both stored 60 s after spawn, ${FF}`), this.stop()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/stallDebug.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/stallDebug.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a)

#### 1. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   7568: (kk, mk, Gk) => {
+   7567: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L6-L9` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L6-L10) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L6-L9)

```diff
-       D: () => Lk,
-       E: () => lk,
-       G: () => ck,
-       K: () => gk,
+       B: () => eF,
+       F: () => ZF,
+       H: () => JF,
+       J: () => MF,
+       N: () => wF,
```

#### 3. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L15-L17` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L20-L21) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L15-L17)

```diff
-       i: () => Xk,
-       j: () => Hk,
-       m: () => jk,
+       l: () => GF,
+       n: () => pF,
```

#### 4. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L19-L25` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L23-L25) · [Before (L19-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L19-L25)

```diff
-       q: () => hk,
-       s: () => nk,
-       u: () => Uk,
-       w: () => xk,
-       x: () => ek,
-       y: () => qk,
-       z: () => Ck
+       r: () => AF,
+       v: () => VF,
+       x: () => CF
```

#### 5. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return kk.replace(`\nvec3 ${hk} = vec3(0);\n`, `\nout vec3 ${hk};\n`)
+       return FF.replace(`\nvec3 ${VF} = vec3(0);\n`, `\nout vec3 ${VF};\n`)
```

#### 6. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
+       return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
```

#### 7. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   7571: (kk, mk, Gk) => {
+   7575: (FF, LF, yF) => {
```

#### 8. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L150-L151` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L149-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L149-L151) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L150-L151)

```diff
-       f: () => xk,
-       h: () => Hk
+       h: () => UF,
+       j: () => ZF,
+       l: () => pF
```

#### 9. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var Qk = Gk(7574);
+     var EF = yF(7578);
```

#### 10. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   55353: (kk, mk, Gk) => {
+   55380: (FF, LF, yF) => {
```

#### 11. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L171-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var Qk = Gk(7791),
-       hk = Gk(1612),
-       ck = Gk(6911),
-       xk = Gk(7568),
-       Hk = Gk(7571);
+     var EF = yF(7760),
+       VF = yF(1669),
+       UF = yF(6935),
+       ZF = yF(7567),
+       pF = yF(7575);
```

#### 12. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case nk:
-         case ek:
-         case Xk:
+         case CF:
+         case JF:
+         case GF:
```

#### 13. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case Uk:
-         case gk:
-         case lk:
-         case pk:
+         case eF:
+         case bF:
+         case vF:
+         case QF:
```

#### 14. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case qk:
+         case MF:
```

#### 15. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case Ck:
-           case Rk:
-           case Pk:
+           case wF:
+           case aF:
+           case RF:
```

#### 16. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case Lk:
-           case ik:
+           case qF:
+           case gF:
```

#### 17. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case Ik:
-           case Tk:
+           case fF:
+           case tF:
```

#### 18. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (mk = vk.get(kk)) && void 0 !== mk ? mk : 4
+       return null !== (LF = XF.get(FF)) && void 0 !== LF ? LF : 4
```

#### 19. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         ck = Gk > 0 ? Gk : hk - mk;
+         UF = yF > 0 ? yF : VF - LF;
```

#### 20. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof kk ? kk : 0
+       return "number" === typeof FF ? FF : 0
```

#### 21. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const dk = null !== (mk = null === (Gk = kk.constructor) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : "image",
+           const HF = null !== (LF = null === (yF = FF.constructor) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : "image",
```

#### 22. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             jk = null !== (Qk = null !== (hk = null !== (ck = Zk.naturalWidth) && void 0 !== ck ? ck : Zk.videoWidth) && void 0 !== hk ? hk : Zk.displayWidth) && void 0 !== Qk ? Qk : Zk.width,
-             Mk = null !== (xk = null !== (Hk = null !== (Jk = Zk.naturalHeight) && void 0 !== Jk ? Jk : Zk.videoHeight) && void 0 !== Hk ? Hk : Zk.displayHeight) && void 0 !== xk ? xk : Zk.height;
+             rF = null !== (EF = null !== (VF = null !== (UF = NF.naturalWidth) && void 0 !== UF ? UF : NF.videoWidth) && void 0 !== VF ? VF : NF.displayWidth) && void 0 !== EF ? EF : NF.width,
+             AF = null !== (ZF = null !== (pF = null !== (uF = NF.naturalHeight) && void 0 !== uF ? uF : NF.videoHeight) && void 0 !== pF ? pF : NF.displayHeight) && void 0 !== ZF ? ZF : NF.height;
```

#### 23. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L304-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         dk = "number" === typeof Qk ? Qk : null !== (ck = null === Jk || void 0 === Jk ? void 0 : Jk.width) && void 0 !== ck ? ck : 0,
-         Zk = "number" === typeof hk ? hk : null !== (xk = null === Jk || void 0 === Jk ? void 0 : Jk.height) && void 0 !== xk ? xk : 0;
+         HF = "number" === typeof EF ? EF : null !== (UF = null === uF || void 0 === uF ? void 0 : uF.width) && void 0 !== UF ? UF : 0,
+         NF = "number" === typeof VF ? VF : null !== (ZF = null === uF || void 0 === uF ? void 0 : uF.height) && void 0 !== ZF ? ZF : 0;
```

#### 24. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (Hk = null === Jk || void 0 === Jk ? void 0 : Jk.kind) && void 0 !== Hk ? Hk : "image"
+         kind: null !== (pF = null === uF || void 0 === uF ? void 0 : uF.kind) && void 0 !== pF ? pF : "image"
```

#### 25. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof kk ? kk : ak(kk),
+         bytes: "number" === typeof FF ? FF : IF(FF),
```

#### 26. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L383)

```diff
-       Wk = ["at", "tag", "wj", "w", "h", "bytes", "callMs"],
+       sF = ["at", "tag", "er", "w", "h", "bytes", "callMs"],
```

#### 27. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           sk(kk, mk, ((kk, mk, Qk) => (this.counted(kk) && Gk(kk, mk), (0, Hk.f)(Qk, kk, mk))))
+           iF(FF, LF, ((FF, LF, EF) => (this.counted(FF) && yF(FF, LF), (0, pF.j)(EF, FF, LF))))
```

#### 28. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         sk(kk, "fenceSync", ((kk, mk, Gk) => (this.main = kk, (0, Hk.f)(Gk, kk, mk))));
+         iF(FF, "fenceSync", ((FF, LF, yF) => (this.main = FF, (0, pF.j)(yF, FF, LF))));
```

#### 29. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const hk = (0, Hk.f)(Gk, kk, mk),
+           const VF = (0, pF.j)(yF, FF, LF),
```

#### 30. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           mk[0] === xk.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Qk : this.elements.set(this.vao, Qk) : this.buffers.set(mk[0], Qk)
+           LF[0] === ZF.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = EF : this.elements.set(this.vao, EF) : this.buffers.set(LF[0], EF)
```

#### 31. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== Gk && void 0 !== Gk ? Gk : null
+           this.frame.binds++, this.vao = null !== yF && void 0 !== yF ? yF : null
```

#### 32. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== Gk && void 0 !== Gk ? Gk : null
+           this.frame.binds++, this.program = null !== yF && void 0 !== yF ? yF : null
```

#### 33. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L479) · [Before (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L479)

```diff
-           const hk = null !== Qk && void 0 !== Qk ? Qk : null;
+           const VF = null !== EF && void 0 !== EF ? EF : null;
```

#### 34. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const Qk = (0, Hk.f)(Gk, kk, mk);
+           const EF = (0, pF.j)(yF, FF, LF);
```

#### 35. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== hk && void 0 !== hk && hk.link && null === hk.link[fk] && (hk.link[fk] = Qk), this.pipes.push([Qk, null !== (kk = null === hk || void 0 === hk ? void 0 : hk.name) && void 0 !== kk ? kk : "?", null !== (mk = null === hk || void 0 === hk ? void 0 : hk.id) && void 0 … [truncated]
+         null !== VF && void 0 !== VF && VF.link && null === VF.link[xF] && (VF.link[xF] = EF), this.pipes.push([EF, null !== (FF = null === VF || void 0 === VF ? void 0 : VF.name) && void 0 !== FF ? FF : "?", null !== (LF = null === VF || void 0 === VF ? void 0 : VF.id) && void 0 … [truncated]
```

#### 36. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, Hk.f)(ck, mk, hk)
+               return (0, pF.j)(UF, LF, VF)
```

#### 37. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(kk)) return (0, Hk.f)(hk, kk, Qk);
+             if (!this.counted(FF)) return (0, pF.j)(VF, FF, EF);
```

#### 38. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               xk = (0, Hk.f)(hk, kk, Qk);
+               ZF = (0, pF.j)(VF, FF, EF);
```

#### 39. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([Bk(Qk), ck, Gk.kind ? `${kk}:${Gk.kind}` : kk, Gk.w, Gk.h, Gk.bytes, Bk(hk)])
+             this.ups.push([BF(EF), UF, yF.kind ? `${FF}:${yF.kind}` : FF, yF.w, yF.h, yF.bytes, BF(VF)])
```

#### 40. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const ck = null !== (Gk = this.attached.get(Qk)) && void 0 !== Gk ? Gk : [];
+           const UF = null !== (yF = this.attached.get(EF)) && void 0 !== yF ? yF : [];
```

#### 41. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const hk = null !== (Gk = this.programs.get(Qk)) && void 0 !== Gk ? Gk : {
+           const VF = null !== (yF = this.programs.get(EF)) && void 0 !== yF ? yF : {
```

#### 42. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L592) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L592)

```diff
-           if (null !== (null === hk || void 0 === hk || null === (Qk = hk.link) || void 0 === Qk ? void 0 : Qk[Ak])) return (0, Hk.f)(Gk, kk, mk);
+           if (null !== (null === VF || void 0 === VF || null === (EF = VF.link) || void 0 === EF ? void 0 : EF[OF])) return (0, pF.j)(yF, FF, LF);
```

#### 43. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             Jk = (0, Hk.f)(Gk, kk, mk),
+             uF = (0, pF.j)(yF, FF, LF),
```

#### 44. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const hk of null !== (mk = this.attached.get(kk)) && void 0 !== mk ? mk : []) {
+         for (const VF of null !== (LF = this.attached.get(FF)) && void 0 !== LF ? LF : []) {
```

#### 45. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const kk = null === (Gk = xk.u.exec(null !== (Qk = this.sources.get(hk)) && void 0 !== Qk ? Qk : "")) || void 0 === Gk ? void 0 : Gk[1];
+           const FF = null === (yF = ZF.B.exec(null !== (EF = this.sources.get(VF)) && void 0 !== EF ? EF : "")) || void 0 === yF ? void 0 : yF[1];
```

#### 46. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L611)

```diff
-       (0, Hk.h)(kk, mk, (kk => function() {
+       (0, pF.l)(FF, LF, (FF => function() {
```

#### 47. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = kk, this.pC = mk, this.rows = new bk(Qm, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.kM = () => {
+         this.clock = FF, this.rM = LF, this.rows = new hF(yL, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Kr = () => {
```

#### 48. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = kk, this.pC(kk, mk), kk >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = FF, this.rM(FF, LF), FF >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 49. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.kM, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Kr, 4)
```

#### 50. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(Qk) && Gk ? Qk : null
+         this.run = this.rows.push(EF) && yF ? EF : null
```

#### 51. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var cm = Gk(1636);
+     var VL = yF(1697);
```

#### 52. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const mk = String(null !== kk && void 0 !== kk ? kk : ""),
+       const LF = String(null !== FF && void 0 !== FF ? FF : ""),
```

#### 53. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (Gk < 0 ? mk : mk.slice(0, Gk)).slice(0, 300)
+       return (yF < 0 ? LF : LF.slice(0, yF)).slice(0, 300)
```

#### 54. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const mk = String(null !== kk && void 0 !== kk ? kk : "");
+       const LF = String(null !== FF && void 0 !== FF ? FF : "");
```

#### 55. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return kk.supported = null !== (0, cm.e)("long-animation-frame", (mk => {
+       return FF.supported = null !== (0, VL.c)("long-animation-frame", (LF => {
```

#### 56. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (mk = kk.name) && void 0 !== mk ? mk : "").slice(0, 80), jm(kk.invoker), String(null !== (Gk = kk.invokerType) && void 0 !== Gk ? Gk : ""), Zm(kk.sourceURL), String(null !== (Qk = kk.sourceFunctionName) && void 0 !== Qk ? Qk : "").slice(0, 120) … [truncated]
+             return [String(null !== (LF = FF.name) && void 0 !== LF ? LF : "").slice(0, 80), NL(FF.invoker), String(null !== (yF = FF.invokerType) && void 0 !== yF ? yF : ""), HL(FF.sourceURL), String(null !== (EF = FF.sourceFunctionName) && void 0 !== EF ? EF : "").slice(0, 120) … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = kk, this.clock = Gk, this.options = hk, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.kM =  … [truncated]
+         this.gl = FF, this.clock = yF, this.options = VF, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Kr =  … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new mm(mk), this.heartbeat = new hm(Gk, this.kM), kk.onTargetSwitch = this.targetSwitch, kk.onBigUpload = this.bigUpload;
+         }, this.fences = new FL(LF), this.heartbeat = new EL(yF, this.Kr), FF.onTargetSwitch = this.targetSwitch, FF.onBigUpload = this.bigUpload;
```

#### 59. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const xk = kk.headerWord(Qk.R.FrameIndex);
+         const ZF = FF.headerWord(EF.M.FrameIndex);
```

#### 60. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const Hk = kk.headerWord(Qk.R.Pacing) & Qk.hb.AheadMask,
+         const pF = FF.headerWord(EF.M.Pacing) & EF.cb.AheadMask,
```

#### 61. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L830) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L830)

```diff
-       (0, ck.h)().stallLabels = "1";
+       (0, UF.g)().stallLabels = "1";
```

#### 62. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, hk.q)("stallSegs")
+           segFences: "0" !== (0, VF.k)("stallSegs")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/textureNameTable.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310)

#### 1. `bundles/bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   55420: (kk, mk, Gk) => {
+   55447: (FF, LF, yF) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackFeed.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879)

#### 1. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   55396: (kk, mk, Gk) => {
+   55416: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var Qk = Gk(1439),
-       hk = Gk(39),
-       ck = Gk(55384);
+     var EF = yF(1484),
+       VF = yF(36),
+       UF = yF(55408);
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13)

```diff
-       const Gk = new ck.c({
+       const yF = new UF.d({
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const mk = await fetch(`${Qk.clientSideServerUrls.texturePackUrl}/${kk}.json`, {
+           const LF = await fetch(`${EF.clientSideServerUrls.texturePackUrl}/${FF}.json`, {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!mk.ok) throw new Error(`fetching texture pack ${kk} answered HTTP ${mk.status}`);
+           if (!LF.ok) throw new Error(`fetching texture pack ${FF} answered HTTP ${LF.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, ck.g)(Gk), Gk
+       return (0, UF.f)(yF), yF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackStorage.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/texturePackStorage.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383)

#### 1. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   39365: (kk, mk, Gk) => {
+   39535: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L7)

```diff
-       takeOneShotTexturePack: () => Qk.i
+       takeOneShotTexturePack: () => EF.j
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var Qk = Gk(39367),
-       hk = Gk(39375)
+     var EF = yF(39541),
+       VF = yF(39545)
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   39375: (kk, mk, Gk) => {
+   39545: (FF, LF, yF) => {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var Qk = Gk(6264);
+     var EF = yF(6263);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const mk = new BroadcastChannel(Qk.m);
+         const LF = new BroadcastChannel(EF.n);
```

#### 7. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof mk ? mk : null
+       return "string" === typeof LF ? LF : null
```

#### 8. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   39367: (kk, mk, Gk) => {
+   39541: (FF, LF, yF) => {
```

#### 9. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L41-L42) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L41-L42)

```diff
-       h: () => hk,
-       i: () => ck
+       g: () => VF,
+       j: () => UF
```

#### 10. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var Qk = Gk(6264);
+     var EF = yF(6263);
```

#### 11. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const ck = xk(await kk.getItem(Qk.g, mk));
+       const UF = ZF(await FF.getItem(EF.h, LF));
```

#### 12. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const Hk = await kk.getItem(Qk.k, mk);
+       const pF = await FF.getItem(EF.l, LF);
```

#### 13. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([kk.removeItem(Qk.g), kk.removeItem(Qk.k)])
+         await Promise.all([FF.removeItem(EF.h), FF.removeItem(EF.l)])
```

#### 14. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof Hk ? Hk : null
+         source: "string" === typeof pF ? pF : null
```

#### 15. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, Qk.s)() ? Promise.resolve(null) : hk(kk, !1, (kk => {
+       return (0, EF.y)() ? Promise.resolve(null) : VF(FF, !1, (FF => {
```

#### 16. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), Qk.s)
+       }), EF.y)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/touchAudit.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/touchAudit.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87)

#### 1. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   7608: (kk, mk, Gk) => {
+   7616: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10)

```diff
-     var Qk = Gk(19),
-       hk = Gk(1542),
-       ck = Gk(7614);
+     var EF = yF(15),
+       VF = yF(1591),
+       UF = yF(7620);
```

#### 3. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L30)

```diff
-       return Gk > 0 && Qk > 0 ? Gk * Qk : 0
+       return yF > 0 && EF > 0 ? yF * EF : 0
```

#### 4. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L41)

```diff
-     var Zk = Gk(2770);
+     var NF = yF(2801);
```

#### 5. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L46) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L46)

```diff
-       Xk = `#${ek}, .HudPreviewInGameUi`;
+       GF = `#${JF}, .HudPreviewInGameUi`;
```

#### 6. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52)

```diff
-       const Qk = [...kk.classList].slice(0, 2).map((kk => `.${kk}`)).join(""),
-         hk = (null !== (mk = null !== (Gk = kk.getAttribute("aria-label")) && void 0 !== Gk ? Gk : kk.textContent) && void 0 !== mk ? mk : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${kk.tagName.toLowerCase()}${Qk}${hk?` "${hk}"`:""}`
+       const EF = [...FF.classList].slice(0, 2).map((FF => `.${FF}`)).join(""),
+         VF = (null !== (LF = null !== (yF = FF.getAttribute("aria-label")) && void 0 !== yF ? yF : FF.textContent) && void 0 !== LF ? LF : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${FF.tagName.toLowerCase()}${EF}${VF?` "${VF}"`:""}`
```

#### 7. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L67)

```diff
-       if (!(0, Zk.c)(kk)) return null;
+       if (!(0, NF.d)(FF)) return null;
```

#### 8. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L114)

```diff
-     var Rk = Gk(1612);
+     var aF = yF(1669);
```

#### 9. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L128)

```diff
-       (0, Rk.j)("touch", (() => Gk.textContent));
+       (0, aF.g)("touch", (() => yF.textContent));
```

#### 10. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L130) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L130)

```diff
-         const kk = !(0, hk.F)(),
+         const FF = !(0, VF.B)(),
```

#### 11. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L165) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L165)

```diff
-                   Hk.push(`${Uk(jk)} under ${Uk(Zk)}`);
+                   pF.push(`${eF(rF)} under ${eF(NF)}`);
```

#### 12. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L168)

```diff
-                 ek = Uk(null !== Qk && void 0 !== Qk ? Qk : Zk)
+                 JF = eF(null !== EF && void 0 !== EF ? EF : NF)
```

#### 13. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L241)

```diff
-               if ((xk.x < -1 || xk.y < -1 || xk.x + xk.w > Gk + 1 || xk.y + xk.h > Qk + 1) && jk("off-screen", "error", xk, `${xk.w}\xd7${xk.h} at ${xk.x},${xk.y} runs off the ${Gk}\xd7${Qk} screen`), null !== xk.coveredBy && jk("covered", "error", xk, `a tap on its centre lands  … [truncated]
+               if ((ZF.x < -1 || ZF.y < -1 || ZF.x + ZF.w > yF + 1 || ZF.y + ZF.h > EF + 1) && rF("off-screen", "error", ZF, `${ZF.w}\xd7${ZF.h} at ${ZF.x},${ZF.y} runs off the ${yF}\xd7${EF} screen`), null !== ZF.coveredBy && rF("covered", "error", ZF, `a tap on its centre lands  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L245)

```diff
-                 hk > ck.c.reachPx && jk("out-of-reach", "warn", xk, `centre ${Math.round(hk)} px from the nearer thumb, beyond ${ck.c.reachPx} px`)
+                 VF > UF.c.reachPx && rF("out-of-reach", "warn", ZF, `centre ${Math.round(VF)} px from the nearer thumb, beyond ${UF.c.reachPx} px`)
```

#### 15. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L256)

```diff
-                 Jk(mk, Gk) > 1 ? (jk("overlap", "error", mk, `overlaps ${Gk.label}: a tap there is ambiguous`), jk("overlap", "error", Gk, `overlaps ${mk.label}: a tap there is ambiguous`)) : !dk && Qk < ck.c.minGap && (jk("crowded", "warn", mk, `${Qk} px from ${Gk.label}, under  … [truncated]
+                 uF(LF, yF) > 1 ? (rF("overlap", "error", LF, `overlaps ${yF.label}: a tap there is ambiguous`), rF("overlap", "error", yF, `overlaps ${LF.label}: a tap there is ambiguous`)) : !HF && EF < UF.c.minGap && (rF("crowded", "warn", LF, `${EF} px from ${yF.label}, under  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L264) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L264)

```diff
-                 detail: `${xk.size} px text, under ${ck.c.minText} px`
+                 detail: `${ZF.size} px text, under ${UF.c.minText} px`
```

#### 17. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L268) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L268)

```diff
-                 !xk.within.includes(kk.id) && mk && jk("text-over-target", "warn", kk, `${xk.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !ZF.within.includes(FF.id) && LF && rF("text-over-target", "warn", FF, `${ZF.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 18. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L273) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L273)

```diff
-         let Sk = `<svg width="${Lk}" height="${ik}" style="position:absolute;inset:0">`;
+         let kF = `<svg width="${qF}" height="${gF}" style="position:absolute;inset:0">`;
```

#### 19. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L275)

```diff
-           for (const mk of [0, Lk]) Sk += `<circle cx="${mk}" cy="${ik}" r="${ck.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const LF of [0, qF]) kF += `<circle cx="${LF}" cy="${gF}" r="${UF.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 20. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L277) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L277)

```diff
-           Sk += `<rect x="${kk.x}" y="${kk.y}" width="${kk.w}" height="${kk.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           kF += `<rect x="${FF.x}" y="${FF.y}" width="${FF.w}" height="${FF.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 21. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         mk.innerHTML = `${Sk}</svg>`;
+         LF.innerHTML = `${kF}</svg>`;
```

#### 22. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           Qk.style.cssText = `position:absolute;left:${Gk.x}px;top:${Gk.y}px;width:${Gk.w}px;height:${Gk.h}px;box-sizing:border-box;border:2px solid ${kk}`;
+           EF.style.cssText = `position:absolute;left:${yF.x}px;top:${yF.y}px;width:${yF.w}px;height:${yF.h}px;box-sizing:border-box;border:2px solid ${FF}`;
```

#### 23. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-           hk.textContent = `${Gk.w}\xd7${Gk.h}`, hk.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${kk};color:#000`, Qk.append(hk), mk.append(Qk)
+           VF.textContent = `${yF.w}\xd7${yF.h}`, VF.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${FF};color:#000`, EF.append(VF), LF.append(EF)
```

#### 24. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291)

```diff
-           wk = `touch audit ${Lk}\xd7${ik}${Tk?", game HUD":""}: ${Ik.length} targets${ak.length>0?`, smallest ${Math.min(...ak)} px`:""}, ${uk.length} errors, ${Dk.length} warnings`;
-         Gk.textContent = [wk, ...[...uk, ...Dk].map((kk => `${kk.severity} ${kk.rule}: ${kk.label}: ${kk.detail}`)), ...ek.underOverlay.map((kk => `left out: ${kk}`)), "targets:", ...Ik.map((kk => `${kk.label} ${kk.w}\xd7${kk.h} at ${kk.x},${kk.y}${kk.frequent?" (frequent)":""}`) … [truncated]
+           DF = `touch audit ${qF}\xd7${gF}${tF?", game HUD":""}: ${fF.length} targets${IF.length>0?`, smallest ${Math.min(...IF)} px`:""}, ${PF.length} errors, ${nF.length} warnings`;
+         yF.textContent = [DF, ...[...PF, ...nF].map((FF => `${FF.severity} ${FF.rule}: ${FF.label}: ${FF.detail}`)), ...JF.underOverlay.map((FF => `left out: ${FF}`)), "targets:", ...fF.map((FF => `${FF.label} ${FF.w}\xd7${FF.h} at ${FF.x},${FF.y}${FF.frequent?" (frequent)":""}`) … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/touchAudit.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/touchAudit.js#L296)

```diff
-   7614: (kk, mk, Gk) => {
+   7620: (FF, LF, yF) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1414 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4-L45` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4-L45)

```diff
-   54227: (kk, mk, Gk) => {
-     var Qk = {
-       "./bedwars/bedwarsClient": [65354, 188, 143, 287, 227, 10],
-       "./bridgeBattle/bridgeBattleClient": [65491, 11],
-       "./buildAFactory2/buildAFactory2Client": [65494, 102, 101, 103, 99, 224, 12],
-       "./carDash/carDashClient": [65557, 103, 13],
-       "./classic/classicClient": [65561, 14],
-       "./classic/smp2/smp2Client": [65569, 15],
-       "./clutch/clutchClient": [65592, 16],
-       "./containmentBreach/containmentBreachClient": [65600, 17],
-       "./cooking/cookingClient": [65734, 18],
-       "./defusal/defusalClient": [65737, 19],
-       "./frontline/frontlineClient": [65740, 102, 101, 103, 99, 20],
-       "./goalRush/goalRushClient": [65758, 21],
-       "./greenville/greenvilleClient": [65765, 223, 177, 22],
-       "./hideseek/hideseekClient": [65854, 23],
- ... (26 more removed lines; see GitHub link above)
+   54240: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L48-L49` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7-L8) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48-L49)

```diff
-       d: () => Jk,
-       g: () => Xk,
+       c: () => uF,
+       e: () => GF,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L51` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L51)

```diff
-       m: () => ek
+       l: () => JF
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L53-L56` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12-L15) · [Before (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L53-L56)

```diff
-     var Qk = Gk(898),
-       hk = Gk(3881),
-       ck = Gk(3305),
-       xk = Gk(722);
+     var EF = yF(861),
+       VF = yF(3864),
+       UF = yF(3302),
+       ZF = yF(681);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L59-L60` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L18-L19) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L59-L60)

```diff
-       shownBand: Qk.l,
-       nearBand: Qk.l
+       shownBand: EF.m,
+       nearBand: EF.m
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L89` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L89)

```diff
-       return void 0 !== hk && "default" !== (null !== (Gk = null === (Qk = (0, ck.h)(mk, hk)) || void 0 === Qk ? void 0 : Qk.cosmeticPack) && void 0 !== Gk ? Gk : "default")
+       return void 0 !== VF && "default" !== (null !== (yF = null === (EF = (0, UF.g)(LF, VF)) || void 0 === EF ? void 0 : EF.cosmeticPack) && void 0 !== yF ? yF : "default")
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L93` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L52) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L93)

```diff
-       kk.players++, kk.aura += Gk ? 1 : 0, kk.pet += Qk ? 1 : 0, kk.cape += void 0 !== mk.cape && mk.cape !== xk.g ? 1 : 0, kk.other += nk(mk, "walk") || nk(mk, "hands") ? 1 : 0
+       FF.players++, FF.aura += yF ? 1 : 0, FF.pet += EF ? 1 : 0, FF.cape += void 0 !== LF.cape && LF.cape !== ZF.c ? 1 : 0, FF.other += CF(LF, "walk") || CF(LF, "hands") ? 1 : 0
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L111-L112` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L70-L71) · [Before (L111-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L111-L112)

```diff
-         shownBand: Uk(jk / Mk, [1, 4, 12], Qk.Y),
-         nearBand: Uk(Zk.players / Mk, [2, 6, 16], Qk.I)
+         shownBand: eF(rF / AF, [1, 4, 12], EF.ab),
+         nearBand: eF(NF.players / AF, [2, 6, 16], EF.Q)
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L117` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L76) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117)

```diff
-   45249: (kk, mk, Gk) => {
+   45388: (FF, LF, yF) => {
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L119-L120` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L78-L79) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119-L120)

```diff
-       b: () => ck,
-       c: () => xk
+       e: () => UF,
+       i: () => ZF
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L122-L123` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L81-L82) · [Before (L122-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L122-L123)

```diff
-     var Qk = Gk(151),
-       hk = Gk(39186);
+     var EF = yF(144),
+       VF = yF(39353);
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L126` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L85) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L126)

```diff
-       return "pet" === kk || "aura" === kk ? (0, hk.c)(mk, kk) : null
+       return "pet" === FF || "aura" === FF ? (0, VF.e)(LF, FF) : null
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L131` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L90) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L131)

```diff
-       return null !== (Gk = null !== (ck = (0, Qk.e)(kk, mk)) && void 0 !== ck ? ck : null === (xk = (0, hk.d)(mk)) || void 0 === xk ? void 0 : xk.ownInFirstPerson) && void 0 !== Gk && Gk
+       return null !== (yF = null !== (UF = (0, EF.b)(FF, LF)) && void 0 !== UF ? UF : null === (ZF = (0, VF.f)(LF)) || void 0 === ZF ? void 0 : ZF.ownInFirstPerson) && void 0 !== yF && yF
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L134` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L93) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L134)

```diff
-   10185: (kk, mk, Gk) => {
+   10144: (FF, LF, yF) => {
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L136-L137` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L95-L96) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L136-L137)

```diff
-       e: () => xk,
-       i: () => ck
+       b: () => ZF,
+       e: () => UF
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L139` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L98) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139)

```diff
-     var Qk = Gk(10170);
+     var EF = yF(10131);
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L142` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L101) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L142)

```diff
-         throw new Error(Qk.c.viewerLoadFailed.text)
+         throw new Error(EF.b.viewerLoadFailed.text)
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L158` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L158)

```diff
-   54215: (kk, mk, Gk) => {
+   54229: (FF, LF, yF) => {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L160-L161` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119-L120) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L160-L161)

```diff
-       c: () => ck,
-       g: () => hk
+       e: () => UF,
+       f: () => VF
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L173` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L132) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L173)

```diff
-   10170: (kk, mk, Gk) => {
+   10131: (FF, LF, yF) => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L175` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L134-L135) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L175)

```diff
-       c: () => xk,
+       b: () => ZF,
+       e: () => HF,
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L177-L178` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L137) · [Before (L177-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L177-L178)

```diff
-       k: () => Zk,
-       n: () => Jk
+       j: () => uF
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L180` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L180)

```diff
-     var Qk = Gk(27);
+     var EF = yF(22);
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L299` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L258) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L299)

```diff
-       Qk.l.Ij("hideBottomMessage", kk.text)
+       EF.j.Hr("hideBottomMessage", FF.text)
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L304-L305` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L263-L264) · [Before (L304-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L304-L305)

```diff
-       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
-       Qk.l.Ij("showBottomMessage", {
+       const yF = null !== (LF = FF.timeoutMs) && void 0 !== LF ? LF : "Error" === FF.type ? VF : UF;
+       EF.j.Hr("showBottomMessage", {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L312` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L271) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L312)

```diff
-   41974: (kk, mk, Gk) => {
+   42100: (FF, LF, yF) => {
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L320-L322` → after: `L279-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L279-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L279-L281) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L320-L322)

```diff
-     var Qk = Gk(749),
-       hk = Gk(2316),
-       ck = Gk(7791);
+     var EF = yF(705),
+       VF = yF(2389),
+       UF = yF(7760);
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L352-L355` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L311-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L311-L314) · [Before (L352-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L352-L355)

```diff
-         Sj: 1,
-         cmk: 2,
-         xmk: 3,
-         Je: 4
+         Ar: 1,
+         ILF: 2,
+         DLF: 3,
+         OC: 4
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L410` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L369) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L410)

```diff
-         kk[mk + 6] !== Jk.Je && (null === (Gk = this.rings) || void 0 === Gk || Gk.steps.push(kk, mk))
+         FF[LF + 6] !== uF.OC && (null === (yF = this.rings) || void 0 === yF || yF.steps.push(FF, LF))
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L441` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L400) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L441)

```diff
-         return [`look records (${this.startedClient}): ${Mk.join(",")}`, ...null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${nk.join(",")}`, ...null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.event … [truncated]
+         return [`look records (${this.startedClient}): ${AF.join(",")}`, ...null !== (FF = null === yF || void 0 === yF ? void 0 : yF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${CF.join(",")}`, ...null !== (LF = null === yF || void 0 === yF ? void 0 : yF.event … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L450` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L409) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L450)

```diff
-             const ck = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.rows(Qk, hk)) && void 0 !== Gk ? Gk : [];
+             const UF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.rows(EF, VF)) && void 0 !== yF ? yF : [];
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L458-L459` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L417-L418) · [Before (L458-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L458-L459)

```diff
-           version: Qk.c,
-           client: null !== (Gk = this.startedClient) && void 0 !== Gk ? Gk : "not started",
+           version: EF.d,
+           client: null !== (yF = this.startedClient) && void 0 !== yF ? yF : "not started",
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L470` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L429) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L470)

```diff
-           he: null !== document.pointerLockElement,
+           BC: null !== document.pointerLockElement,
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L485` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L444) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L485)

```diff
-         (0, hk.c)(new Blob([mk], {
+         (0, VF.b)(new Blob([LF], {
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L491` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L450) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L491)

```diff
-   45244: (kk, mk, Gk) => {
+   45386: (FF, LF, yF) => {
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L503-L506` → after: `L462-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L462-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L462-L465) · [Before (L503-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L503-L506)

```diff
-       b: () => ck,
-       f: () => xk,
-       j: () => hk,
-       k: () => Qk
+       e: () => UF,
+       g: () => ZF,
+       k: () => VF,
+       n: () => EF
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L512` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L471) · [Before (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L512)

```diff
-   54220: (kk, mk, Gk) => {
+   54232: (FF, LF, yF) => {
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L514` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L473) · [Before (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L514)

```diff
-       return mk < 0 || kk < mk ? kk : kk - mk
+       return LF < 0 || FF < LF ? FF : FF - LF
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L517` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L476) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L517)

```diff
-       b: () => Qk
+       c: () => EF
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L520` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L479) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L520)

```diff
-   13151: (kk, mk, Gk) => {
+   13127: (FF, LF, yF) => {
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L522` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L481) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L522)

```diff
-       b: () => xk
+       e: () => ZF
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L524-L526` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L483-L485) · [Before (L524-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L524-L526)

```diff
-     var Qk = Gk(19),
-       hk = Gk(1109),
-       ck = Gk(110);
+     var EF = yF(15),
+       VF = yF(1070),
+       UF = yF(104);
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L530` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L489) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L530)

```diff
-       return Qk.b.get("isTouchScreen") || (0, ck.isMobile)() ? (0, hk.s)(kk) : kk.mouseSensitivity
+       return EF.b.get("isTouchScreen") || (0, UF.isMobile)() ? (0, VF.w)(FF) : FF.mouseSensitivity
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L492) · [Before (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-   12995: (kk, mk, Gk) => {
+   12972: (FF, LF, yF) => {
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L535` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L494-L495) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535)

```diff
-       d: () => hk,
+       b: () => VF,
+       e: () => ZF,
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L537-L538` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L497) · [Before (L537-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L537-L538)

```diff
-       k: () => Hk,
-       m: () => Jk
+       l: () => uF
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L540` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L499) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L540)

```diff
-     var Qk = Gk(27);
+     var EF = yF(22);
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L549` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L508) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L549)

```diff
-       kk !== ck && (ck = kk, Qk.l.Ij(hk, kk))
+       FF !== UF && (UF = FF, EF.j.Hr(VF, FF))
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L556` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L515) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L556)

```diff
-   54213: (kk, mk, Gk) => {
+   54223: (FF, LF, yF) => {
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L558-L559` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L517-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L517-L518) · [Before (L558-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558-L559)

```diff
-       c: () => Qk,
-       f: () => hk
+       d: () => EF,
+       e: () => VF
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L568` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L527) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L568)

```diff
-   43988: (kk, mk, Gk) => {
+   44070: (FF, LF, yF) => {
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L570-L572` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L529-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L529-L531) · [Before (L570-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L570-L572)

```diff
-       d: () => dk,
-       f: () => Jk,
-       g: () => Hk
+       b: () => HF,
+       e: () => uF,
+       f: () => pF
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L574-L575` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L533-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L533-L534) · [Before (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L574-L575)

```diff
-     var Qk = Gk(1494),
-       hk = Gk(43969);
+     var EF = yF(1533),
+       VF = yF(44048);
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L581` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L540) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L581)

```diff
-       if (Gk === hk.Hc) return;
+       if (yF === VF.Ac) return;
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L586` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L545) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L586)

```diff
-       return (0, Qk.c)(Jk, !1, Hk === hk.Ld ? null : Hk)
+       return (0, EF.e)(uF, !1, pF === VF.Ld ? null : pF)
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L591` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L550) · [Before (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L591)

```diff
-       if (Qk.length > hk.Gb) return !1;
+       if (EF.length > VF.xb) return !1;
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L598` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L557) · [Before (L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L598)

```diff
-       if (xk === hk.Hc) return;
+       if (ZF === VF.Ac) return;
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L603` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L603)

```diff
-   39041: (kk, mk, Gk) => {
+   39205: (FF, LF, yF) => {
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L606` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L565) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L606)

```diff
-       d: () => Jk
+       f: () => uF
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L608` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L567) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L608)

```diff
-     var Qk = Gk(19);
+     var EF = yF(15);
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L624` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L583) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L624)

```diff
-       }()) && void 0 !== kk ? kk : Hk() ? 0 : hk
+       }()) && void 0 !== FF ? FF : pF() ? 0 : VF
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L627` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L586) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L627)

```diff
-   45242: (kk, mk, Gk) => {
+   45379: (FF, LF, yF) => {
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L633` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592) · [Before (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L633)

```diff
-       drainTextRerasters: () => oj.e,
+       drainTextRerasters: () => Qr.c,
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L640-L641` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L599-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L599-L600) · [Before (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L640-L641)

```diff
-       loadTextIcons: () => oj.h,
-       rasterText: () => Cj.b,
+       loadTextIcons: () => Qr.e,
+       rasterText: () => vr.c,
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L643-L645` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L602-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L602-L604) · [Before (L643-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643-L645)

```diff
-       readDrawCensus: () => Ue.d,
-       setTextHost: () => oj.m,
-       setTextLocalPlayer: () => oj.p,
+       readDrawCensus: () => NJ.h,
+       setTextHost: () => Qr.q,
+       setTextLocalPlayer: () => Qr.t,
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L650-L651` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L609-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L609-L610) · [Before (L650-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L650-L651)

```diff
-       textChanged: () => oj.v,
-       warmText: () => Cj.h,
+       textChanged: () => Qr.x,
+       warmText: () => vr.i,
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L656-L658` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L615-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L615-L617) · [Before (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L656-L658)

```diff
-       hk = (Gk(42118), Gk(1298)),
-       ck = Gk(42469),
-       xk = Gk(450);
+       VF = (yF(42246), yF(1309)),
+       UF = yF(42566),
+       ZF = yF(439);
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L660-L675` → after: `L619-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L619-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L619-L634) · [Before (L660-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L660-L675)

```diff
-     var Jk = Gk(27),
-       dk = Gk(6398),
-       Zk = Gk(42463),
-       jk = Gk(1542),
-       Mk = Gk(732),
-       nk = Gk(456),
-       ek = Gk(741);
-     const Xk = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ek.k.map((kk => `${kk} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
-     var Uk = Gk(7786),
-       gk = Gk(41746),
-       lk = Gk(43969);
-     const pk = lk.Mb / 4,
-       qk = lk.m.PlaySound,
-       Ck = lk.m.SoundReset,
-       Rk = Uk.ob.ReplayFailed,
-       Pk = Uk.ob.RecorderEvent;
+     var uF = yF(22),
+       HF = yF(6383),
+       NF = yF(42561),
+       rF = yF(1591),
+       AF = yF(691),
+       CF = yF(441),
+       JF = yF(693);
+     const GF = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...JF.t.map((FF => `${FF} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
+     var eF = yF(7751),
+       bF = yF(41883),
+       vF = yF(44048);
+     const QF = vF.Bb / 4,
+       MF = vF.r.PlaySound,
+       wF = vF.r.SoundReset,
+       aF = eF.lb.ReplayFailed,
+       RF = eF.lb.RecorderEvent;
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L679` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L638) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L679)

```diff
-         this.core = kk, this.memory = mk, this.audio = Gk, this.serverIds = new Int32Array(256).fill(lk._c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = FF, this.memory = LF, this.audio = yF, this.serverIds = new Int32Array(256).fill(vF.Wc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L684` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L684)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.Y5(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.gFF(), this.ensureViews()), this.scratchPtr
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L697` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L656) · [Before (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L697)

```diff
-         return lk.r.localId(this.apiView, 0)
+         return vF.v.localId(this.apiView, 0)
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L700` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L659) · [Before (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L700)

```diff
-         return lk.r.localDeaths(this.apiView, 0)
+         return vF.v.localDeaths(this.apiView, 0)
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L704-L706` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L663-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L663-L665) · [Before (L704-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L704-L706)

```diff
-           mk = lk.r.entRenderPtr(kk, 0),
-           Gk = lk.r.entVisPtr(kk, 0),
-           Qk = lk.r.entCapacity(kk, 0);
+           LF = vF.v.entRenderPtr(FF, 0),
+           yF = vF.v.entVisPtr(FF, 0),
+           EF = vF.v.entCapacity(FF, 0);
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L711` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L670) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L711)

```diff
-           this.renderCapacity = kk && hk ? Qk : 0, this.render = kk && hk ? kk : new Float32Array(0), this.vis = kk && hk ? hk : new Uint8Array(0)
+           this.renderCapacity = FF && VF ? EF : 0, this.render = FF && VF ? FF : new Float32Array(0), this.vis = FF && VF ? VF : new Uint8Array(0)
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L716` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L675) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L716)

```diff
-           return (0, gk.r)(kk, this.memory().buffer, mk, Gk, Qk)
+           return (0, bF.q)(FF, this.memory().buffer, LF, yF, EF)
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L723` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682) · [Before (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L723)

```diff
-           return (0, gk.g)(this.memory().buffer, kk, mk, Gk, Qk)
+           return (0, bF.f)(this.memory().buffer, FF, LF, yF, EF)
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L731` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L690) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L731)

```diff
-         return (null === Qk || void 0 === Qk ? void 0 : Qk.buffer) === this.memory().buffer && Qk.byteOffset === Gk && Qk.byteLength >= kk ? Qk : (this.scratchView = this.memoryData(Gk, kk, 8, mk), this.scratchView)
+         return (null === EF || void 0 === EF ? void 0 : EF.buffer) === this.memory().buffer && EF.byteOffset === yF && EF.byteLength >= FF ? EF : (this.scratchView = this.memoryData(yF, FF, 8, LF), this.scratchView)
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L734` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L693) · [Before (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L734)

```diff
-         this.keepCorruption(new gk.e(kk))
+         this.keepCorruption(new bF.c(FF))
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L737` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L696) · [Before (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L737)

```diff
-         if (!(kk instanceof gk.e)) throw kk;
+         if (!(FF instanceof bF.c)) throw FF;
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L756` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L715) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L756)

```diff
-           if (Gk === lk.m.EntitySpawned) {
+           if (yF === vF.r.EntitySpawned) {
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L758-L762` → after: `L717-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L717-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L717-L721) · [Before (L758-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L758-L762)

```diff
-             if (Qk !== lk.Rb.BYTES) throw Sk(Gk, dk, Qk);
-             const kk = lk.Rb.serverId(ck, hk);
-             this.spawned(kk, lk.Rb.index(ck, hk), lk.Rb.kind(ck, hk)), null === (xk = mk.entityAdded) || void 0 === xk || xk.call(mk, kk)
-           } else if ((Gk === lk.m.ChunkSlot || Gk === lk.m.EntityInfoChanged) && !(0, lk.ae)(Gk, ck, hk, Qk, mk)) throw Sk(Gk, dk, Qk);
-           dk = hk + (0, Uk.Le)(Qk)
+             if (EF !== vF.Eb.BYTES) throw kF(yF, HF, EF);
+             const FF = vF.Eb.serverId(UF, VF);
+             this.spawned(FF, vF.Eb.index(UF, VF), vF.Eb.kind(UF, VF)), null === (ZF = LF.entityAdded) || void 0 === ZF || ZF.call(LF, FF)
+           } else if ((yF === vF.r.ChunkSlot || yF === vF.r.EntityInfoChanged) && !(0, vF.ae)(yF, UF, VF, EF, LF)) throw kF(yF, HF, EF);
+           HF = VF + (0, eF.Qe)(EF)
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L768` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L727) · [Before (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L768)

```diff
-           throw Jk instanceof gk.e && (this.corruption ??= Jk), Jk
+           throw uF instanceof bF.c && (this.corruption ??= uF), uF
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L778-L779` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L737-L738) · [Before (L778-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L778-L779)

```diff
-           if ((65535 & kk) === lk.m.EntityDespawned && kk >>> 16 === lk.Rb.BYTES) {
-             const kk = lk.Rb.serverId(Gk, ck);
+           if ((65535 & FF) === vF.r.EntityDespawned && FF >>> 16 === vF.Eb.BYTES) {
+             const FF = vF.Eb.serverId(yF, UF);
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L781` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L740) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L781)

```diff
-             if (this.despawned(kk, lk.Rb.index(Gk, ck))) null === (Qk = mk.entityRemoved) || void 0 === Qk || Qk.call(mk, kk)
+             if (this.despawned(FF, vF.Eb.index(yF, UF))) null === (EF = LF.entityRemoved) || void 0 === EF || EF.call(LF, FF)
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L783` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L742) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L783)

```diff
-           hk = ck + (0, Uk.Le)(kk >>> 16)
+           VF = UF + (0, eF.Qe)(FF >>> 16)
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L804-L805` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L763-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L763-L764) · [Before (L804-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L804-L805)

```diff
-             let dk = Tk + (0, Uk.Le)(Ik);
-             for (Hk++; dk < Qk && Hk < hk.length && ck[Hk] === dk && Jk.joins(hk[Hk]);) dk += Uk.kb + (0, Uk.Le)(xk.getUint32(dk, !0) >>> 16), Hk++;
+             let HF = tF + (0, eF.Qe)(fF);
+             for (pF++; HF < EF && pF < VF.length && UF[pF] === HF && uF.joins(VF[pF]);) HF += eF.kb + (0, eF.Qe)(ZF.getUint32(HF, !0) >>> 16), pF++;
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L815` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L774) · [Before (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L815)

```diff
-           else if (ik === Uk.ob.LocalPlayerBound) {
+           else if (gF === eF.lb.LocalPlayerBound) {
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L817` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L776) · [Before (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L817)

```diff
-             if (Ik !== Uk.Yb) throw Sk(ik, Lk, Ik);
+             if (fF !== eF.fc) throw kF(gF, qF, fF);
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L819` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L778) · [Before (L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L819)

```diff
-           } else if (ik === Uk.ob.LocalHurt) {
+           } else if (gF === eF.lb.LocalHurt) {
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L821` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L780) · [Before (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L821)

```diff
-             if (Ik !== Uk.Xb) throw Sk(ik, Lk, Ik);
+             if (fF !== eF.cc) throw kF(gF, qF, fF);
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L823` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L782) · [Before (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L823)

```diff
-           } else if (ik === Uk.ob.AttackHit) {
+           } else if (gF === eF.lb.AttackHit) {
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L825` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L784) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L825)

```diff
-             if (Ik !== Uk.o) throw Sk(ik, Lk, Ik);
+             if (fF !== eF.l) throw kF(gF, qF, fF);
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L830-L831` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L789-L790) · [Before (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L830-L831)

```diff
-             null === (jk = mk.attackHit) || void 0 === jk || jk.call(mk, kk, Gk, Qk, 0 !== (hk & Uk.B.Crit), 0 !== (hk & Uk.B.HitSelf))
-           } else if (ik === Uk.ob.PhysicsType) {
+             null === (rF = LF.attackHit) || void 0 === rF || rF.call(LF, FF, yF, EF, 0 !== (VF & eF.w.Crit), 0 !== (VF & eF.w.HitSelf))
+           } else if (gF === eF.lb.PhysicsType) {
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L833` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L792) · [Before (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L833)

```diff
-             if (Ik !== Uk.yc) throw Sk(ik, Lk, Ik);
+             if (fF !== eF.Gc) throw kF(gF, qF, fF);
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L835` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L794) · [Before (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L835)

```diff
-           } else if (ik === Uk.ob.VehicleEffect) {
+           } else if (gF === eF.lb.VehicleEffect) {
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L840` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L799) · [Before (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L840)

```diff
-           } else if (ik === Uk.ob.ZoomChanged) {
+           } else if (gF === eF.lb.ZoomChanged) {
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L842` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L801) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L842)

```diff
-             if (Ik !== Uk.ne) throw Sk(ik, Lk, Ik);
+             if (fF !== eF.ve) throw kF(gF, qF, fF);
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L844` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L803) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L844)

```diff
-           } else if (ik === Uk.ob.ZoomDisabled) {
+           } else if (gF === eF.lb.ZoomDisabled) {
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L848` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L807) · [Before (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L848)

```diff
-           } else if (ik === Uk.ob.BhopDisabled) {
+           } else if (gF === eF.lb.BhopDisabled) {
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L852` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L811) · [Before (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L852)

```diff
-           } else if (ik === Uk.ob.GameCamera) {
+           } else if (gF === eF.lb.GameCamera) {
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L855` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L814) · [Before (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L855)

```diff
-           } else if (ik === lk.m.ChunkSlot || ik === lk.m.EntityInfoChanged);
+           } else if (gF === vF.r.ChunkSlot || gF === vF.r.EntityInfoChanged);
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L863` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L822) · [Before (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L863)

```diff
-           } else if (ik >= lk.od && ik <= lk.qd && ik !== Uk.ob.EnvLighting) {
+           } else if (gF >= vF.ed && gF <= vF.fd && gF !== eF.lb.EnvLighting) {
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L871` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L830) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L871)

```diff
-           Lk = Tk + (0, Uk.Le)(Ik)
+           qF = tF + (0, eF.Qe)(fF)
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L878` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L837) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L878)

```diff
-         const mk = lk.r.audioViewPtr(this.apiView, 0),
+         const LF = vF.v.audioViewPtr(this.apiView, 0),
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L881` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L840) · [Before (L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L881)

```diff
-         (null === (kk = Qk) || void 0 === kk ? void 0 : kk.buffer) === Gk && Qk.byteOffset === mk || (Qk = (0, gk.g)(Gk, mk, lk.v.BYTES, 8, "the audio view"), this.audioView = Qk), Qk && this.audio.applyListener(Qk)
+         (null === (FF = EF) || void 0 === FF ? void 0 : FF.buffer) === yF && EF.byteOffset === LF || (EF = (0, bF.f)(yF, LF, vF.x.BYTES, 8, "the audio view"), this.audioView = EF), EF && this.audio.applyListener(EF)
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L884` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L843) · [Before (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L884)

```diff
-         return this.indexById.get("number" === typeof kk ? kk : +kk)
+         return this.indexById.get("number" === typeof FF ? FF : +FF)
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L887` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L846) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L887)

```diff
-         return kk !== lk._c && kk === lk.r.localId(this.apiView, 0)
+         return FF !== vF.Wc && FF === vF.v.localId(this.apiView, 0)
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L891` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L850) · [Before (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L891)

```diff
-         return this.readPosition("number" === typeof kk ? kk : +kk, mk) ? mk : null
+         return this.readPosition("number" === typeof FF ? FF : +FF, LF) ? LF : null
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L896` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L855) · [Before (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L896)

```diff
-           for (let kk = 0; kk < 3; kk++) mk[kk] = lk.r.localPos(Gk, 0, kk);
+           for (let FF = 0; FF < 3; FF++) LF[FF] = vF.v.localPos(yF, 0, FF);
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L906` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L865) · [Before (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L906)

```diff
-         for (let ck = 0; ck < 3; ck++) mk[ck] = this.render[hk + ck] + lk.r.origin(Gk, 0, ck);
+         for (let UF = 0; UF < 3; UF++) LF[UF] = this.render[VF + UF] + vF.v.origin(yF, 0, UF);
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L917` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L876) · [Before (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L917)

```diff
-         return 0 === Gk ? null : 0 !== (Gk & lk.Yd.Alive)
+         return 0 === yF ? null : 0 !== (yF & vF._d.Alive)
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L921` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L880) · [Before (L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L921)

```diff
-         return void 0 === mk ? this.isLocal("number" === typeof kk ? kk : +kk) ? "Player" : null : Ik(this.kinds[mk])
+         return void 0 === LF ? this.isLocal("number" === typeof FF ? FF : +FF) ? "Player" : null : fF(this.kinds[LF])
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L924` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L883) · [Before (L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L924)

```diff
-         if (mk >= 1048576) throw new gk.e(`entity ${kk} spawned at index ${mk}`);
+         if (LF >= 1048576) throw new bF.c(`entity ${FF} spawned at index ${LF}`);
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L929` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L888) · [Before (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L929)

```diff
-         return this.indexById.get(kk) === mk && (this.indexById.delete(kk), Gk = !0), mk < this.serverIds.length && this.serverIds[mk] === kk && (this.serverIds[mk] = lk._c, this.kinds[mk] = 0, this.idStr[mk] = null), Gk
+         return this.indexById.get(FF) === LF && (this.indexById.delete(FF), yF = !0), LF < this.serverIds.length && this.serverIds[LF] === FF && (this.serverIds[LF] = vF.Wc, this.kinds[LF] = 0, this.idStr[LF] = null), yF
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L936` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L895) · [Before (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L936)

```diff
-         const Qk = new Int32Array(Gk).fill(lk._c);
+         const EF = new Int32Array(yF).fill(vF.Wc);
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L948` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L907) · [Before (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L948)

```diff
-         this.buffer = kk, this.viewPtr < 0 && (this.viewPtr = this.core.Iy()), this.view = new DataView(kk, this.viewPtr, lk.r.BYTES), this.rereadDirectory()
+         this.buffer = FF, this.viewPtr < 0 && (this.viewPtr = this.core.o_()), this.view = new DataView(FF, this.viewPtr, vF.v.BYTES), this.rereadDirectory()
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L953` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L912) · [Before (L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L953)

```diff
-       return kk >>> lk.d === lk.p.Item
+       return FF >>> vF.d === vF.t.Item
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L958` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L917) · [Before (L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L958)

```diff
-       const Qk = kk & lk.e;
+       const EF = FF & vF.g;
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L960-L964` → after: `L919-L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L919-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L919-L923) · [Before (L960-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L960-L964)

```diff
-         case lk.p.Lifeform:
-           return null !== (mk = Mk.g[Qk]) && void 0 !== mk ? mk : null;
-         case lk.p.Throwable:
-           return null !== (Gk = Xk[Qk]) && void 0 !== Gk ? Gk : null;
-         case lk.p.Mesh:
+         case vF.t.Lifeform:
+           return null !== (LF = AF.e[EF]) && void 0 !== LF ? LF : null;
+         case vF.t.Throwable:
+           return null !== (yF = GF[EF]) && void 0 !== yF ? yF : null;
+         case vF.t.Mesh:
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L966` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L925) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L966)

```diff
-         case lk.p.Audio:
+         case vF.t.Audio:
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L968` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L927) · [Before (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L968)

```diff
-         case lk.p.Item:
+         case vF.t.Item:
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L977` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L936) · [Before (L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L977)

```diff
-       if (Gk < Uk.Yd.HEAD_BYTES) return null;
+       if (yF < eF.be.HEAD_BYTES) return null;
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L981-L982` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L940-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L940-L941) · [Before (L981-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L981-L982)

```diff
-         xk = Uk.Yd.HEAD_BYTES + (0, Uk.Le)(hk);
-       if (Qk !== Uk.Yd.UPDATE && Qk !== Uk.Yd.REMOVE || hk > Gk || xk + ck > Gk) return null;
+         ZF = eF.be.HEAD_BYTES + (0, eF.Qe)(VF);
+       if (EF !== eF.be.UPDATE && EF !== eF.be.REMOVE || VF > yF || ZF + UF > yF) return null;
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L989` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L948) · [Before (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L989)

```diff
-         name: Hk(Uk.Yd.HEAD_BYTES, hk),
+         name: pF(eF.be.HEAD_BYTES, VF),
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L995-L1005` → after: `L954-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L954-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L954-L964) · [Before (L995-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L995-L1005)

```diff
-       return new gk.e(`event ${kk} at ${mk} of ${Gk} bytes`)
-     }
-     var uk = Gk(42649),
-       Dk = Gk(434);
-     var ak = Gk(38854),
-       wk = Gk(42489),
-       Ek = Gk(2590),
-       Yk = Gk(12781),
-       Ok = Gk(44323),
-       Kk = Gk(2542),
-       bk = Gk(42382);
+       return new bF.c(`event ${FF} at ${LF} of ${yF} bytes`)
+     }
+     var PF = yF(42738),
+       nF = yF(419);
+     var IF = yF(38998),
+       DF = yF(42586),
+       WF = yF(2655),
+       KF = yF(12761),
+       cF = yF(44407),
+       mF = yF(2589),
+       hF = yF(42484);
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1042` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1001) · [Before (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1042)

```diff
-     var em = Gk(42704);
+     var CL = yF(42789);
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1047` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1006) · [Before (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1047)

```diff
-       return Math.abs(mk - hk) < 1e-9 ? mk : hk
+       return Math.abs(LF - VF) < 1e-9 ? LF : VF
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1051` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1010) · [Before (L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1051)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pY = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.bK = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1096` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1055) · [Before (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1096)

```diff
-           this.phase = "hold", this.pY = 0, Qk = Math.max(0, kk - hk), Gk = !0
+           this.phase = "hold", this.bK = 0, EF = Math.max(0, FF - VF), yF = !0
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1100-L1101` → after: `L1059-L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1059-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1059-L1060) · [Before (L1100-L1101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1100-L1101)

```diff
-           this.pY += Qk;
-           const kk = Math.min(this.pY - this.holdMs, this.sinceTurnMs - mm);
+           this.bK += EF;
+           const FF = Math.min(this.bK - this.holdMs, this.sinceTurnMs - FL);
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1109-L1110` → after: `L1068-L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1068-L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1068-L1069) · [Before (L1109-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109-L1110)

```diff
-       mY: 0,
-       ZY: 0
+       rK: 0,
+       GK: 0
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1146` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1105) · [Before (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146)

```diff
-       return "string" === typeof kk ? kk : qm(kk, 3) ? Im(kk) : void 0
+       return "string" === typeof FF ? FF : QL(FF, 3) ? fL(FF) : void 0
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1172` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1131) · [Before (L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1172)

```diff
-       if (void 0 !== kk) return "string" === typeof kk ? om.includes(kk) ? kk : void 0 : qm(kk, 4) ? [Lm(kk[0], 0, 1, 0), Lm(kk[1], jm, Mm, 0), Lm(kk[2], 0, 1, 1), Lm(kk[3], jm, Mm, 1)] : "linear"
+       if (void 0 !== FF) return "string" === typeof FF ? wL.includes(FF) ? FF : void 0 : QL(FF, 4) ? [qL(FF[0], 0, 1, 0), qL(FF[1], NL, rL, 0), qL(FF[2], 0, 1, 1), qL(FF[3], NL, rL, 1)] : "linear"
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1192` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1151) · [Before (L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1192)

```diff
-         holdMs: Lm(null !== (mk = kk.holdMs) && void 0 !== mk ? mk : 0, 0, Gk, 0),
+         holdMs: qL(null !== (LF = FF.holdMs) && void 0 !== LF ? LF : 0, 0, yF, 0),
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1229-L1230` → after: `L1188-L1189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1188-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1188-L1189) · [Before (L1229-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1229-L1230)

```diff
-     var Nm = Gk(42706),
-       Wm = Gk(42199);
+     var BL = yF(42796),
+       oL = yF(42312);
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1238` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1197) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1238)

```diff
-       return null !== (Gk = kk.fov) && void 0 !== Gk ? Gk : mk.getDefaultFov()
+       return null !== (yF = FF.fov) && void 0 !== yF ? yF : LF.getDefaultFov()
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1253` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1212) · [Before (L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1253)

```diff
-         this.settings = kk, this.hM = mk, this.targets = Gk, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.qD = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = FF, this.zr = LF, this.targets = yF, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.eD = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1257-L1260` → after: `L1216-L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1216-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1216-L1219) · [Before (L1257-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1257-L1260)

```diff
-           heading: (0, bk.u)((0, Kk.j)(null !== (hk = kk.viewHeading) && void 0 !== hk ? hk : 0)),
-           pitch: (0, bk.i)((0, Kk.j)(null !== (ck = kk.viewElevation) && void 0 !== ck ? ck : 45))
-         }, this.closestDistance = null !== (xk = kk.closestDistance) && void 0 !== xk ? xk : Math.min(6, null !== (Hk = kk.furthestDistance) && void 0 !== Hk ? Hk : 1 / 0), this.furthestDistance = null !== (Jk = kk.furthestDistance) && void 0 !== Jk ? Jk : Math.max(64, this.close … [truncated]
-         const dk = (0, bk.e)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, hF.q)((0, mF.h)(null !== (VF = FF.viewHeading) && void 0 !== VF ? VF : 0)),
+           pitch: (0, hF.k)((0, mF.h)(null !== (UF = FF.viewElevation) && void 0 !== UF ? UF : 45))
+         }, this.closestDistance = null !== (ZF = FF.closestDistance) && void 0 !== ZF ? ZF : Math.min(6, null !== (pF = FF.furthestDistance) && void 0 !== pF ? pF : 1 / 0), this.furthestDistance = null !== (uF = FF.furthestDistance) && void 0 !== uF ? uF : Math.max(64, this.close … [truncated]
+         const HF = (0, hF.i)(this.base.heading, this.base.pitch, this.forward),
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1267-L1270` → after: `L1226-L1229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1226-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1226-L1229) · [Before (L1267-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1267-L1270)

```diff
-         this.placeGoal(null !== (Qk = this.settings.fov) && void 0 !== Qk ? Qk : this.hM.getBaseFov()), this.goal[4] = (0, bk.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const ck = null !== (hk = this.settings.smoothMs) && void 0 !== hk ? hk : 400;
-         !this.started || ck < 1 ? (Vm(this.goal, this.smoothed), this.qD.fill(0), this.started = !0) : Am(this.smoothed, this.qD, this.goal, ck, kk), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, bk.i)(this.smoothed[5]), mk.apply(this.angles, Gk);
-         const xk = (0, bk.e)(Gk.heading, Gk.pitch, this.forward);
+         this.placeGoal(null !== (EF = this.settings.fov) && void 0 !== EF ? EF : this.zr.getBaseFov()), this.goal[4] = (0, hF.u)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const UF = null !== (VF = this.settings.smoothMs) && void 0 !== VF ? VF : 400;
+         !this.started || UF < 1 ? (sL(this.goal, this.smoothed), this.eD.fill(0), this.started = !0) : lL(this.smoothed, this.eD, this.goal, UF, FF), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, hF.k)(this.smoothed[5]), LF.apply(this.angles, yF);
+         const ZF = (0, hF.i)(yF.heading, yF.pitch, this.forward);
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1272` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1231) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1272)

```diff
-         Gk.fov = zm(this.settings, this.hM)
+         yF.fov = SL(this.settings, this.zr)
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1275` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1234) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1275)

```diff
-         kk instanceof ym && (Vm(kk.goal, this.goal), Vm(kk.smoothed, this.smoothed), Vm(kk.qD, this.qD), this.framedTargets = kk.framedTargets, this.started = kk.started)
+         FF instanceof OL && (sL(FF.goal, this.goal), sL(FF.smoothed, this.smoothed), sL(FF.eD, this.eD), this.framedTargets = FF.framedTargets, this.started = FF.started)
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1278` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1237) · [Before (L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1278)

```diff
-         this.qD.fill(0), this.started = !1
+         this.eD.fill(0), this.started = !1
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1289` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1248) · [Before (L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1289)

```diff
-           const kk = this.targets.aimPoint(this.hM.localPlayerId);
+           const FF = this.targets.aimPoint(this.zr.localPlayerId);
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1305-L1308` → after: `L1264-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1264-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1264-L1267) · [Before (L1305-L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1305-L1308)

```diff
-         const ck = Math.tan((0, Kk.j)(kk) / 2),
-           xk = Math.atan(ck * (!0 === this.settings.letterbox ? Wm.i : 1)),
-           Hk = Math.atan(ck * this.hM.getAspectRatio()),
-           Jk = (hk + (null !== (mk = this.settings.padding) && void 0 !== mk ? mk : 2)) / Math.sin(Math.min(xk, Hk));
+         const UF = Math.tan((0, mF.h)(FF) / 2),
+           ZF = Math.atan(UF * (!0 === this.settings.letterbox ? oL.f : 1)),
+           pF = Math.atan(UF * this.zr.getAspectRatio()),
+           uF = (VF + (null !== (LF = this.settings.padding) && void 0 !== LF ? LF : 2)) / Math.sin(Math.min(ZF, pF));
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1320` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1279) · [Before (L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1320)

```diff
-         this.limits = kk, this.yawOffset = 0, this.pitchOffset = 0, this.jK = 0, this.pointedAt = null
+         this.limits = FF, this.yawOffset = 0, this.pitchOffset = 0, this.pB = 0, this.pointedAt = null
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1323` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1282) · [Before (L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1323)

```diff
-         this.limits && (this.yawOffset = kk.yawOffset, this.pitchOffset = kk.pitchOffset, this.jK = kk.jK)
+         this.limits && (this.yawOffset = FF.yawOffset, this.pitchOffset = FF.pitchOffset, this.pB = FF.pB)
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1328-L1330` → after: `L1287-L1289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1287-L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1287-L1289) · [Before (L1328-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1328-L1330)

```diff
-         const Qk = Number.isFinite(mk.mY) ? mk.mY : 0,
-           hk = Number.isFinite(mk.ZY) ? mk.ZY : 0;
-         if (mk.pointedAt) this.jK = 0, this.pointedAt = {
+         const EF = Number.isFinite(LF.rK) ? LF.rK : 0,
+           VF = Number.isFinite(LF.GK) ? LF.GK : 0;
+         if (LF.pointedAt) this.pB = 0, this.pointedAt = {
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1334` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1293) · [Before (L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1334)

```diff
-         else if (0 !== Qk || 0 !== hk) this.jK = 0, this.yawOffset += Qk, this.pitchOffset += hk;
+         else if (0 !== EF || 0 !== VF) this.pB = 0, this.yawOffset += EF, this.pitchOffset += VF;
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1336-L1337` → after: `L1295-L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1295-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1295-L1296) · [Before (L1336-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1336-L1337)

```diff
-           const mk = Math.max(0, this.jK + kk - 200) - Math.max(0, this.jK - 200);
-           if (this.jK += kk, void 0 !== Gk.returnMs && mk > 0) {
+           const LF = Math.max(0, this.pB + FF - 200) - Math.max(0, this.pB - 200);
+           if (this.pB += FF, void 0 !== yF.returnMs && LF > 0) {
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1345` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1304) · [Before (L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1345)

```diff
-         if (kk.maxYaw >= 180) this.yawOffset = (0, bk.y)(0, this.yawOffset);
+         if (FF.maxYaw >= 180) this.yawOffset = (0, hF.t)(0, this.yawOffset);
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1347` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1306) · [Before (L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1347)

```diff
-           const mk = (0, Kk.j)(kk.maxYaw);
+           const LF = (0, mF.h)(FF.maxYaw);
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1350` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1309) · [Before (L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1350)

```diff
-         const mk = (0, Kk.j)(kk.maxPitch);
+         const LF = (0, mF.h)(FF.maxPitch);
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1354-L1356` → after: `L1313-L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1313-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1313-L1315) · [Before (L1354-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1354-L1356)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, bk.y)(kk.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - kk.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
-         const Gk = (0, bk.i)(kk.pitch + this.pitchOffset);
-         this.pitchOffset = Gk - kk.pitch, mk.heading = (0, bk.u)(kk.heading + this.yawOffset), mk.pitch = Gk
+         this.pointedAt && this.limits && (this.yawOffset = (0, hF.t)(FF.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - FF.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const yF = (0, hF.k)(FF.pitch + this.pitchOffset);
+         this.pitchOffset = yF - FF.pitch, LF.heading = (0, hF.q)(FF.heading + this.yawOffset), LF.pitch = yF
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1359` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1318) · [Before (L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1359)

```diff
-         mk.heading = (0, bk.u)(kk.heading - this.yawOffset), mk.pitch = (0, bk.i)(kk.pitch - this.pitchOffset)
+         LF.heading = (0, hF.q)(FF.heading - this.yawOffset), LF.pitch = (0, hF.k)(FF.pitch - this.pitchOffset)
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1387` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1346) · [Before (L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1387)

```diff
-       for (let xk = 0; xk < 3; xk++) ck[xk] = hk ? kk[xk] * Qk : Gk[xk] - mk[xk];
+       for (let ZF = 0; ZF < 3; ZF++) UF[ZF] = VF ? FF[ZF] * EF : yF[ZF] - LF[ZF];
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1410-L1413` → after: `L1369-L1372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1369-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1369-L1372) · [Before (L1410-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1410-L1413)

```diff
-       const Hk = ck ? kk : 2 * mk - Gk,
-         Jk = xk ? Gk : 2 * mk - kk,
-         dk = ck ? Qk : hk,
-         Zk = xk ? hk : Qk,
+       const pF = UF ? FF : 2 * LF - yF,
+         uF = ZF ? yF : 2 * LF - FF,
+         HF = UF ? EF : VF,
+         NF = ZF ? VF : EF,
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1432` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1391) · [Before (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1432)

```diff
-       return Math.abs(kk.pitch) >= bk.c
+       return Math.abs(FF.pitch) >= hF.b
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1460` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1419) · [Before (L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1460)

```diff
-         if (ck > 0 && "aim" !== dk && "aim" !== Zk && this.liveTangent(kk, Hk)) return Gk.heading = (0, bk.u)(Hk.heading), void(Gk.pitch = Hk.pitch);
+         if (UF > 0 && "aim" !== HF && "aim" !== NF && this.liveTangent(FF, pF)) return yF.heading = (0, hF.q)(pF.heading), void(yF.pitch = pF.pitch);
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1465-L1467` → after: `L1424-L1426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1424-L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1424-L1426) · [Before (L1465-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1465-L1467)

```diff
-           nk = (0, bk.A)(Hk.heading, Jk.heading),
-           ek = xG(kk, jk ? (0, bk.A)(Hk.heading, this.beforeAngles.heading) : 0, Hk.heading, nk, Mk ? (0, bk.A)(nk, this.afterAngles.heading) : 0, jk, Mk);
-         Gk.heading = (0, bk.u)(ek), Gk.pitch = (0, bk.i)(xG(kk, this.beforeAngles.pitch, Hk.pitch, Jk.pitch, this.afterAngles.pitch, jk, Mk))
+           CF = (0, hF.u)(pF.heading, uF.heading),
+           JF = Vy(FF, rF ? (0, hF.u)(pF.heading, this.beforeAngles.heading) : 0, pF.heading, CF, AF ? (0, hF.u)(CF, this.afterAngles.heading) : 0, rF, AF);
+         yF.heading = (0, hF.q)(JF), yF.pitch = (0, hF.k)(Vy(FF, this.beforeAngles.pitch, pF.pitch, uF.pitch, this.afterAngles.pitch, rF, AF))
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1479` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1438) · [Before (L1479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1479)

```diff
-         if (hk.lookDirection) return (0, bk.m)(hk.lookDirection, Qk), "aim";
+         if (VF.lookDirection) return (0, hF.n)(VF.lookDirection, EF), "aim";
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1482` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1441) · [Before (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1482)

```diff
-           if (kk) return (0, bk.q)(mk, kk, Qk), "aim"
+           if (FF) return (0, hF.p)(LF, FF, EF), "aim"
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1492` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1451) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1492)

```diff
-         return rm(hk) > 1e-9 ? ((0, bk.m)(hk, mk), !0) : !(mG(Gk, Qk) < fm) && ((0, bk.m)(QG(Gk, Qk, kk.u < .5 ? kk.toTangent : kk.fromTangent, hk), mk), !0)
+         return xL(VF) > 1e-9 ? ((0, hF.n)(VF, LF), !0) : !(dL(yF, EF) < YL) && ((0, hF.n)(Ly(yF, EF, FF.u < .5 ? FF.toTangent : FF.fromTangent, VF), LF), !0)
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1497` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1456) · [Before (L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1497)

```diff
-         if (rm(hk) > 1e-9) return (0, bk.m)(hk, {
+         if (xL(VF) > 1e-9) return (0, hF.n)(VF, {
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1501-L1502` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1460-L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1460-L1461) · [Before (L1501-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1501-L1502)

```diff
-         const ck = null !== (Qk = this.restDirectionTo(Gk, Gk + 1, kk, mk)) && void 0 !== Qk ? Qk : this.restDirectionTo(Gk, Gk - 1, kk, mk);
-         return ck ? (0, bk.m)(ck, {
+         const UF = null !== (EF = this.restDirectionTo(yF, yF + 1, FF, LF)) && void 0 !== EF ? EF : this.restDirectionTo(yF, yF - 1, FF, LF);
+         return UF ? (0, hF.n)(UF, {
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1522` → after: `L1481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1481) · [Before (L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1522)

```diff
-       }(kk.lookDirection, mk.lookDirection) : (Qk = kk.lookAt, hk = mk.lookAt, "object" !== typeof Qk || "object" !== typeof hk ? Qk === hk : mG(Qk, hk) < fm);
+       }(FF.lookDirection, LF.lookDirection) : (EF = FF.lookAt, VF = LF.lookAt, "object" !== typeof EF || "object" !== typeof VF ? EF === VF : dL(EF, VF) < YL);
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1549` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1508) · [Before (L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1549)

```diff
-             easing: (0, em.v)(null !== (mk = kk.easing) && void 0 !== mk ? mk : "linear")
+             easing: (0, CL.r)(null !== (LF = FF.easing) && void 0 !== LF ? LF : "linear")
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1563-L1566` → after: `L1522-L1525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1522-L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1522-L1525) · [Before (L1563-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1563-L1566)

```diff
-             const xk = null !== kk && void 0 !== kk ? kk : hG(null !== Gk && void 0 !== Gk ? Gk : mk, mk),
-               Hk = null !== Gk && void 0 !== Gk ? Gk : hG(null !== kk && void 0 !== kk ? kk : mk, mk),
-               Jk = kk ? Qk : hk,
-               dk = Gk ? hk : Qk,
+             const ZF = null !== FF && void 0 !== FF ? FF : yy(null !== yF && void 0 !== yF ? yF : LF, LF),
+               pF = null !== yF && void 0 !== yF ? yF : yy(null !== FF && void 0 !== FF ? FF : LF, LF),
+               uF = FF ? EF : VF,
+               HF = yF ? VF : EF,
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1603` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1562) · [Before (L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1603)

```diff
-         return Gk.index = Qk, Gk.toIndex = hk, Gk.segmentMs = ck, Gk.u = ck > 0 ? (0, em.s)((kk - mk[Qk].timeMs) / ck, mk[Qk].easing) : 1, Gk.curved = this.smooth && ck > 0, Gk.beforeIndex = this.prevNodes[Qk], Gk.afterIndex = this.nextNodes[hk], Gk.beforeMs = this.prevGaps[Qk],  … [truncated]
+         return yF.index = EF, yF.toIndex = VF, yF.segmentMs = UF, yF.u = UF > 0 ? (0, CL.n)((FF - LF[EF].timeMs) / UF, LF[EF].easing) : 1, yF.curved = this.smooth && UF > 0, yF.beforeIndex = this.prevNodes[EF], yF.afterIndex = this.nextNodes[VF], yF.beforeMs = this.prevGaps[EF],  … [truncated]
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1617` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1576) · [Before (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1617)

```diff
-         return null !== (Gk = this.nodes[kk].keyframe.fov) && void 0 !== Gk ? Gk : mk
+         return null !== (yF = this.nodes[FF].keyframe.fov) && void 0 !== yF ? yF : LF
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1622` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1581) · [Before (L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1622)

```diff
-         return Qk >= 0 && Qk <= Gk ? Qk : this.loopMs <= 0 || Gk < 2 ? -1 : Qk < 0 ? Gk - 1 : 1
+         return EF >= 0 && EF <= yF ? EF : this.loopMs <= 0 || yF < 2 ? -1 : EF < 0 ? yF - 1 : 1
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1630` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1589) · [Before (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1630)

```diff
-         const Qk = 0 === kk ? Gk : kk;
+         const EF = 0 === FF ? yF : FF;
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1640` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1599) · [Before (L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1640)

```diff
-         this.hM = kk, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = mk => kk.getEntityPosition(mk), this.readAimP … [truncated]
+         this.zr = FF, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = LF => FF.getEntityPosition(LF), this.readAimP … [truncated]
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1643` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1602) · [Before (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1643)

```diff
-         return "string" !== typeof kk ? qm(kk, 3) ? kk : null : this.resolve(kk, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof FF ? QL(FF, 3) ? FF : null : this.resolve(FF, this.readAimPoint, this.lastAimPoints)
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1646-L1647` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1605-L1606) · [Before (L1646-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1646-L1647)

```diff
-         const mk = "string" === typeof kk ? this.hM.getEntityAimPoint(kk) : kk;
-         return mk && qm(mk, 3) ? mk : null
+         const LF = "string" === typeof FF ? this.zr.getEntityAimPoint(FF) : FF;
+         return LF && QL(LF, 3) ? LF : null
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1653-L1654` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1612-L1613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1612-L1613) · [Before (L1653-L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1653-L1654)

```diff
-         const mk = jG(this.lastHeadings, kk, this.hM.getEntityHeading(kk));
-         return void 0 !== mk ? mk : kk === this.hM.localPlayerId ? 0 : this.heading(this.hM.localPlayerId)
+         const LF = Hy(this.lastHeadings, FF, this.zr.getEntityHeading(FF));
+         return void 0 !== LF ? LF : FF === this.zr.localPlayerId ? 0 : this.heading(this.zr.localPlayerId)
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1658` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1617) · [Before (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1658)

```diff
-         return null !== (mk = jG(this.lastPitches, kk, this.hM.getEntityPitch(kk))) && void 0 !== mk ? mk : 0
+         return null !== (LF = Hy(this.lastPitches, FF, this.zr.getEntityPitch(FF))) && void 0 !== LF ? LF : 0
```
