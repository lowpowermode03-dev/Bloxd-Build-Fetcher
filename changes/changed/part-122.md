# Changed — Bundle Modifications Report (Part 122 / 140)

- **Updated at**: `2026-12-30T13:02 JST`
- **Part**: `122 / 140` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 121](part-121.md) · [Part 123 →](part-123.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (163 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1884` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1884) · [Before (L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1884)

```diff
-             void 0 === hh.noVideo ? this.attachToCanvas(hh) : (0, zb.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = hh.noVideo, this.setVideoStatus("unsupported", null))
+             void 0 === KK.noVideo ? this.attachToCanvas(KK) : (0, Zw.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = KK.noVideo, this.setVideoStatus("unsupported", null))
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1916` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1916) · [Before (L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1916)

```diff
-           console.warn(`Session replay couldn't start its ${xh}; recording DOM and events without it.`, Vh), this.videoUnavailable(`${xh} couldn't start: ${Vh instanceof Error?Vh.message:String(Vh)}`)
+           console.warn(`Session replay couldn't start its ${pK}; recording DOM and events without it.`, aK), this.videoUnavailable(`${pK} couldn't start: ${aK instanceof Error?aK.message:String(aK)}`)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1922) · [Before (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1922)

```diff
-           Oh = (0, Lh.p)(bh),
+           XK = (0, hK.r)(wK),
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1930)

```diff
-         this.beginCapture(kh, Rh), this.joiner = Zh, this.deps.debug.joiner = null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.stats) && void 0 !== Bh ? Bh : null;
+         this.beginCapture(AK, QK), this.joiner = rK, this.deps.debug.joiner = null !== (iK = null === rK || void 0 === rK ? void 0 : rK.stats) && void 0 !== iK ? iK : null;
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1932` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1932) · [Before (L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1932)

```diff
-           oh = (0, ch.d)();
+           UK = (0, ZK.e)();
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1946` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1946) · [Before (L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1946)

```diff
-           journalRecordingId: null !== (xh = null === (Vh = this.deps.journal) || void 0 === Vh ? void 0 : Vh.recordingId) && void 0 !== xh ? xh : null
+           journalRecordingId: null !== (pK = null === (aK = this.deps.journal) || void 0 === aK ? void 0 : aK.recordingId) && void 0 !== pK ? pK : null
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1966) · [Before (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1966)

```diff
-           pausedChanged: cb.k
+           pausedChanged: xw.m
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1987` → after: `L1987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1987) · [Before (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1987)

```diff
-           pausedChanged: cb.k
+           pausedChanged: xw.m
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1994` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1994) · [Before (L1994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1994)

```diff
-           console.error("Session replay video worker error.", bh.message), this.worker === hh && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${bh.message||"it didn't load"}`))
+           console.error("Session replay video worker error.", wK.message), this.worker === KK && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${wK.message||"it didn't load"}`))
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2028) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2028)

```diff
-               atMs: (0, dh.b)(),
+               atMs: (0, bK.e)(),
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2032` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2032) · [Before (L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2032)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${hh.level} (${hh.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${KK.level} (${KK.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043) · [Before (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043)

```diff
-         (0, zb.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = bh, "stopped_error" === hh && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(hh, bh))
+         (0, Zw.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = wK, "stopped_error" === KK && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(KK, wK))
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2046` → after: `L2046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2046) · [Before (L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2046)

```diff
-         this.videoStatus = hh, (0, zb.k)(hh) || (0, qb.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, cb.n)(hh, bh)
+         this.videoStatus = KK, (0, Zw.p)(KK) || (0, Fw.j)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, xw.o)(KK, wK)
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2051` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2051) · [Before (L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2051)

```diff
-         console.warn(`Session replay stats: ${bh} fps encoded, ${hh.encodeWidth}x${hh.encodeHeight} ${hh.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${wK} fps encoded, ${KK.encodeWidth}x${KK.encodeHeight} ${KK.hardwareAcceleration}`)
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2054` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2054) · [Before (L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2054)

```diff
-         (0, zb.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
+         (0, Zw.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2077) · [Before (L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2077)

```diff
-     var Ab = Bh(43258);
+     var lw = iK(43259);
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2080` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2080) · [Before (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2080)

```diff
-         maxBytes: Lh.j
+         maxBytes: hK.m
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2099` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2099) · [Before (L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2099)

```diff
-         const kh = Bh.byteLength <= Mb.maxBytes ? Bh : xh;
+         const AK = iK.byteLength <= nw.maxBytes ? iK : pK;
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2109` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2109) · [Before (L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2109)

```diff
-         if (this.stopped || null === Bh || Bh.atMs <= (null !== (hh = null === (bh = this.queued) || void 0 === bh ? void 0 : bh.atMs) && void 0 !== hh ? hh : -1 / 0)) return;
+         if (this.stopped || null === iK || iK.atMs <= (null !== (KK = null === (wK = this.queued) || void 0 === wK ? void 0 : wK.atMs) && void 0 !== KK ? KK : -1 / 0)) return;
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139) · [Before (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139)

```diff
-         if (this.stopped || null === Vh || Vh.atMs <= (null !== (hh = null === (bh = this.manifest.contents.still) || void 0 === bh ? void 0 : bh.atMs) && void 0 !== hh ? hh : -1 / 0)) return;
+         if (this.stopped || null === aK || aK.atMs <= (null !== (KK = null === (wK = this.manifest.contents.still) || void 0 === wK ? void 0 : wK.atMs) && void 0 !== KK ? KK : -1 / 0)) return;
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2142` → after: `L2142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2142) · [Before (L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2142)

```diff
-         const Oh = null !== (xh = null === kh || void 0 === kh ? void 0 : kh.sequence) && void 0 !== xh ? xh : this.nextSequence,
+         const XK = null !== (pK = null === AK || void 0 === AK ? void 0 : AK.sequence) && void 0 !== pK ? pK : this.nextSequence,
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2154) · [Before (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2154)

```diff
-         }, bh, Eb, this.keepalive)) && void 0 !== Bh ? Bh : null;
+         }, wK, Bw, this.keepalive)) && void 0 !== iK ? iK : null;
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2159` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2159) · [Before (L2159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2159)

```diff
-         } = (0, Ab.j)(hh, bh, Eb);
+         } = (0, lw.g)(KK, wK, Bw);
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2173-L2174` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2173) · [Before (L2173-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2173-L2174)

```diff
-     var hB = Bh(7748),
-       bB = Bh(43261),
+     var wi = iK(7979),
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2176-L2178` → after: `L2175-L2178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2175-L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2175-L2178) · [Before (L2176-L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2176-L2178)

```diff
-       xB = Bh(43282),
-       VB = Bh(10174),
-       kB = Bh(10179);
+       ai = iK(43270),
+       Ai = iK(43287),
+       Xi = iK(10457),
+       Vi = iK(10465);
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2185) · [Before (L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2185)

```diff
-         this.writer = new VB.d((0, dh.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new Xi.c((0, bK.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2188-L2190` → after: `L2188-L2190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2188-L2190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2188-L2190) · [Before (L2188-L2190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2188-L2190)

```diff
-         null !== hh && (this.setActionBits(hh.getActionBits(), (0, dh.b)()), this.setPointerLocked(hh.isPointerLocked(), (0, dh.b)()), this.unsubscribers.push(hh.onKey(((hh, bh, xh, Vh, kh, Oh) => {
-           const vh = (0, kB.f)(hh);
-           kh || !Bh ? this.writer.writeKey(OB(Oh), vh, bh, xh, Vh) : 0 !== vh && null === (0, kB.j)(hh) && this.writer.writeKey(OB(Oh), 0, bh, xh, Vh)
+         null !== KK && (this.setActionBits(KK.getActionBits(), (0, bK.e)()), this.setPointerLocked(KK.isPointerLocked(), (0, bK.e)()), this.unsubscribers.push(KK.onKey(((KK, wK, pK, aK, AK, XK) => {
+           const VK = (0, Vi.g)(KK);
+           AK || !iK ? this.writer.writeKey(ri(XK), VK, wK, pK, aK) : 0 !== VK && null === (0, Vi.h)(KK) && this.writer.writeKey(ri(XK), 0, wK, pK, aK)
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2195-L2197` → after: `L2195-L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2195-L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2195-L2197) · [Before (L2195-L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2195-L2197)

```diff
-         })))), this.unsubscribers.push((0, fb.Cb)((() => {
-           const hh = (0, fb.j)();
-           this.writer.writeFrame((0, dh.b)() - hh, hh), this.framesSinceFpsSample++, bh()
+         })))), this.unsubscribers.push((0, Rw.fb)((() => {
+           const KK = (0, Rw.h)();
+           this.writer.writeFrame((0, bK.e)() - KK, KK), this.framesSinceFpsSample++, wK()
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201) · [Before (L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201)

```diff
-         this.writer.writeState((0, dh.b)(), {
+         this.writer.writeState((0, bK.e)(), {
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2214` → after: `L2214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2214) · [Before (L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2214)

```diff
-         this.writer.writeEvent((0, dh.b)(), hh)
+         this.writer.writeEvent((0, bK.e)(), KK)
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2230` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2230) · [Before (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2230)

```diff
-           bh = (0, dh.b)(),
+           wK = (0, bK.e)(),
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2249` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2249) · [Before (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2249)

```diff
-     var ZB = Bh(43286);
+     var Wi = iK(43294);
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2254-L2256` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2254-L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2254-L2256) · [Before (L2254-L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2254-L2256)

```diff
-         const xh = bh.dryRun ? null : null !== (Bh = hh.partJoiner) && void 0 !== Bh ? Bh : null,
-           Vh = null === xh ? null : (0, Eh.j)(Bb(xh)),
-           Oh = bh.dryRun ? new Ab.e : new Ab.f((0, Jh.b)().segmentUploadUrl, {
+         const pK = wK.dryRun ? null : null !== (iK = KK.partJoiner) && void 0 !== iK ? iK : null,
+           aK = null === pK ? null : (0, nK.g)(iw(pK)),
+           XK = wK.dryRun ? new lw.c : new lw.e((0, DK.c)().segmentUploadUrl, {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2265-L2268` → after: `L2265-L2268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2265-L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2265-L2268) · [Before (L2265-L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2265-L2268)

```diff
-               maxFps: null !== (bh = Ph("replayMaxFps")) && void 0 !== bh ? bh : Oh.maxFps,
-               maxMacroblocks: null !== (Bh = Ph("replayMaxMacroblocks")) && void 0 !== Bh ? Bh : Oh.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (xh = Ph("replayCaptureBudgetMs")) && void 0 !== xh ? xh : Oh.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (Vh = Ph("replayCaptureCostFloorMs")) && void 0 !== Vh ? Vh : Oh.captureFrameCostFloorMs,
+               maxFps: null !== (wK = TK("replayMaxFps")) && void 0 !== wK ? wK : XK.maxFps,
+               maxMacroblocks: null !== (iK = TK("replayMaxMacroblocks")) && void 0 !== iK ? iK : XK.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (pK = TK("replayCaptureBudgetMs")) && void 0 !== pK ? pK : XK.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (aK = TK("replayCaptureCostFloorMs")) && void 0 !== aK ? aK : XK.captureFrameCostFloorMs,
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2282-L2283` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2282-L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283) · [Before (L2282-L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283)

```diff
-         const oh = (0, zb.d)(vh);
-         this.videoConfig = vh && (0, zb.i)(vh), (0, qb.k)((0, zb.k)(oh) ? "video" : "dom_only", hh), this.manifest = new sh(hh.recordingId, hh.uploadToken, !bh.dryRun, {
+         const UK = (0, Zw.e)(VK);
+         this.videoConfig = VK && (0, Zw.k)(VK), (0, Fw.j)((0, Zw.p)(UK) ? "video" : "dom_only", KK), this.manifest = new eK(KK.recordingId, KK.uploadToken, !wK.dryRun, {
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296) · [Before (L2296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296)

```diff
-             if ("videoSegments" === bh) null === (xh = this.video.uploads) || void 0 === xh || xh.listed(Bh.sequence, null !== (Vh = Bh.parts) && void 0 !== Vh ? Vh : null);
+             if ("videoSegments" === wK) null === (pK = this.video.uploads) || void 0 === pK || pK.listed(iK.sequence, null !== (aK = iK.parts) && void 0 !== aK ? aK : null);
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305) · [Before (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305)

```diff
-         }), !bh.dryRun && xB.c.supported && (this.journal = new kb(new xB.c, hh, this.manifest.contents, (0, Jh.b)())), this.debug = function() {
+         }), !wK.dryRun && Ai.d.supported && (this.journal = new Aw(new Ai.d, KK, this.manifest.contents, (0, DK.c)())), this.debug = function() {
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2325` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2325) · [Before (L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2325)

```diff
-             this.debug.uploadedBytesByKind[hh.kind] = (null !== (Bh = this.debug.uploadedBytesByKind[hh.kind]) && void 0 !== Bh ? Bh : 0) + hh.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(hh.meta, bh, hh.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[KK.kind] = (null !== (iK = this.debug.uploadedBytesByKind[KK.kind]) && void 0 !== iK ? iK : 0) + KK.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(KK.meta, wK, KK.bytes), this.pageExi … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2329)

```diff
-             if (console.warn(`Session replay dropped a ${hh.kind} segment: ${bh}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === hh.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (xh = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${KK.kind} segment: ${wK}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === KK.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (pK = this.video.uplo … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2340) · [Before (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2340)

```diff
-             this.stop(`uploads refused: ${hh}`)
+             this.stop(`uploads refused: ${KK}`)
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2376` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2376) · [Before (L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2376)

```diff
-             logStats: !0 === eh.e.getItem("replayLogStats")
+             logStats: !0 === zK.f.getItem("replayLogStats")
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2384` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2384) · [Before (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2384)

```diff
-           const bh = null !== (hh = (0, Gh.e)() ? jh.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== hh ? hh : eh.e.getItem("replayPostHogHost");
+           const wK = null !== (KK = (0, SK.e)() ? yK.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== KK ? KK : zK.f.getItem("replayPostHogHost");
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2390` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2390) · [Before (L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2390)

```diff
-         if (this.ownFpsMonitor = null === Wh ? new ZB.e({
+         if (this.ownFpsMonitor = null === vK ? new Wi.c({
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2397` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2397) · [Before (L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2397)

```diff
-           }) : null, Zh.i.subscribe("sessionReplayLowFps", (hh => {
+           }) : null, rK.m.subscribe("sessionReplayLowFps", (KK => {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402) · [Before (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402)

```diff
-           })), Zh.i.subscribe("sessionReplayStayProgress", (hh => {
+           })), rK.m.subscribe("sessionReplayStayProgress", (KK => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2404` → after: `L2404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2404) · [Before (L2404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2404)

```diff
-           })), Zh.i.subscribe("sessionReplayGameQuit", (hh => {
+           })), rK.m.subscribe("sessionReplayGameQuit", (KK => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2410` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2410) · [Before (L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2410)

```diff
-           })), null !== bh.currentGame && (this.listStay(bh.currentGame), Zh.i.OW("sessionReplayStayOpened", bh.currentGame.gameNameWithVariation)), this.start(hh.expiresAtMs), this.dom = null, null !== Wh) {
+           })), null !== wK.currentGame && (this.listStay(wK.currentGame), rK.m.OU("sessionReplayStayOpened", wK.currentGame.gameNameWithVariation)), this.start(KK.expiresAtMs), this.dom = null, null !== vK) {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2414-L2415` → after: `L2414-L2415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2414-L2415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2414-L2415) · [Before (L2414-L2415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2414-L2415)

```diff
-           }, this.journal, new Qh.d, bh.dryRun ? null : new zh(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
-           this.dom = Bh, (0, cb.b)({
+           }, this.journal, new HK.b, wK.dryRun ? null : new FK(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
+           this.dom = iK, (0, xw.e)({
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429) · [Before (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429)

```diff
-         return null !== (hh = null === (bh = this.videoConfig) || void 0 === bh ? void 0 : bh.manifestIntervalMs) && void 0 !== hh ? hh : 3e4
+         return null !== (KK = null === (wK = this.videoConfig) || void 0 === wK ? void 0 : wK.manifestIntervalMs) && void 0 !== KK ? KK : 3e4
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2439` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2439) · [Before (L2439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2439)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === bh ? Bh : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === wK ? iK : {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2447` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2447) · [Before (L2447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2447)

```diff
-         }), this.flushTelemetry(), this.listStay(hh), Zh.i.OW("sessionReplayStayOpened", hh.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(KK), rK.m.OU("sessionReplayStayOpened", KK.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472) · [Before (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472)

```diff
-         }), (0, Oh.r)(this.recording));
+         }), (0, XK.s)(this.recording));
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2474` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2474) · [Before (L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2474)

```diff
-           (0, bB.c)(hh) && this.manifest.flagCurrentGame("hadError")
+           (0, ii.e)(KK) && this.manifest.flagCurrentGame("hadError")
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         (0, zb.h)((() => {
+         (0, Zw.i)((() => {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2485` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2485) · [Before (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2485)

```diff
-           console.warn(`Session replay stopped recording: ${hh}`), this.debug.stoppedReason = hh, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${KK}`), this.debug.stoppedReason = KK, this.lifetime.abort();
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2487` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2487) · [Before (L2487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2487)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, cb.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (bh = this.dom) || void 0 === bh || bh.cut(), null === (Bh = this.dom) || void 0 === Bh || Bh.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, xw.r)(), this.telemetry.stop(), this.flushTelemetry(), null === (wK = this.dom) || void 0 === wK || wK.cut(), null === (iK = this.dom) || void 0 === iK || iK.close(), this.video.endVideo(), this … [truncated]
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2496` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2496) · [Before (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2496)

```diff
-         } = this.video.canvasWatch, Vh = (0, vh.f)();
+         } = this.video.canvasWatch, aK = (0, VK.i)();
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-           canvas: null !== (hh = Bh.backing) && void 0 !== hh ? hh : Bh.canvas,
+           canvas: null !== (KK = iK.backing) && void 0 !== KK ? KK : iK.canvas,
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2561` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2561) · [Before (L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2561)

```diff
-   39741: (hh, bh, Bh) => {
+   39774: (KK, wK, iK) => {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2563) · [Before (L2563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2563)

```diff
-       c: () => xh,
+       b: () => pK,
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2566-L2567` → after: `L2566-L2567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2566-L2567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2566-L2567) · [Before (L2566-L2567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2566-L2567)

```diff
-       k: () => kh,
-       l: () => Oh
+       l: () => AK,
+       m: () => XK
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-   39739: (hh, bh, Bh) => {
+   39769: (KK, wK, iK) => {
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577) · [Before (L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577)

```diff
-       b: () => kh,
+       d: () => AK,
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583-L2584` → after: `L2583-L2584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2583-L2584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583-L2584) · [Before (L2583-L2584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583-L2584)

```diff
-       r: () => Rh,
-       s: () => oh
+       q: () => QK,
+       t: () => UK
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2586` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2586) · [Before (L2586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2586)

```diff
-     var xh = Bh(39741);
+     var pK = iK(39774);
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2591) · [Before (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2591)

```diff
-       Zh = xh.c,
+       rK = pK.b,
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2599) · [Before (L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2599)

```diff
-   10174: (hh, bh, Bh) => {
+   10457: (KK, wK, iK) => {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2601-L2602` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2601-L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602) · [Before (L2601-L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602)

```diff
-       d: () => Lh,
-       h: () => ph
+       c: () => hK,
+       g: () => NK
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2604` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2604) · [Before (L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2604)

```diff
-     var xh = Bh(10179);
+     var pK = iK(10465);
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2650) · [Before (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2650)

```diff
-         Bh.setUint8(xh, Rh), Bh.setUint32(xh + 1, this.timeUnits(hh), !0), Bh.setUint16(xh + 5, Qh(bh.backingWidth), !0), Bh.setUint16(xh + 7, Qh(bh.backingHeight), !0), Bh.setUint16(xh + 9, Qh(bh.cssWidth), !0), Bh.setUint16(xh + 11, Qh(bh.cssHeight), !0), Bh.setUint16(xh + 13,  … [truncated]
+         iK.setUint8(pK, QK), iK.setUint32(pK + 1, this.timeUnits(KK), !0), iK.setUint16(pK + 5, HK(wK.backingWidth), !0), iK.setUint16(pK + 7, HK(wK.backingHeight), !0), iK.setUint16(pK + 9, HK(wK.cssWidth), !0), iK.setUint16(pK + 11, HK(wK.cssHeight), !0), iK.setUint16(pK + 13,  … [truncated]
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665) · [Before (L2665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665)

```diff
-         this.view.setUint8(kh, Wh), this.view.setUint32(kh + 1, this.timeUnits(hh), !0), this.view.setUint8(kh + 5, bh), this.view.setUint8(kh + 6, (Bh ? Kh : 0) | (xh ? mh : 0) | (Vh ? wh : 0)), this.length += Xh
+         this.view.setUint8(AK, vK), this.view.setUint32(AK + 1, this.timeUnits(KK), !0), this.view.setUint8(AK + 5, wK), this.view.setUint8(AK + 6, (iK ? PK : 0) | (pK ? uK : 0) | (aK ? YK : 0)), this.length += cK
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2687` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687) · [Before (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687)

```diff
-       if (Bh < Oh || Bh > kh || bh.getUint32(0, !0) !== Vh) throw new Error(`Not a version ${Oh}-${kh} replay telemetry chunk`);
+       if (iK < XK || iK > AK || wK.getUint32(0, !0) !== aK) throw new Error(`Not a version ${XK}-${AK} replay telemetry chunk`);
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2717) · [Before (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2717)

```diff
-             renderer: null !== (Ih = ih[bh.getUint8(dh + 15)]) && void 0 !== Ih ? Ih : "unknown",
+             renderer: null !== (CK = IK[wK.getUint8(bK + 15)]) && void 0 !== CK ? CK : "unknown",
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726) · [Before (L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726)

```diff
-             event: null !== (Jh = Yh[bh.getUint8(dh + 5)]) && void 0 !== Jh ? Jh : "none"
+             event: null !== (DK = LK[wK.getUint8(bK + 5)]) && void 0 !== DK ? DK : "none"
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2733` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2733) · [Before (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2733)

```diff
-           if (hh !== Wh || !Lh.inputRecorded) throw new Error(`Unknown replay telemetry record type ${hh} at byte ${dh}`);
+           if (KK !== vK || !hK.inputRecorded) throw new Error(`Unknown replay telemetry record type ${KK} at byte ${bK}`);
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2739` → after: `L2739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739) · [Before (L2739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739)

```diff
-               code: null !== (Sh = xh.b[bh.getUint8(dh + 5)]) && void 0 !== Sh ? Sh : xh.b[0],
+               code: null !== (JK = pK.e[wK.getUint8(bK + 5)]) && void 0 !== JK ? JK : pK.e[0],
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750) · [Before (L2750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750)

```diff
-   43189: (hh, bh, Bh) => {
+   43191: (KK, wK, iK) => {
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2766-L2767` → after: `L2766-L2767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2766-L2767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767) · [Before (L2766-L2767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767)

```diff
-     var vh = Bh(43197).c,
-       Zh = Bh(43201).e,
+     var VK = iK(43195).d,
+       rK = iK(43199).b,
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2785` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2785) · [Before (L2785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2785)

```diff
-   43201: (hh, bh) => {
+   43199: (KK, wK) => {
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2871) · [Before (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2871)

```diff
-     }, bh.e = nh
+     }, wK.b = WK
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2873)

```diff
-   43197: (hh, bh) => {
+   43195: (KK, wK) => {
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2921) · [Before (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2921)

```diff
-     }, bh.c = kh
+     }, wK.d = AK
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41990: hh => {
+   42011: KK => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   43319: (hh, bh, Bh) => {
+   43317: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var xh = Bh(43225),
-       Vh = Bh(34),
-       kh = Bh(43209),
-       Oh = Bh(43186),
-       vh = Bh(43219),
-       Zh = Bh(1493);
+     var pK = iK(43219),
+       aK = iK(36),
+       AK = iK(43201),
+       XK = iK(43183),
+       VK = iK(43212),
+       rK = iK(1517);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         Vh = (0, Zh.z)(Rh),
-         kh = void 0 === Bh ? Vh : (0, Zh.p)([Bh, Vh]);
+         aK = (0, rK.v)(QK),
+         AK = void 0 === iK ? aK : (0, rK.n)([iK, aK]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
+         if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${bh}; uploading it from the journal.`, vh), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${wK}; uploading it from the journal.`, VK), null
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L46-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var oh = Bh(43242),
-       Wh = Bh(43282),
-       Th = Bh(7757),
-       Hh = Bh(43311);
-     var th = Bh(43248);
+     var UK = iK(43234),
+       vK = iK(43287),
+       sK = iK(7981),
+       jK = iK(43314);
+     var tK = iK(43242);
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${xh} segment ${Vh}; skipping it.`, vh), "refused"
+         return console.warn(`Session replay couldn't mux late ${pK} segment ${aK}; skipping it.`, VK), "refused"
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in vh ? (console.warn(`Session replay late ${xh} segment ${Vh} refused: ${vh.reason}`), vh.retryable ? "retryLater" : "refused") : (await Bh.put(vh.uploadUrl, Oh, kh, vh.ifNoneMatch), "uploaded")
+         return "rejected" in VK ? (console.warn(`Session replay late ${pK} segment ${aK} refused: ${VK.reason}`), VK.retryable ? "retryLater" : "refused") : (await iK.put(VK.uploadUrl, XK, AK, VK.ifNoneMatch), "uploaded")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${xh} segment ${Vh} upload failed; trying again later.`, vh), "retryLater"
+         return console.warn(`Session replay late ${pK} segment ${aK} upload failed; trying again later.`, VK), "retryLater"
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         kh = (null !== (xh = Bh.domSegments) && void 0 !== xh ? xh : []).filter((hh => hh.endMs <= Vh));
+         AK = (null !== (pK = iK.domSegments) && void 0 !== pK ? pK : []).filter((KK => KK.endMs <= aK));
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84)

```diff
-       for (const Oh of (0, th.f)({
+       for (const XK of (0, tK.e)({
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var Kh = Bh(43323),
-       mh = Bh(43336),
-       wh = Bh(43386),
-       lh = Bh(43409),
-       Ch = Bh(43396);
+     var PK = iK(43320),
+       uK = iK(43335),
+       YK = iK(43392),
+       qK = iK(43417),
+       gK = iK(43402);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107) · [Before (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107)

```diff
-         this.output = new Kh.e({
-           format: new mh.d({
+         this.output = new PK.b({
+           format: new uK.i({
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L118) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L118)

```diff
-         }), this.source = new lh.g(hh), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+         }), this.source = new qK.k(KK), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const Vh = new Ch.e(hh, bh, (Bh - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const aK = new gK.d(KK, wK, (iK - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (hh = this.addingTimestampUs) && void 0 !== hh ? hh : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (KK = this.addingTimestampUs) && void 0 !== KK ? KK : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     Bh(43212);
+     iK(43205);
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== Vh && (null === Bh || Vh.partsLanded > Bh.partsLanded) ? Vh : Bh
+       return void 0 !== aK && (null === iK || aK.partsLanded > iK.partsLanded) ? aK : iK
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${Rh} in time; uploading it from the journal.`, vh), bh = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${QK} in time; uploading it from the journal.`, VK), wK = null
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${bh.recordingId}; trying again later.`, lh), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${wK.recordingId}; trying again later.`, qK), {
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === Bh ? hh : Math.max(hh, Bh + 1)
+             return null === iK ? KK : Math.max(KK, iK + 1)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 Hh = null !== (kh = null !== (Oh = null === Wh || void 0 === Wh ? void 0 : Wh.completeUntilUs) && void 0 !== Oh ? Oh : null === oh || void 0 === oh ? void 0 : oh.completeUntilUs) && void 0 !== kh ? kh : null,
+                 jK = null !== (AK = null !== (XK = null === vK || void 0 === vK ? void 0 : vK.completeUntilUs) && void 0 !== XK ? XK : null === UK || void 0 === UK ? void 0 : UK.completeUntilUs) && void 0 !== AK ? AK : null,
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === Hh ? nh : nh.filter((hh => hh.timestampUs >= Hh))),
+                 }(null === jK ? WK : WK.filter((KK => KK.timestampUs >= jK))),
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (Bh = bh.nextDomSequence) && void 0 !== Bh ? Bh : 0);
+           }), null !== (iK = wK.nextDomSequence) && void 0 !== iK ? iK : 0);
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${bh.recordingId} from its journal.`, lh)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${wK.recordingId} from its journal.`, qK)
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 xh = null !== (oh = null === Bh || void 0 === Bh ? void 0 : Bh.sequence) && void 0 !== oh ? oh : Rh.nextSequence;
+                 pK = null !== (UK = null === iK || void 0 === iK ? void 0 : iK.sequence) && void 0 !== UK ? UK : QK.nextSequence;
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${bh.recordingId} from its journal.`, lh)
+               console.warn(`Session replay couldn't drop what it sent of ${wK.recordingId} from its journal.`, qK)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           Zh = (0, Hh.f)(bh.uploadToken, vh, kh, hh.nowMs());
+           rK = (0, jK.d)(wK.uploadToken, VK, AK, KK.nowMs());
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L550-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var Nh = Bh(43253),
-       gh = Bh(43258);
+     var OK = iK(43251),
+       dK = iK(43259);
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L556` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L554-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L555) · [Before (L554-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556)

```diff
-       if (!Wh.c.supported || void 0 === hh) return;
-       const bh = new Wh.c,
-         Bh = new Nh.e,
+       if (!vK.d.supported || void 0 === KK) return;
+       const wK = new vK.d,
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${xh.recordingId}; forgetting it.`, Bh), Vh = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${pK.recordingId}; forgetting it.`, iK), aK = {
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${xh.recordingId}'s journal.`, Bh)
+               console.warn(`Session replay couldn't forget ${pK.recordingId}'s journal.`, iK)
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new gh.f((null !== (bh = hh.endpoints) && void 0 !== bh ? bh : (0, vh.b)()).segmentUploadUrl, {
+             return new dK.e((null !== (wK = KK.endpoints) && void 0 !== wK ? wK : (0, VK.c)()).segmentUploadUrl, {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, oh.d)((null !== (Bh = hh.endpoints) && void 0 !== Bh ? Bh : (0, vh.b)()).manifestUrl, bh)
+             return (0, UK.b)((null !== (iK = KK.endpoints) && void 0 !== iK ? iK : (0, VK.c)()).manifestUrl, wK)
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await hh.request((0, Th.u)(bh), {
+             await KK.request((0, sK.p)(wK), {
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: Hh.d,
+           postTimeline: jK.b,
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (bh = hh.lateUploadUntilMs) && void 0 !== bh ? bh : hh.expiresAtMs + xh.e
+             return null !== (wK = KK.lateUploadUntilMs) && void 0 !== wK ? wK : KK.expiresAtMs + pK.h
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L630-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const xh of Rh) "live" !== xh.outcome && console.info(`Session replay: ${xh.outcome} what an earlier page load left of ${xh.recordingId} (${xh.videoSegments} video, ${xh.telemetrySegments} telemetry, ${xh.domSegments} page recording, ${xh.timelineEvents} timeline event … [truncated]
-       0 === (await bh.listRecordings()).length && Vh.e.removeItem(Th.l)
+       for (const pK of QK) "live" !== pK.outcome && console.info(`Session replay: ${pK.outcome} what an earlier page load left of ${pK.recordingId} (${pK.videoSegments} video, ${pK.telemetrySegments} telemetry, ${pK.domSegments} page recording, ${pK.timelineEvents} timeline event … [truncated]
+       0 === (await wK.listRecordings()).length && aK.f.removeItem(sK.j)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   43311: (hh, bh, Bh) => {
+   43314: (KK, wK, iK) => {
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L636-L638` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L636-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638) · [Before (L636-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638)

```diff
-       d: () => Zh,
-       e: () => vh,
-       f: () => Oh
+       b: () => rK,
+       c: () => VK,
+       d: () => XK
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var xh = Bh(43237),
-       Vh = Bh(1493);
+     var pK = iK(43229),
+       aK = iK(1517);
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const kh = (0, xh.g)(JSON.stringify({
+       const AK = (0, pK.h)(JSON.stringify({
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const bh = (0, xh.g)(JSON.stringify(Rh)) + 1;
+         const wK = (0, pK.h)(JSON.stringify(QK)) + 1;
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680)

```diff
-       const xh = (0, Vh.z)(kh);
+       const pK = (0, aK.v)(AK);
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === Bh ? xh : (0, Vh.p)([xh, Bh])
+             signal: void 0 === iK ? pK : (0, aK.n)([pK, iK])
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === Oh || "dropped" === Oh ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Zh&&void 0!==Zh?Zh:kh.status}`), Oh) : "sent" === Oh ? "uploaded" : "retryLater"
+         return "refused" === XK || "dropped" === XK ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==rK&&void 0!==rK?rK:AK.status}`), XK) : "sent" === XK ? "uploaded" : "retryLater"
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   43391: () => {}
+   43394: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/spawnDebug.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a)

#### 1. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   56049: (hh, bh, Bh) => {
+   56100: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var xh = Bh(2275);
+     var pK = iK(2373);
```

#### 3. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/spawnDebug.js#L12)

```diff
-       return `${hh[0].toFixed(1)}, ${hh[1].toFixed(1)}, ${hh[2].toFixed(1)}`
+       return `${KK[0].toFixed(1)}, ${KK[1].toFixed(1)}, ${KK[2].toFixed(1)}`
```

#### 4. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, xh.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, pK.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 5. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47)

```diff
-             (0, xh.h)("spawn", `spawn at ${kh(bh)}, ${Math.round(hh-this.joinedMs)} ms after join: chunk ${Oh(Bh)}, chunk under ${Oh(Vh)}`), Bh && Vh && this.stop()
-           } else hh - this.joinedMs >= Vh && ((0, xh.h)("spawn", "no spawn position 60 s after join"), this.stop());
+             (0, pK.l)("spawn", `spawn at ${AK(wK)}, ${Math.round(KK-this.joinedMs)} ms after join: chunk ${XK(iK)}, chunk under ${XK(aK)}`), iK && aK && this.stop()
+           } else KK - this.joinedMs >= aK && ((0, pK.l)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 6. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (vh && Zh)(0, xh.h)("spawn", `chunk and chunk under stored ${Math.round(hh-this.spawnMs)} ms after spawn, at ${kh(bh)}`), this.stop();
+         if (VK && rK)(0, pK.l)("spawn", `chunk and chunk under stored ${Math.round(KK-this.spawnMs)} ms after spawn, at ${AK(wK)}`), this.stop();
```

#### 7. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const hh = Bh ? `at ${kh(bh)}: chunk ${Oh(vh)}, chunk under ${Oh(Zh)}` : "position unknown";
-           (0, xh.h)("spawn", `chunks still not both stored 60 s after spawn, ${hh}`), this.stop()
+           const KK = iK ? `at ${AK(wK)}: chunk ${XK(VK)}, chunk under ${XK(rK)}` : "position unknown";
+           (0, pK.l)("spawn", `chunks still not both stored 60 s after spawn, ${KK}`), this.stop()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/stallDebug.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/stallDebug.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a)

#### 1. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   8114: (hh, bh, Bh) => {
+   8323: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L9-L11` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L7-L9) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L9-L11)

```diff
-       H: () => lh,
-       I: () => Yh,
-       K: () => Kh,
+       G: () => RK,
+       J: () => XK,
+       L: () => jK,
```

#### 3. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L14-L17` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L13-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L13-L20) · [Before (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L14-L17)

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

#### 4. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L19-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L22-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L22-L25) · [Before (L19-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L19-L25)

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

#### 5. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return hh.replace(`\nvec3 ${Vh} = vec3(0);\n`, `\nout vec3 ${Vh};\n`)
+       return KK.replace(`\nvec3 ${aK} = vec3(0);\n`, `\nout vec3 ${aK};\n`)
```

#### 6. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === hh.name ? `#${hh.id}` : `#${hh.id} ${hh.name}`
+       return null === KK.name ? `#${KK.id}` : `#${KK.id} ${KK.name}`
```

#### 7. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   8122: (hh, bh, Bh) => {
+   8330: (KK, wK, iK) => {
```

#### 8. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L149-L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L150) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L149-L150)

```diff
-       f: () => kh,
-       g: () => Oh,
+       h: () => XK,
```

#### 9. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var xh = Bh(8124);
+     var pK = iK(8333);
```

#### 10. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         hh[bh] = kh, (0, xh.i)(kh, Vh)
+         KK[wK] = AK, (0, pK.k)(AK, aK)
```

#### 11. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   56044: (hh, bh, Bh) => {
+   56097: (KK, wK, iK) => {
```

#### 12. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L171-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var xh = Bh(8393),
-       Vh = Bh(2275),
-       kh = Bh(7456),
-       Oh = Bh(8114),
-       vh = Bh(8122);
+     var pK = iK(8645),
+       aK = iK(2373),
+       AK = iK(7649),
+       XK = iK(8323),
+       VK = iK(8330);
```

#### 13. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case Th:
-         case Hh:
-         case th:
+         case sK:
+         case jK:
+         case tK:
```

#### 14. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case fh:
-         case Xh:
-         case Kh:
-         case mh:
+         case RK:
+         case cK:
+         case PK:
+         case uK:
```

#### 15. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case wh:
+         case YK:
```

#### 16. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case lh:
-           case Ch:
-           case ih:
+           case qK:
+           case gK:
+           case IK:
```

#### 17. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case Yh:
-           case Qh:
+           case LK:
+           case HK:
```

#### 18. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case Lh:
-           case ph:
+           case hK:
+           case NK:
```

#### 19. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (bh = dh.get(hh)) && void 0 !== bh ? bh : 4
+       return null !== (wK = bK.get(KK)) && void 0 !== wK ? wK : 4
```

#### 20. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         kh = Bh > 0 ? Bh : Vh - bh;
+         AK = iK > 0 ? iK : aK - wK;
```

#### 21. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof hh ? hh : 0
+       return "number" === typeof KK ? KK : 0
```

#### 22. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const Rh = null !== (bh = null === (Bh = hh.constructor) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : "image",
+           const QK = null !== (wK = null === (iK = KK.constructor) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : "image",
```

#### 23. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             oh = null !== (xh = null !== (Vh = null !== (kh = nh.naturalWidth) && void 0 !== kh ? kh : nh.videoWidth) && void 0 !== Vh ? Vh : nh.displayWidth) && void 0 !== xh ? xh : nh.width,
-             Wh = null !== (Oh = null !== (vh = null !== (Zh = nh.naturalHeight) && void 0 !== Zh ? Zh : nh.videoHeight) && void 0 !== vh ? vh : nh.displayHeight) && void 0 !== Oh ? Oh : nh.height;
+             UK = null !== (pK = null !== (aK = null !== (AK = WK.naturalWidth) && void 0 !== AK ? AK : WK.videoWidth) && void 0 !== aK ? aK : WK.displayWidth) && void 0 !== pK ? pK : WK.width,
+             vK = null !== (XK = null !== (VK = null !== (rK = WK.naturalHeight) && void 0 !== rK ? rK : WK.videoHeight) && void 0 !== VK ? VK : WK.displayHeight) && void 0 !== XK ? XK : WK.height;
```

#### 24. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L304-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         Rh = "number" === typeof xh ? xh : null !== (kh = null === Zh || void 0 === Zh ? void 0 : Zh.width) && void 0 !== kh ? kh : 0,
-         nh = "number" === typeof Vh ? Vh : null !== (Oh = null === Zh || void 0 === Zh ? void 0 : Zh.height) && void 0 !== Oh ? Oh : 0;
+         QK = "number" === typeof pK ? pK : null !== (AK = null === rK || void 0 === rK ? void 0 : rK.width) && void 0 !== AK ? AK : 0,
+         WK = "number" === typeof aK ? aK : null !== (XK = null === rK || void 0 === rK ? void 0 : rK.height) && void 0 !== XK ? XK : 0;
```

#### 25. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (vh = null === Zh || void 0 === Zh ? void 0 : Zh.kind) && void 0 !== vh ? vh : "image"
+         kind: null !== (VK = null === rK || void 0 === rK ? void 0 : rK.kind) && void 0 !== VK ? VK : "image"
```

#### 26. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof hh ? hh : ah(hh),
+         bytes: "number" === typeof KK ? KK : MK(KK),
```

#### 27. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           Eh(hh, bh, ((hh, bh, xh) => (this.counted(hh) && Bh(hh, bh), (0, vh.g)(xh, hh, bh))))
+           nK(KK, wK, ((KK, wK, pK) => (this.counted(KK) && iK(KK, wK), (0, VK.h)(pK, KK, wK))))
```

#### 28. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         Eh(hh, "fenceSync", ((hh, bh, Bh) => (this.main = hh, (0, vh.g)(Bh, hh, bh))));
+         nK(KK, "fenceSync", ((KK, wK, iK) => (this.main = KK, (0, VK.h)(iK, KK, wK))));
```

#### 29. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const Vh = (0, vh.g)(Bh, hh, bh),
+           const aK = (0, VK.h)(iK, KK, wK),
```

#### 30. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = Bh - Oh.j.TEXTURE0
+           this.unit = iK - XK.f.TEXTURE0
```

#### 31. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           bh[0] === Oh.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = xh : this.elements.set(this.vao, xh) : this.buffers.set(bh[0], xh)
+           wK[0] === XK.f.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = pK : this.elements.set(this.vao, pK) : this.buffers.set(wK[0], pK)
```

#### 32. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== Bh && void 0 !== Bh ? Bh : null
+           this.frame.binds++, this.vao = null !== iK && void 0 !== iK ? iK : null
```

#### 33. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== Bh && void 0 !== Bh ? Bh : null
+           this.frame.binds++, this.program = null !== iK && void 0 !== iK ? iK : null
```

#### 34. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, Bh !== Oh.j.FRAMEBUFFER && Bh !== Oh.j.DRAW_FRAMEBUFFER) return;
-           const Vh = null !== xh && void 0 !== xh ? xh : null;
+           if (this.frame.binds++, iK !== XK.f.FRAMEBUFFER && iK !== XK.f.DRAW_FRAMEBUFFER) return;
+           const aK = null !== pK && void 0 !== pK ? pK : null;
```

#### 35. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const xh = (0, vh.g)(Bh, hh, bh);
+           const pK = (0, VK.h)(iK, KK, wK);
```

#### 36. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== Vh && void 0 !== Vh && Vh.link && null === Vh.link[Ah] && (Vh.link[Ah] = xh), this.pipes.push([xh, null !== (hh = null === Vh || void 0 === Vh ? void 0 : Vh.name) && void 0 !== hh ? hh : "?", null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.id) && void 0 … [truncated]
+         null !== aK && void 0 !== aK && aK.link && null === aK.link[kK] && (aK.link[kK] = pK), this.pipes.push([pK, null !== (KK = null === aK || void 0 === aK ? void 0 : aK.name) && void 0 !== KK ? KK : "?", null !== (wK = null === aK || void 0 === aK ? void 0 : aK.id) && void 0 … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, vh.g)(kh, bh, Vh)
+               return (0, VK.h)(AK, wK, aK)
```

#### 38. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(hh)) return (0, vh.g)(Vh, hh, xh);
+             if (!this.counted(KK)) return (0, VK.h)(aK, KK, pK);
```

#### 39. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               Oh = (0, vh.g)(Vh, hh, xh);
+               XK = (0, VK.h)(aK, KK, pK);
```

#### 40. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([Dh(xh), kh, Bh.kind ? `${hh}:${Bh.kind}` : hh, Bh.w, Bh.h, Bh.bytes, Dh(Vh)])
+             this.ups.push([xK(pK), AK, iK.kind ? `${KK}:${iK.kind}` : KK, iK.w, iK.h, iK.bytes, xK(aK)])
```

#### 41. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (hh.startsWith("buffer")) Bh = bh !== Oh.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(bh) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (KK.startsWith("buffer")) iK = wK !== XK.f.ELEMENT_ARRAY_BUFFER ? this.buffers.get(wK) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 42. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const hh = bh > Oh.j.TEXTURE_CUBE_MAP && bh <= Oh.j.TEXTURE_CUBE_MAP + 7 ? Oh.j.TEXTURE_CUBE_MAP : bh;
+           const KK = wK > XK.f.TEXTURE_CUBE_MAP && wK <= XK.f.TEXTURE_CUBE_MAP + 7 ? XK.f.TEXTURE_CUBE_MAP : wK;
```

#### 43. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const kh = null !== (Bh = this.attached.get(xh)) && void 0 !== Bh ? Bh : [];
+           const AK = null !== (iK = this.attached.get(pK)) && void 0 !== iK ? iK : [];
```

#### 44. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const Vh = null !== (Bh = this.programs.get(xh)) && void 0 !== Bh ? Bh : {
+           const aK = null !== (iK = this.programs.get(pK)) && void 0 !== iK ? iK : {
```

#### 45. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592) · [Before (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592)

```diff
-           const Vh = bh[1] === Oh.j.LINK_STATUS && this.counted(hh) ? this.programs.get(bh[0]) : void 0;
-           if (null !== (null === Vh || void 0 === Vh || null === (xh = Vh.link) || void 0 === xh ? void 0 : xh[Ph])) return (0, vh.g)(Bh, hh, bh);
+           const aK = wK[1] === XK.f.LINK_STATUS && this.counted(KK) ? this.programs.get(wK[0]) : void 0;
+           if (null !== (null === aK || void 0 === aK || null === (pK = aK.link) || void 0 === pK ? void 0 : pK[TK])) return (0, VK.h)(iK, KK, wK);
```

#### 46. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             Zh = (0, vh.g)(Bh, hh, bh),
+             rK = (0, VK.h)(iK, KK, wK),
```

#### 47. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const Vh of null !== (bh = this.attached.get(hh)) && void 0 !== bh ? bh : []) {
+         for (const aK of null !== (wK = this.attached.get(KK)) && void 0 !== wK ? wK : []) {
```

#### 48. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const hh = null === (Bh = Oh.y.exec(null !== (xh = this.sources.get(Vh)) && void 0 !== xh ? xh : "")) || void 0 === Bh ? void 0 : Bh[1];
+           const KK = null === (iK = XK.G.exec(null !== (pK = this.sources.get(aK)) && void 0 !== pK ? pK : "")) || void 0 === iK ? void 0 : iK[1];
```

#### 49. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = hh, this.ZC = bh, this.rows = new zh(Bb, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.pW = () => {
+         this.clock = KK, this.vI = wK, this.rows = new FK(iw, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.wv = () => {
```

#### 50. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = hh, this.ZC(hh, bh), hh >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = KK, this.vI(KK, wK), KK >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 51. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.pW, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.wv, 4)
```

#### 52. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(xh) && Bh ? xh : null
+         this.run = this.rows.push(pK) && iK ? pK : null
```

#### 53. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var Vb = Bh(1681);
+     var aw = iK(1711);
```

#### 54. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const bh = String(null !== hh && void 0 !== hh ? hh : ""),
+       const wK = String(null !== KK && void 0 !== KK ? KK : ""),
```

#### 55. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (Bh < 0 ? bh : bh.slice(0, Bh)).slice(0, 300)
+       return (iK < 0 ? wK : wK.slice(0, iK)).slice(0, 300)
```

#### 56. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const bh = String(null !== hh && void 0 !== hh ? hh : "");
+       const wK = String(null !== KK && void 0 !== KK ? KK : "");
```

#### 57. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return hh.supported = null !== (0, Vb.c)("long-animation-frame", (bh => {
+       return KK.supported = null !== (0, aw.d)("long-animation-frame", (wK => {
```

#### 58. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (bh = hh.name) && void 0 !== bh ? bh : "").slice(0, 80), nb(hh.invoker), String(null !== (Bh = hh.invokerType) && void 0 !== Bh ? Bh : ""), Rb(hh.sourceURL), String(null !== (xh = hh.sourceFunctionName) && void 0 !== xh ? xh : "").slice(0, 120) … [truncated]
+             return [String(null !== (wK = KK.name) && void 0 !== wK ? wK : "").slice(0, 80), Ww(KK.invoker), String(null !== (iK = KK.invokerType) && void 0 !== iK ? iK : ""), Qw(KK.sourceURL), String(null !== (pK = KK.sourceFunctionName) && void 0 !== pK ? pK : "").slice(0, 120) … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = hh, this.clock = Bh, this.options = Vh, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.pW =  … [truncated]
+         this.gl = KK, this.clock = iK, this.options = aK, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.wv =  … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new hb(bh), this.heartbeat = new xb(Bh, this.pW), hh.onTargetSwitch = this.targetSwitch, hh.onBigUpload = this.bigUpload;
+         }, this.fences = new Kw(wK), this.heartbeat = new pw(iK, this.wv), KK.onTargetSwitch = this.targetSwitch, KK.onBigUpload = this.bigUpload;
```

#### 61. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const Oh = hh.headerWord(xh.Z.FrameIndex);
+         const XK = KK.headerWord(pK.mb.FrameIndex);
```

#### 62. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const vh = hh.headerWord(xh.Z.Pacing) & xh.tb.AheadMask,
+         const VK = KK.headerWord(pK.mb.Pacing) & pK.Db.AheadMask,
```

#### 63. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, Vh.i)("stallSegs")
+           segFences: "0" !== (0, aK.m)("stallSegs")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/textureNameTable.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310)

#### 1. `bundles/bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   56121: (hh, bh, Bh) => {
+   56186: (KK, wK, iK) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackFeed.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879)

#### 1. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   56095: (hh, bh, Bh) => {
+   56155: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var xh = Bh(1473),
-       Vh = Bh(34),
-       kh = Bh(56090);
+     var pK = iK(1505),
+       aK = iK(36),
+       AK = iK(56144);
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13)

```diff
-       const Bh = new kh.b({
+       const iK = new AK.d({
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const bh = await fetch(`${xh.clientSideServerUrls.texturePackUrl}/${hh}.json`, {
+           const wK = await fetch(`${pK.clientSideServerUrls.texturePackUrl}/${KK}.json`, {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!bh.ok) throw new Error(`fetching texture pack ${hh} answered HTTP ${bh.status}`);
+           if (!wK.ok) throw new Error(`fetching texture pack ${KK} answered HTTP ${wK.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, kh.d)(Bh), Bh
+       return (0, AK.e)(iK), iK
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackStorage.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/texturePackStorage.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383)

#### 1. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   40007: (hh, bh, Bh) => {
+   40044: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6)

```diff
-       announceStoredTexturePack: () => Vh.e,
+       announceStoredTexturePack: () => aK.b,
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var xh = Bh(40010),
-       Vh = Bh(40017)
+     var pK = iK(40052),
+       aK = iK(40057)
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   40017: (hh, bh, Bh) => {
+   40057: (KK, wK, iK) => {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       e: () => Vh,
-       h: () => kh
+       b: () => aK,
+       e: () => AK
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var xh = Bh(6768);
+     var pK = iK(6891);
```

#### 7. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof bh ? bh : null
+       return "string" === typeof wK ? wK : null
```

#### 8. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   40010: (hh, bh, Bh) => {
+   40052: (KK, wK, iK) => {
```

#### 9. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40-L41)

```diff
-       c: () => Oh,
-       e: () => Vh,
+       d: () => XK,
+       f: () => aK,
```

#### 10. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var xh = Bh(6768);
+     var pK = iK(6891);
```

#### 11. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const vh = await hh.getItem(xh.l, bh);
+       const VK = await KK.getItem(pK.k, wK);
```

#### 12. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([hh.removeItem(xh.h), hh.removeItem(xh.l)])
+         await Promise.all([KK.removeItem(pK.h), KK.removeItem(pK.k)])
```

#### 13. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof vh ? vh : null
+         source: "string" === typeof VK ? VK : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/touchAudit.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/touchAudit.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87)

#### 1. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   8157: (hh, bh, Bh) => {
+   8385: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10)

```diff
-     var xh = Bh(19),
-       Vh = Bh(1578),
-       kh = Bh(8162);
+     var pK = iK(26),
+       aK = iK(1610),
+       AK = iK(8389);
```

#### 3. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L30)

```diff
-       return Bh > 0 && xh > 0 ? Bh * xh : 0
+       return iK > 0 && pK > 0 ? iK * pK : 0
```

#### 4. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L41)

```diff
-     var nh = Bh(2811);
+     var WK = iK(2925);
```

#### 5. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L46) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L46)

```diff
-       th = `#${Hh}, .HudPreviewInGameUi`;
+       tK = `#${jK}, .HudPreviewInGameUi`;
```

#### 6. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52)

```diff
-       const xh = [...hh.classList].slice(0, 2).map((hh => `.${hh}`)).join(""),
-         Vh = (null !== (bh = null !== (Bh = hh.getAttribute("aria-label")) && void 0 !== Bh ? Bh : hh.textContent) && void 0 !== bh ? bh : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${hh.tagName.toLowerCase()}${xh}${Vh?` "${Vh}"`:""}`
+       const pK = [...KK.classList].slice(0, 2).map((KK => `.${KK}`)).join(""),
+         aK = (null !== (wK = null !== (iK = KK.getAttribute("aria-label")) && void 0 !== iK ? iK : KK.textContent) && void 0 !== wK ? wK : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${KK.tagName.toLowerCase()}${pK}${aK?` "${aK}"`:""}`
```

#### 7. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L67)

```diff
-       if (!(0, nh.c)(hh)) return null;
+       if (!(0, WK.d)(KK)) return null;
```

#### 8. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L114)

```diff
-     var Ch = Bh(2275);
+     var gK = iK(2373);
```

#### 9. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L128)

```diff
-       (0, Ch.f)("touch", (() => Bh.textContent));
+       (0, gK.h)("touch", (() => iK.textContent));
```

#### 10. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L130) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L130)

```diff
-         const hh = !(0, Vh.E)(),
+         const KK = !(0, aK.z)(),
```

#### 11. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L165) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L165)

```diff
-                   vh.push(`${fh(oh)} under ${fh(nh)}`);
+                   VK.push(`${RK(UK)} under ${RK(WK)}`);
```

#### 12. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L168)

```diff
-                 Hh = fh(null !== xh && void 0 !== xh ? xh : nh)
+                 jK = RK(null !== pK && void 0 !== pK ? pK : WK)
```

#### 13. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L220) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L220)

```diff
-           ph = "inGame" === xh.d.get("gameState") && !hh && Yh > Qh,
+           NK = "inGame" === pK.e.get("gameState") && !KK && LK > HK,
```

#### 14. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L241)

```diff
-               if ((Oh.x < -1 || Oh.y < -1 || Oh.x + Oh.w > Bh + 1 || Oh.y + Oh.h > xh + 1) && oh("off-screen", "error", Oh, `${Oh.w}\xd7${Oh.h} at ${Oh.x},${Oh.y} runs off the ${Bh}\xd7${xh} screen`), null !== Oh.coveredBy && oh("covered", "error", Oh, `a tap on its centre lands  … [truncated]
+               if ((XK.x < -1 || XK.y < -1 || XK.x + XK.w > iK + 1 || XK.y + XK.h > pK + 1) && UK("off-screen", "error", XK, `${XK.w}\xd7${XK.h} at ${XK.x},${XK.y} runs off the ${iK}\xd7${pK} screen`), null !== XK.coveredBy && UK("covered", "error", XK, `a tap on its centre lands  … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L245)

```diff
-                 Vh > kh.d.reachPx && oh("out-of-reach", "warn", Oh, `centre ${Math.round(Vh)} px from the nearer thumb, beyond ${kh.d.reachPx} px`)
+                 aK > AK.b.reachPx && UK("out-of-reach", "warn", XK, `centre ${Math.round(aK)} px from the nearer thumb, beyond ${AK.b.reachPx} px`)
```

#### 16. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L256)

```diff
-                 Zh(bh, Bh) > 1 ? (oh("overlap", "error", bh, `overlaps ${Bh.label}: a tap there is ambiguous`), oh("overlap", "error", Bh, `overlaps ${bh.label}: a tap there is ambiguous`)) : !Rh && xh < kh.d.minGap && (oh("crowded", "warn", bh, `${xh} px from ${Bh.label}, under  … [truncated]
+                 rK(wK, iK) > 1 ? (UK("overlap", "error", wK, `overlaps ${iK.label}: a tap there is ambiguous`), UK("overlap", "error", iK, `overlaps ${wK.label}: a tap there is ambiguous`)) : !QK && pK < AK.b.minGap && (UK("crowded", "warn", wK, `${pK} px from ${iK.label}, under  … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L259) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L259)

```diff
-               Oh.size < kh.d.minText && nh.push({
+               XK.size < AK.b.minText && WK.push({
```

#### 18. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L264) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L264)

```diff
-                 detail: `${Oh.size} px text, under ${kh.d.minText} px`
+                 detail: `${XK.size} px text, under ${AK.b.minText} px`
```

#### 19. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L268) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L268)

```diff
-                 !Oh.within.includes(hh.id) && bh && oh("text-over-target", "warn", hh, `${Oh.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !XK.within.includes(KK.id) && wK && UK("text-over-target", "warn", KK, `${XK.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 20. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L273) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L273)

```diff
-         let Ih = `<svg width="${Yh}" height="${Qh}" style="position:absolute;inset:0">`;
+         let CK = `<svg width="${LK}" height="${HK}" style="position:absolute;inset:0">`;
```

#### 21. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L275)

```diff
-           for (const bh of [0, Yh]) Ih += `<circle cx="${bh}" cy="${Qh}" r="${kh.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const wK of [0, LK]) CK += `<circle cx="${wK}" cy="${HK}" r="${AK.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 22. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L277) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L277)

```diff
-           Ih += `<rect x="${hh.x}" y="${hh.y}" width="${hh.w}" height="${hh.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           CK += `<rect x="${KK.x}" y="${KK.y}" width="${KK.w}" height="${KK.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 23. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         bh.innerHTML = `${Ih}</svg>`;
+         wK.innerHTML = `${CK}</svg>`;
```

#### 24. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           xh.style.cssText = `position:absolute;left:${Bh.x}px;top:${Bh.y}px;width:${Bh.w}px;height:${Bh.h}px;box-sizing:border-box;border:2px solid ${hh}`;
+           pK.style.cssText = `position:absolute;left:${iK.x}px;top:${iK.y}px;width:${iK.w}px;height:${iK.h}px;box-sizing:border-box;border:2px solid ${KK}`;
```

#### 25. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-           Vh.textContent = `${Bh.w}\xd7${Bh.h}`, Vh.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${hh};color:#000`, xh.append(Vh), bh.append(xh)
+           aK.textContent = `${iK.w}\xd7${iK.h}`, aK.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${KK};color:#000`, pK.append(aK), wK.append(pK)
```

#### 26. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291)

```diff
-           Nh = `touch audit ${Yh}\xd7${Qh}${ph?", game HUD":""}: ${Lh.length} targets${ah.length>0?`, smallest ${Math.min(...ah)} px`:""}, ${Jh.length} errors, ${Sh.length} warnings`;
-         Bh.textContent = [Nh, ...[...Jh, ...Sh].map((hh => `${hh.severity} ${hh.rule}: ${hh.label}: ${hh.detail}`)), ...Hh.underOverlay.map((hh => `left out: ${hh}`)), "targets:", ...Lh.map((hh => `${hh.label} ${hh.w}\xd7${hh.h} at ${hh.x},${hh.y}${hh.frequent?" (frequent)":""}`) … [truncated]
+           OK = `touch audit ${LK}\xd7${HK}${NK?", game HUD":""}: ${hK.length} targets${MK.length>0?`, smallest ${Math.min(...MK)} px`:""}, ${DK.length} errors, ${JK.length} warnings`;
+         iK.textContent = [OK, ...[...DK, ...JK].map((KK => `${KK.severity} ${KK.rule}: ${KK.label}: ${KK.detail}`)), ...jK.underOverlay.map((KK => `left out: ${KK}`)), "targets:", ...hK.map((KK => `${KK.label} ${KK.w}\xd7${KK.h} at ${KK.x},${KK.y}${KK.frequent?" (frequent)":""}`) … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L296)

```diff
-   8162: (hh, bh, Bh) => {
+   8389: (KK, wK, iK) => {
```

#### 28. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/touchAudit.js#L298) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/touchAudit.js#L298)

```diff
-       d: () => xh
+       b: () => pK
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1415 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4-L45` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4-L45)

```diff
-   54825: (hh, bh, Bh) => {
-     var xh = {
-       "./bedwars/bedwarsClient": [66052, 191, 229, 144, 233, 10],
-       "./bridgeBattle/bridgeBattleClient": [66158, 11],
-       "./buildAFactory2/buildAFactory2Client": [66164, 104, 103, 105, 101, 230, 12],
-       "./carDash/carDashClient": [66221, 105, 13],
-       "./classic/classicClient": [66228, 14],
-       "./classic/smp2/smp2Client": [66236, 15],
-       "./clutch/clutchClient": [66249, 16],
-       "./containmentBreach/containmentBreachClient": [66252, 17],
-       "./cooking/cookingClient": [66389, 18],
-       "./defusal/defusalClient": [66391, 19],
-       "./frontline/frontlineClient": [66400, 104, 103, 105, 101, 20],
-       "./goalRush/goalRushClient": [66429, 21],
-       "./greenville/greenvilleClient": [66432, 180, 22],
-       "./hideseek/hideseekClient": [66518, 23],
- ... (26 more removed lines; see GitHub link above)
+   54857: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L47-L48` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6-L8) · [Before (L47-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L47-L48)

```diff
-       c: () => Rh,
-       f: () => Zh,
+       e: () => QK,
+       g: () => rK,
+       i: () => tK,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L50-L51` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L50-L51)

```diff
-       l: () => Xh,
-       n: () => Hh
+       m: () => jK
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L53-L56` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12-L15) · [Before (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L53-L56)

```diff
-     var xh = Bh(879),
-       Vh = Bh(4584),
-       kh = Bh(3643),
-       Oh = Bh(391);
+     var pK = iK(850),
+       aK = iK(4706),
+       AK = iK(3748),
+       XK = iK(407);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L59-L60` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L18-L19) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L59-L60)

```diff
-       shownBand: xh.h,
-       nearBand: xh.h
+       shownBand: pK.g,
+       nearBand: pK.g
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L74` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L33) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L74)

```diff
-       for (const bh of Vh.o) hh[bh] = 0
+       for (const wK of aK.t) KK[wK] = 0
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L89` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L89)

```diff
-       return void 0 !== Vh && "default" !== (null !== (Bh = null === (xh = (0, kh.j)(bh, Vh)) || void 0 === xh ? void 0 : xh.cosmeticPack) && void 0 !== Bh ? Bh : "default")
+       return void 0 !== aK && "default" !== (null !== (iK = null === (pK = (0, AK.i)(wK, aK)) || void 0 === pK ? void 0 : pK.cosmeticPack) && void 0 !== iK ? iK : "default")
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L93` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L52) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L93)

```diff
-       hh.players++, hh.aura += Bh ? 1 : 0, hh.pet += xh ? 1 : 0, hh.cape += void 0 !== bh.cape && bh.cape !== Oh.c ? 1 : 0, hh.other += Th(bh, "walk") || Th(bh, "hands") ? 1 : 0
+       KK.players++, KK.aura += iK ? 1 : 0, KK.pet += pK ? 1 : 0, KK.cape += void 0 !== wK.cape && wK.cape !== XK.f ? 1 : 0, KK.other += sK(wK, "walk") || sK(wK, "hands") ? 1 : 0
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L97` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L56) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L97)

```diff
-       for (const Bh of Vh.o) nh[Bh] += hh[Bh];
+       for (const iK of aK.t) WK[iK] += KK[iK];
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L110` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L69) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L110)

```diff
-         wearers: Vh.o.map((hh => nh[hh] / Wh)),
+         wearers: aK.t.map((KK => WK[KK] / vK)),
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L112` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L71) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L112)

```diff
-         nearBand: fh(nh.players / Wh, [2, 6, 16], xh.z)
+         nearBand: RK(WK.players / vK, [2, 6, 16], pK.y)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L117` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L76) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117)

```diff
-   45785: (hh, bh, Bh) => {
+   45799: (KK, wK, iK) => {
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L119-L120` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L78-L79) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119-L120)

```diff
-       d: () => kh,
-       f: () => Oh
+       e: () => AK,
+       i: () => XK
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L122-L123` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L81-L82) · [Before (L122-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L122-L123)

```diff
-     var xh = Bh(119),
-       Vh = Bh(39837);
+     var pK = iK(137),
+       aK = iK(39863);
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L126` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L85) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L126)

```diff
-       return "pet" === hh || "aura" === hh ? (0, Vh.e)(bh, hh) : null
+       return "pet" === KK || "aura" === KK ? (0, aK.c)(wK, KK) : null
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L131` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L90) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L131)

```diff
-       return null !== (Bh = null !== (kh = (0, xh.c)(hh, bh)) && void 0 !== kh ? kh : null === (Oh = (0, Vh.g)(bh)) || void 0 === Oh ? void 0 : Oh.ownInFirstPerson) && void 0 !== Bh && Bh
+       return null !== (iK = null !== (AK = (0, pK.b)(KK, wK)) && void 0 !== AK ? AK : null === (XK = (0, aK.e)(wK)) || void 0 === XK ? void 0 : XK.ownInFirstPerson) && void 0 !== iK && iK
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L134` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L93) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L134)

```diff
-   10701: (hh, bh, Bh) => {
+   11011: (KK, wK, iK) => {
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L136-L137` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L95-L96) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L136-L137)

```diff
-       d: () => Oh,
-       h: () => kh
+       b: () => XK,
+       d: () => AK
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L139` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L98) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139)

```diff
-     var xh = Bh(10688);
+     var pK = iK(11001);
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L158` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L158)

```diff
-   54807: (hh, bh, Bh) => {
+   54842: (KK, wK, iK) => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L160` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L160)

```diff
-       b: () => kh,
+       e: () => AK,
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L173` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L132) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L173)

```diff
-   10688: (hh, bh, Bh) => {
+   11001: (KK, wK, iK) => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L176-L178` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L135-L137) · [Before (L176-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L176-L178)

```diff
-       h: () => Rh,
-       j: () => nh,
-       l: () => Zh
+       e: () => QK,
+       f: () => WK,
+       j: () => rK
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L180` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L180)

```diff
-     var xh = Bh(23);
+     var pK = iK(29);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L299` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L258) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L299)

```diff
-       xh.i.OW("hideBottomMessage", hh.text)
+       pK.m.OU("hideBottomMessage", KK.text)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L304-L305` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L263-L264) · [Before (L304-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L304-L305)

```diff
-       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
-       xh.i.OW("showBottomMessage", {
+       const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
+       pK.m.OU("showBottomMessage", {
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L312` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L271) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L312)

```diff
-   45776: (hh, bh, Bh) => {
+   45790: (KK, wK, iK) => {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L324` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L283) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L324)

```diff
-       d: () => kh,
+       b: () => AK,
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L326-L327` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L285-L286) · [Before (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L326-L327)

```diff
-       g: () => Vh,
-       i: () => xh
+       f: () => aK,
+       h: () => pK
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L333` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L292) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L333)

```diff
-   54815: (hh, bh, Bh) => {
+   54849: (KK, wK, iK) => {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L335` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L294) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L335)

```diff
-       return bh < 0 || hh < bh ? hh : hh - bh
+       return wK < 0 || KK < wK ? KK : KK - wK
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L338` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L297) · [Before (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L338)

```diff
-       c: () => xh
+       e: () => pK
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L341` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L300) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L341)

```diff
-   13758: (hh, bh, Bh) => {
+   14003: (KK, wK, iK) => {
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L343` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L302) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L343)

```diff
-       b: () => Oh
+       c: () => XK
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L345-L347` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L304-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L304-L306) · [Before (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L345-L347)

```diff
-     var xh = Bh(19),
-       Vh = Bh(1109),
-       kh = Bh(87);
+     var pK = iK(26),
+       aK = iK(1130),
+       AK = iK(96);
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L350-L351` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L309-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L309-L310) · [Before (L350-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L350-L351)

```diff
-       const hh = xh.d.get("clientEscMenuOptions");
-       return xh.d.get("isTouchScreen") || (0, kh.isMobile)() ? (0, Vh.v)(hh) : hh.mouseSensitivity
+       const KK = pK.e.get("clientEscMenuOptions");
+       return pK.e.get("isTouchScreen") || (0, AK.isMobile)() ? (0, aK.t)(KK) : KK.mouseSensitivity
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L354` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L313) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L354)

```diff
-   54799: (hh, bh, Bh) => {
+   54835: (KK, wK, iK) => {
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L356-L357` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L315-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L315-L316) · [Before (L356-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L356-L357)

```diff
-       c: () => xh,
-       f: () => Vh
+       b: () => pK,
+       d: () => aK
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L366` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L325) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L366)

```diff
-   44404: (hh, bh, Bh) => {
+   44427: (KK, wK, iK) => {
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L368` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L327) · [Before (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L368)

```diff
-       c: () => Rh,
+       d: () => QK,
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L372-L373` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L331-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L331-L332) · [Before (L372-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L372-L373)

```diff
-     var xh = Bh(1535),
-       Vh = Bh(44382);
+     var pK = iK(1561),
+       aK = iK(44404);
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L379` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L338) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L379)

```diff
-       if (Bh === Vh.Hc) return;
+       if (iK === aK.zc) return;
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L384` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L343) · [Before (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L384)

```diff
-       return (0, xh.c)(Zh, !1, vh === Vh.Vd ? null : vh)
+       return (0, pK.c)(rK, !1, VK === aK.Ed ? null : VK)
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L389` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L348) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L389)

```diff
-       if (xh.length > Vh.ub) return !1;
+       if (pK.length > aK.zb) return !1;
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L396` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L355) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L396)

```diff
-       if (Oh === Vh.Hc) return;
+       if (XK === aK.zc) return;
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L401` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L360) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L401)

```diff
-   39663: (hh, bh, Bh) => {
+   39704: (KK, wK, iK) => {
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L403-L404` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L362-L363) · [Before (L403-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L403-L404)

```diff
-       c: () => vh,
-       g: () => Zh
+       d: () => VK,
+       h: () => rK
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L406` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L365) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L406)

```diff
-     var xh = Bh(19);
+     var pK = iK(26);
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L413` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L372) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L413)

```diff
-       return null === (hh = xh.d.get("showDistantNametags")) || void 0 === hh || hh
+       return null === (KK = pK.e.get("showDistantNametags")) || void 0 === KK || KK
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L422` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L381) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L422)

```diff
-       }()) && void 0 !== hh ? hh : vh() ? 0 : Vh
+       }()) && void 0 !== KK ? KK : VK() ? 0 : aK
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L425` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L384) · [Before (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L425)

```diff
-   45768: (hh, bh, Bh) => {
+   45786: (KK, wK, iK) => {
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L431` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L390) · [Before (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L431)

```diff
-       drainTextRerasters: () => Jo.c,
+       drainTextRerasters: () => bU.e,
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L438-L439` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L397-L398) · [Before (L438-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L438-L439)

```diff
-       loadTextIcons: () => Jo.g,
-       rasterText: () => Io.c,
+       loadTextIcons: () => bU.f,
+       rasterText: () => NU.d,
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L441-L444` → after: `L400-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L400-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L400-L403) · [Before (L441-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L441-L444)

```diff
-       readDrawCensus: () => UH.g,
-       reloadTextImages: () => Jo.n,
-       setTextHost: () => Jo.o,
-       setTextLocalPlayer: () => Jo.p,
+       readDrawCensus: () => kj.i,
+       reloadTextImages: () => bU.q,
+       setTextHost: () => bU.u,
+       setTextLocalPlayer: () => bU.y,
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L449-L450` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L408-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L408-L409) · [Before (L449-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L449-L450)

```diff
-       textChanged: () => Jo.t,
-       warmText: () => Io.h,
+       textChanged: () => bU.G,
+       warmText: () => NU.i,
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L454-L457` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L413-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L413-L416) · [Before (L454-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L454-L457)

```diff
-     var xh = Bh(66),
-       Vh = (Bh(42740), Bh(1334)),
-       kh = Bh(42930),
-       Oh = Bh(133);
+     var pK = iK(78),
+       aK = (iK(42714), iK(1342)),
+       AK = iK(42914),
+       XK = iK(146);
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L459-L474` → after: `L418-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L418-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L418-L433) · [Before (L459-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L459-L474)

```diff
-     var Zh = Bh(23),
-       Rh = Bh(6909),
-       nh = Bh(42925),
-       oh = Bh(1578),
-       Wh = Bh(402),
-       Th = Bh(138),
-       Hh = Bh(410);
-     const th = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Hh.j.map((hh => `${hh} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
-     var fh = Bh(8389),
-       Xh = Bh(42340),
-       Kh = Bh(44382);
-     const mh = Kh.Bb / 4,
-       wh = Kh.n.PlaySound,
-       lh = Kh.n.SoundReset,
-       Ch = fh.lb.ReplayFailed,
-       ih = fh.lb.RecorderEvent;
+     var rK = iK(29),
+       QK = iK(7056),
+       WK = iK(42912),
+       UK = iK(1610),
+       vK = iK(420),
+       sK = iK(154),
+       jK = iK(425);
+     const tK = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...jK.l.map((KK => `${KK} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
+     var RK = iK(8638),
+       cK = iK(42339),
+       PK = iK(44404);
+     const uK = PK.Db / 4,
+       YK = PK.m.PlaySound,
+       qK = PK.m.SoundReset,
+       gK = RK.gb.ReplayFailed,
+       IK = RK.gb.RecorderEvent;
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L478` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L437) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L478)

```diff
-         this.core = hh, this.memory = bh, this.audio = Bh, this.serverIds = new Int32Array(256).fill(Kh.dd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = KK, this.memory = wK, this.audio = iK, this.serverIds = new Int32Array(256).fill(PK.Nc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L483` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L442) · [Before (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L483)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.Khh(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.iKK(), this.ensureViews()), this.scratchPtr
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L510` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L469) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L510)

```diff
-           this.renderCapacity = hh && Vh ? xh : 0, this.render = hh && Vh ? hh : new Float32Array(0), this.vis = hh && Vh ? Vh : new Uint8Array(0)
+           this.renderCapacity = KK && aK ? pK : 0, this.render = KK && aK ? KK : new Float32Array(0), this.vis = KK && aK ? aK : new Uint8Array(0)
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L522` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L481) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L522)

```diff
-           return (0, Xh.f)(this.memory().buffer, hh, bh, Bh, xh)
+           return (0, cK.d)(this.memory().buffer, KK, wK, iK, pK)
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L530` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L489) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L530)

```diff
-         return (null === xh || void 0 === xh ? void 0 : xh.buffer) === this.memory().buffer && xh.byteOffset === Bh && xh.byteLength >= hh ? xh : (this.scratchView = this.memoryData(Bh, hh, 8, bh), this.scratchView)
+         return (null === pK || void 0 === pK ? void 0 : pK.buffer) === this.memory().buffer && pK.byteOffset === iK && pK.byteLength >= KK ? pK : (this.scratchView = this.memoryData(iK, KK, 8, wK), this.scratchView)
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L554-L555` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L513-L514) · [Before (L554-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L554-L555)

```diff
-             Vh = Rh + fh.jb;
-           if (Bh === Kh.n.EntitySpawned) {
+             aK = QK + RK.eb;
+           if (iK === PK.m.EntitySpawned) {
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L557-L561` → after: `L516-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L516-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L516-L520) · [Before (L557-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L557-L561)

```diff
-             if (xh !== Kh.Ib.BYTES) throw Ih(Bh, Rh, xh);
-             const hh = Kh.Ib.serverId(kh, Vh);
-             this.spawned(hh, Kh.Ib.index(kh, Vh), Kh.Ib.kind(kh, Vh)), null === (Oh = bh.entityAdded) || void 0 === Oh || Oh.call(bh, hh)
-           } else if ((Bh === Kh.n.ChunkSlot || Bh === Kh.n.EntityInfoChanged) && !(0, Kh.ne)(Bh, kh, Vh, xh, bh)) throw Ih(Bh, Rh, xh);
-           Rh = Vh + (0, fh.Ce)(xh)
+             if (pK !== PK.Gb.BYTES) throw CK(iK, QK, pK);
+             const KK = PK.Gb.serverId(AK, aK);
+             this.spawned(KK, PK.Gb.index(AK, aK), PK.Gb.kind(AK, aK)), null === (XK = wK.entityAdded) || void 0 === XK || XK.call(wK, KK)
+           } else if ((iK === PK.m.ChunkSlot || iK === PK.m.EntityInfoChanged) && !(0, PK.Td)(iK, AK, aK, pK, wK)) throw CK(iK, QK, pK);
+           QK = aK + (0, RK.Qe)(pK)
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L576-L578` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L535-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535-L537) · [Before (L576-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L576-L578)

```diff
-             kh = Vh + fh.jb;
-           if ((65535 & hh) === Kh.n.EntityDespawned && hh >>> 16 === Kh.Ib.BYTES) {
-             const hh = Kh.Ib.serverId(Bh, kh);
+             AK = aK + RK.eb;
+           if ((65535 & KK) === PK.m.EntityDespawned && KK >>> 16 === PK.Gb.BYTES) {
+             const KK = PK.Gb.serverId(iK, AK);
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L580` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L539) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L580)

```diff
-             if (this.despawned(hh, Kh.Ib.index(Bh, kh))) null === (xh = bh.entityRemoved) || void 0 === xh || xh.call(bh, hh)
+             if (this.despawned(KK, PK.Gb.index(iK, AK))) null === (pK = wK.entityRemoved) || void 0 === pK || pK.call(wK, KK)
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L582` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L541) · [Before (L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L582)

```diff
-           Vh = kh + (0, fh.Ce)(hh >>> 16)
+           aK = AK + (0, RK.Qe)(KK >>> 16)
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L599` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558) · [Before (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L599)

```diff
-             ph = Yh + fh.jb,
+             NK = LK + RK.eb,
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L603-L604` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L562-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562-L563) · [Before (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L603-L604)

```diff
-             let Rh = ph + (0, fh.Ce)(Lh);
-             for (vh++; Rh < xh && vh < Vh.length && kh[vh] === Rh && Zh.joins(Vh[vh]);) Rh += fh.jb + (0, fh.Ce)(Oh.getUint32(Rh, !0) >>> 16), vh++;
+             let QK = NK + (0, RK.Qe)(hK);
+             for (VK++; QK < pK && VK < aK.length && AK[VK] === QK && rK.joins(aK[VK]);) QK += RK.eb + (0, RK.Qe)(XK.getUint32(QK, !0) >>> 16), VK++;
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L614` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L573) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L614)

```diff
-           else if (Qh === fh.lb.LocalPlayerBound) {
+           else if (HK === RK.gb.LocalPlayerBound) {
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L616` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L575) · [Before (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L616)

```diff
-             if (Lh !== fh.Xb) throw Ih(Qh, Yh, Lh);
+             if (hK !== RK.Wb) throw CK(HK, LK, hK);
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L618` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L577) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L618)

```diff
-           } else if (Qh === fh.lb.LocalHurt) {
+           } else if (HK === RK.gb.LocalHurt) {
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L620` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L579) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L620)

```diff
-             if (Lh !== fh.Wb) throw Ih(Qh, Yh, Lh);
+             if (hK !== RK.Ub) throw CK(HK, LK, hK);
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L622` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L581) · [Before (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L622)

```diff
-           } else if (Qh === fh.lb.AttackHit) {
+           } else if (HK === RK.gb.AttackHit) {
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L624` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L583) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L624)

```diff
-             if (Lh !== fh.m) throw Ih(Qh, Yh, Lh);
+             if (hK !== RK.i) throw CK(HK, LK, hK);
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L629-L630` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L588-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L588-L589) · [Before (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L629-L630)

```diff
-             null === (oh = bh.attackHit) || void 0 === oh || oh.call(bh, hh, Bh, xh, 0 !== (Vh & fh.y.Crit), 0 !== (Vh & fh.y.HitSelf))
-           } else if (Qh === fh.lb.PhysicsType) {
+             null === (UK = wK.attackHit) || void 0 === UK || UK.call(wK, KK, iK, pK, 0 !== (aK & RK.v.Crit), 0 !== (aK & RK.v.HitSelf))
+           } else if (HK === RK.gb.PhysicsType) {
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L634` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L593) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L634)

```diff
-           } else if (Qh === fh.lb.VehicleEffect) {
+           } else if (HK === RK.gb.VehicleEffect) {
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L639` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L598) · [Before (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L639)

```diff
-           } else if (Qh === fh.lb.ZoomChanged) {
+           } else if (HK === RK.gb.ZoomChanged) {
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L641` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L600) · [Before (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L641)

```diff
-             if (Lh !== fh.me) throw Ih(Qh, Yh, Lh);
+             if (hK !== RK.xe) throw CK(HK, LK, hK);
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L643` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L602) · [Before (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643)

```diff
-           } else if (Qh === fh.lb.ZoomDisabled) {
+           } else if (HK === RK.gb.ZoomDisabled) {
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L647` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L606) · [Before (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L647)

```diff
-           } else if (Qh === fh.lb.BhopDisabled) {
+           } else if (HK === RK.gb.BhopDisabled) {
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L651` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610) · [Before (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L651)

```diff
-           } else if (Qh === fh.lb.GameCamera) {
+           } else if (HK === RK.gb.GameCamera) {
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L654` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L613) · [Before (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L654)

```diff
-           } else if (Qh === Kh.n.ChunkSlot || Qh === Kh.n.EntityInfoChanged);
+           } else if (HK === PK.m.ChunkSlot || HK === PK.m.EntityInfoChanged);
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L662-L663` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L621-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L621-L622) · [Before (L662-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L662-L663)

```diff
-           } else if (Qh >= Kh.od && Qh <= Kh.rd && Qh !== fh.lb.EnvLighting) {
-             if (!(0, Kh.ne)(Qh, Oh, ph, Lh, bh)) throw Ih(Qh, Yh, Lh);
+           } else if (HK >= PK.dd && HK <= PK.ed && HK !== RK.gb.EnvLighting) {
+             if (!(0, PK.Td)(HK, XK, NK, hK, wK)) throw CK(HK, LK, hK);
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L670` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L629) · [Before (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L670)

```diff
-           Yh = ph + (0, fh.Ce)(Lh)
+           LK = NK + (0, RK.Qe)(hK)
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L680` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L639) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L680)

```diff
-         (null === (hh = xh) || void 0 === hh ? void 0 : hh.buffer) === Bh && xh.byteOffset === bh || (xh = (0, Xh.f)(Bh, bh, Kh.s.BYTES, 8, "the audio view"), this.audioView = xh), xh && this.audio.applyListener(xh)
+         (null === (KK = pK) || void 0 === KK ? void 0 : KK.buffer) === iK && pK.byteOffset === wK || (pK = (0, cK.d)(iK, wK, PK.u.BYTES, 8, "the audio view"), this.audioView = pK), pK && this.audio.applyListener(pK)
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L683` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L642) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L683)

```diff
-         return this.indexById.get("number" === typeof hh ? hh : +hh)
+         return this.indexById.get("number" === typeof KK ? KK : +KK)
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L686` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L645) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L686)

```diff
-         return hh !== Kh.dd && hh === Kh.r.localId(this.apiView, 0)
+         return KK !== PK.Nc && KK === PK.r.localId(this.apiView, 0)
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L690` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L649) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L690)

```diff
-         return this.readPosition("number" === typeof hh ? hh : +hh, bh) ? bh : null
+         return this.readPosition("number" === typeof KK ? KK : +KK, wK) ? wK : null
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L716` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L675) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L716)

```diff
-         return 0 === Bh ? null : 0 !== (Bh & Kh.le.Alive)
+         return 0 === iK ? null : 0 !== (iK & PK.Rd.Alive)
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L720` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L679) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L720)

```diff
-         return void 0 === bh ? this.isLocal("number" === typeof hh ? hh : +hh) ? "Player" : null : Lh(this.kinds[bh])
+         return void 0 === wK ? this.isLocal("number" === typeof KK ? KK : +KK) ? "Player" : null : hK(this.kinds[wK])
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L723` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682) · [Before (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L723)

```diff
-         if (bh >= 1048576) throw new Xh.c(`entity ${hh} spawned at index ${bh}`);
+         if (wK >= 1048576) throw new cK.c(`entity ${KK} spawned at index ${wK}`);
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L728` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L687) · [Before (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L728)

```diff
-         return this.indexById.get(hh) === bh && (this.indexById.delete(hh), Bh = !0), bh < this.serverIds.length && this.serverIds[bh] === hh && (this.serverIds[bh] = Kh.dd, this.kinds[bh] = 0, this.idStr[bh] = null), Bh
+         return this.indexById.get(KK) === wK && (this.indexById.delete(KK), iK = !0), wK < this.serverIds.length && this.serverIds[wK] === KK && (this.serverIds[wK] = PK.Nc, this.kinds[wK] = 0, this.idStr[wK] = null), iK
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L735` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L694) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L735)

```diff
-         const xh = new Int32Array(Bh).fill(Kh.dd);
+         const pK = new Int32Array(iK).fill(PK.Nc);
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L747` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L706) · [Before (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L747)

```diff
-         this.buffer = hh, this.viewPtr < 0 && (this.viewPtr = this.core.G9()), this.view = new DataView(hh, this.viewPtr, Kh.r.BYTES), this.rereadDirectory()
+         this.buffer = KK, this.viewPtr < 0 && (this.viewPtr = this.core.Nk()), this.view = new DataView(KK, this.viewPtr, PK.r.BYTES), this.rereadDirectory()
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L752` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L711) · [Before (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L752)

```diff
-       return hh >>> Kh.c === Kh.o.Item
+       return KK >>> PK.c === PK.n.Item
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L757` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L716) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L757)

```diff
-       const xh = hh & Kh.f;
+       const pK = KK & PK.e;
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L759-L763` → after: `L718-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L718-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L718-L722) · [Before (L759-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L759-L763)

```diff
-         case Kh.o.Lifeform:
-           return null !== (bh = Wh.h[xh]) && void 0 !== bh ? bh : null;
-         case Kh.o.Throwable:
-           return null !== (Bh = th[xh]) && void 0 !== Bh ? Bh : null;
-         case Kh.o.Mesh:
+         case PK.n.Lifeform:
+           return null !== (wK = vK.j[pK]) && void 0 !== wK ? wK : null;
+         case PK.n.Throwable:
+           return null !== (iK = tK[pK]) && void 0 !== iK ? iK : null;
+         case PK.n.Mesh:
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L765` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L724) · [Before (L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L765)

```diff
-         case Kh.o.Audio:
+         case PK.n.Audio:
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L767` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L726) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L767)

```diff
-         case Kh.o.Item:
+         case PK.n.Item:
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L776` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L735) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L776)

```diff
-       if (Bh < fh.Nd.HEAD_BYTES) return null;
+       if (iK < RK.Xd.HEAD_BYTES) return null;
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L780-L781` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L739-L740) · [Before (L780-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L780-L781)

```diff
-         Oh = fh.Nd.HEAD_BYTES + (0, fh.Ce)(Vh);
-       if (xh !== fh.Nd.UPDATE && xh !== fh.Nd.REMOVE || Vh > Bh || Oh + kh > Bh) return null;
+         XK = RK.Xd.HEAD_BYTES + (0, RK.Qe)(aK);
+       if (pK !== RK.Xd.UPDATE && pK !== RK.Xd.REMOVE || aK > iK || XK + AK > iK) return null;
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L788` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L747) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L788)

```diff
-         name: vh(fh.Nd.HEAD_BYTES, Vh),
+         name: VK(RK.Xd.HEAD_BYTES, aK),
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L794-L805` → after: `L753-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L753-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L753-L764) · [Before (L794-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L794-L805)

```diff
-       return new Xh.c(`event ${hh} at ${bh} of ${Bh} bytes`)
-     }
-     var Jh = Bh(43086),
-       Sh = Bh(734),
-       ah = Bh(44466);
-     var Nh = Bh(14167),
-       gh = Bh(42950),
-       Fh = Bh(2662),
-       sh = Bh(13467),
-       qh = Bh(44801),
-       zh = Bh(2598),
-       ch = Bh(42866);
+       return new cK.c(`event ${KK} at ${wK} of ${iK} bytes`)
+     }
+     var DK = iK(43084),
+       JK = iK(710),
+       MK = iK(44490);
+     var OK = iK(14408),
+       dK = iK(42936),
+       fK = iK(2760),
+       eK = iK(13733),
+       oK = iK(44829),
+       FK = iK(2708),
+       ZK = iK(42848);
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L842` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L801) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L842)

```diff
-     var Hb = Bh(43127);
+     var jw = iK(43123);
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L847` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L806) · [Before (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L847)

```diff
-       return Math.abs(bh - Vh) < 1e-9 ? bh : Vh
+       return Math.abs(wK - aK) < 1e-9 ? wK : aK
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L851` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L810) · [Before (L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L851)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.gI = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L896` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L855) · [Before (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L896)

```diff
-           this.phase = "hold", this.fC = 0, xh = Math.max(0, hh - Vh), Bh = !0
+           this.phase = "hold", this.gI = 0, pK = Math.max(0, KK - aK), iK = !0
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L900-L901` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L859-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L859-L860) · [Before (L900-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L900-L901)

```diff
-           this.fC += xh;
-           const hh = Math.min(this.fC - this.holdMs, this.sinceTurnMs - bb);
+           this.gI += pK;
+           const KK = Math.min(this.gI - this.holdMs, this.sinceTurnMs - ww);
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L909-L910` → after: `L868-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L868-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L868-L869) · [Before (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L909-L910)

```diff
-       YF: 0,
-       SF: 0
+       HJ: 0,
+       bJ: 0
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L946` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L905) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L946)

```diff
-       return "string" === typeof hh ? hh : wb(hh, 3) ? pb(hh) : void 0
+       return "string" === typeof KK ? KK : qw(KK, 3) ? bw(KK) : void 0
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L972` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L931) · [Before (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L972)

```diff
-       if (void 0 !== hh) return "string" === typeof hh ? Cb.includes(hh) ? hh : void 0 : wb(hh, 4) ? [Qb(hh[0], 0, 1, 0), Qb(hh[1], ob, Wb, 0), Qb(hh[2], 0, 1, 1), Qb(hh[3], ob, Wb, 1)] : "linear"
+       if (void 0 !== KK) return "string" === typeof KK ? Iw.includes(KK) ? KK : void 0 : qw(KK, 4) ? [hw(KK[0], 0, 1, 0), hw(KK[1], Uw, vw, 0), hw(KK[2], 0, 1, 1), hw(KK[3], Uw, vw, 1)] : "linear"
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L992` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L951) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L992)

```diff
-         holdMs: Qb(null !== (bh = hh.holdMs) && void 0 !== bh ? bh : 0, 0, Bh, 0),
+         holdMs: hw(null !== (wK = KK.holdMs) && void 0 !== wK ? wK : 0, 0, iK, 0),
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1029-L1030` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L988-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L988-L989) · [Before (L1029-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1029-L1030)

```diff
-     var jb = Bh(43130),
-       eb = Bh(4644);
+     var zw = iK(43128),
+       Sw = iK(4777);
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1038` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L997) · [Before (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1038)

```diff
-       return null !== (Bh = hh.fov) && void 0 !== Bh ? Bh : bh.getDefaultFov()
+       return null !== (iK = KK.fov) && void 0 !== iK ? iK : wK.getDefaultFov()
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1053` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1012) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1053)

```diff
-         this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.gJ = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = KK, this.pv = wK, this.targets = iK, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.pD = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1057-L1060` → after: `L1016-L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1016-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1016-L1019) · [Before (L1057-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1057-L1060)

```diff
-           heading: (0, ch.r)((0, zh.e)(null !== (Vh = hh.viewHeading) && void 0 !== Vh ? Vh : 0)),
-           pitch: (0, ch.i)((0, zh.e)(null !== (kh = hh.viewElevation) && void 0 !== kh ? kh : 45))
-         }, this.closestDistance = null !== (Oh = hh.closestDistance) && void 0 !== Oh ? Oh : Math.min(6, null !== (vh = hh.furthestDistance) && void 0 !== vh ? vh : 1 / 0), this.furthestDistance = null !== (Zh = hh.furthestDistance) && void 0 !== Zh ? Zh : Math.max(64, this.close … [truncated]
-         const Rh = (0, ch.f)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, ZK.z)((0, FK.g)(null !== (aK = KK.viewHeading) && void 0 !== aK ? aK : 0)),
+           pitch: (0, ZK.m)((0, FK.g)(null !== (AK = KK.viewElevation) && void 0 !== AK ? AK : 45))
+         }, this.closestDistance = null !== (XK = KK.closestDistance) && void 0 !== XK ? XK : Math.min(6, null !== (VK = KK.furthestDistance) && void 0 !== VK ? VK : 1 / 0), this.furthestDistance = null !== (rK = KK.furthestDistance) && void 0 !== rK ? rK : Math.max(64, this.close … [truncated]
+         const QK = (0, ZK.i)(this.base.heading, this.base.pitch, this.forward),
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1067-L1070` → after: `L1026-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1026-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1026-L1029) · [Before (L1067-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1067-L1070)

```diff
-         this.placeGoal(null !== (xh = this.settings.fov) && void 0 !== xh ? xh : this.IW.getBaseFov()), this.goal[4] = (0, ch.v)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const kh = null !== (Vh = this.settings.smoothMs) && void 0 !== Vh ? Vh : 400;
-         !this.started || kh < 1 ? (Gb(this.goal, this.smoothed), this.gJ.fill(0), this.started = !0) : Pb(this.smoothed, this.gJ, this.goal, kh, hh), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ch.i)(this.smoothed[5]), bh.apply(this.angles, Bh);
-         const Oh = (0, ch.f)(Bh.heading, Bh.pitch, this.forward);
+         this.placeGoal(null !== (pK = this.settings.fov) && void 0 !== pK ? pK : this.pv.getBaseFov()), this.goal[4] = (0, ZK.C)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const AK = null !== (aK = this.settings.smoothMs) && void 0 !== aK ? aK : 400;
+         !this.started || AK < 1 ? (mw(this.goal, this.smoothed), this.pD.fill(0), this.started = !0) : Gw(this.smoothed, this.pD, this.goal, AK, KK), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ZK.m)(this.smoothed[5]), wK.apply(this.angles, iK);
+         const XK = (0, ZK.i)(iK.heading, iK.pitch, this.forward);
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1072` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1031) · [Before (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1072)

```diff
-         Bh.fov = yb(this.settings, this.IW)
+         iK.fov = Tw(this.settings, this.pv)
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1075` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1034) · [Before (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1075)

```diff
-         hh instanceof rb && (Gb(hh.goal, this.goal), Gb(hh.smoothed, this.smoothed), Gb(hh.gJ, this.gJ), this.framedTargets = hh.framedTargets, this.started = hh.started)
+         KK instanceof Ew && (mw(KK.goal, this.goal), mw(KK.smoothed, this.smoothed), mw(KK.pD, this.pD), this.framedTargets = KK.framedTargets, this.started = KK.started)
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1078` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1037) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1078)

```diff
-         this.gJ.fill(0), this.started = !1
+         this.pD.fill(0), this.started = !1
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1089` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1048) · [Before (L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1089)

```diff
-           const hh = this.targets.aimPoint(this.IW.localPlayerId);
+           const KK = this.targets.aimPoint(this.pv.localPlayerId);
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1105-L1108` → after: `L1064-L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1064-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1064-L1067) · [Before (L1105-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1105-L1108)

```diff
-         const kh = Math.tan((0, zh.e)(hh) / 2),
-           Oh = Math.atan(kh * (!0 === this.settings.letterbox ? eb.h : 1)),
-           vh = Math.atan(kh * this.IW.getAspectRatio()),
-           Zh = (Vh + (null !== (bh = this.settings.padding) && void 0 !== bh ? bh : 2)) / Math.sin(Math.min(Oh, vh));
+         const AK = Math.tan((0, FK.g)(KK) / 2),
+           XK = Math.atan(AK * (!0 === this.settings.letterbox ? Sw.e : 1)),
+           VK = Math.atan(AK * this.pv.getAspectRatio()),
+           rK = (aK + (null !== (wK = this.settings.padding) && void 0 !== wK ? wK : 2)) / Math.sin(Math.min(XK, VK));
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1120` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1079) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1120)

```diff
-         this.limits = hh, this.yawOffset = 0, this.pitchOffset = 0, this.mD = 0, this.pointedAt = null
+         this.limits = KK, this.yawOffset = 0, this.pitchOffset = 0, this.uZ = 0, this.pointedAt = null
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1123` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1082) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1123)

```diff
-         this.limits && (this.yawOffset = hh.yawOffset, this.pitchOffset = hh.pitchOffset, this.mD = hh.mD)
+         this.limits && (this.yawOffset = KK.yawOffset, this.pitchOffset = KK.pitchOffset, this.uZ = KK.uZ)
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1128-L1130` → after: `L1087-L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1087-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1087-L1089) · [Before (L1128-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1128-L1130)

```diff
-         const xh = Number.isFinite(bh.YF) ? bh.YF : 0,
-           Vh = Number.isFinite(bh.SF) ? bh.SF : 0;
-         if (bh.pointedAt) this.mD = 0, this.pointedAt = {
+         const pK = Number.isFinite(wK.HJ) ? wK.HJ : 0,
+           aK = Number.isFinite(wK.bJ) ? wK.bJ : 0;
+         if (wK.pointedAt) this.uZ = 0, this.pointedAt = {
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1134` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1093) · [Before (L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1134)

```diff
-         else if (0 !== xh || 0 !== Vh) this.mD = 0, this.yawOffset += xh, this.pitchOffset += Vh;
+         else if (0 !== pK || 0 !== aK) this.uZ = 0, this.yawOffset += pK, this.pitchOffset += aK;
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1136-L1137` → after: `L1095-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1095-L1096) · [Before (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1136-L1137)

```diff
-           const bh = Math.max(0, this.mD + hh - 200) - Math.max(0, this.mD - 200);
-           if (this.mD += hh, void 0 !== Bh.returnMs && bh > 0) {
+           const wK = Math.max(0, this.uZ + KK - 200) - Math.max(0, this.uZ - 200);
+           if (this.uZ += KK, void 0 !== iK.returnMs && wK > 0) {
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1145` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1104) · [Before (L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1145)

```diff
-         if (hh.maxYaw >= 180) this.yawOffset = (0, ch.u)(0, this.yawOffset);
+         if (KK.maxYaw >= 180) this.yawOffset = (0, ZK.B)(0, this.yawOffset);
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1147` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1106) · [Before (L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1147)

```diff
-           const bh = (0, zh.e)(hh.maxYaw);
+           const wK = (0, FK.g)(KK.maxYaw);
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1150` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1150)

```diff
-         const bh = (0, zh.e)(hh.maxPitch);
+         const wK = (0, FK.g)(KK.maxPitch);
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1154-L1156` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1113-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1113-L1115) · [Before (L1154-L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1154-L1156)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, ch.u)(hh.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - hh.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
-         const Bh = (0, ch.i)(hh.pitch + this.pitchOffset);
-         this.pitchOffset = Bh - hh.pitch, bh.heading = (0, ch.r)(hh.heading + this.yawOffset), bh.pitch = Bh
+         this.pointedAt && this.limits && (this.yawOffset = (0, ZK.B)(KK.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - KK.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const iK = (0, ZK.m)(KK.pitch + this.pitchOffset);
+         this.pitchOffset = iK - KK.pitch, wK.heading = (0, ZK.z)(KK.heading + this.yawOffset), wK.pitch = iK
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1159` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1118) · [Before (L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1159)

```diff
-         bh.heading = (0, ch.r)(hh.heading - this.yawOffset), bh.pitch = (0, ch.i)(hh.pitch - this.pitchOffset)
+         wK.heading = (0, ZK.z)(KK.heading - this.yawOffset), wK.pitch = (0, ZK.m)(KK.pitch - this.pitchOffset)
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1187` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146) · [Before (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1187)

```diff
-       for (let Oh = 0; Oh < 3; Oh++) kh[Oh] = Vh ? hh[Oh] * xh : Bh[Oh] - bh[Oh];
+       for (let XK = 0; XK < 3; XK++) AK[XK] = aK ? KK[XK] * pK : iK[XK] - wK[XK];
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1210-L1213` → after: `L1169-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1169-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1169-L1172) · [Before (L1210-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1210-L1213)

```diff
-       const vh = kh ? hh : 2 * bh - Bh,
-         Zh = Oh ? Bh : 2 * bh - hh,
-         Rh = kh ? xh : Vh,
-         nh = Oh ? Vh : xh,
+       const VK = AK ? KK : 2 * wK - iK,
+         rK = XK ? iK : 2 * wK - KK,
+         QK = AK ? pK : aK,
+         WK = XK ? aK : pK,
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1232` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1191) · [Before (L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1232)

```diff
-       return Math.abs(hh.pitch) >= ch.c
+       return Math.abs(KK.pitch) >= ZK.b
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1260` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1219) · [Before (L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1260)

```diff
-         if (kh > 0 && "aim" !== Rh && "aim" !== nh && this.liveTangent(hh, vh)) return Bh.heading = (0, ch.r)(vh.heading), void(Bh.pitch = vh.pitch);
+         if (AK > 0 && "aim" !== QK && "aim" !== WK && this.liveTangent(KK, VK)) return iK.heading = (0, ZK.z)(VK.heading), void(iK.pitch = VK.pitch);
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1262` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1221) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1262)

```diff
-         !Oh && kh > 0 && ("tangent" === Rh && this.liveTangent(hh, vh), "tangent" === nh && this.liveTangent(hh, Zh)), "none" === Rh ? (0, ch.j)(Zh, vh) : "none" === nh && (0, ch.j)(vh, Zh);
+         !XK && AK > 0 && ("tangent" === QK && this.liveTangent(KK, VK), "tangent" === WK && this.liveTangent(KK, rK)), "none" === QK ? (0, ZK.n)(rK, VK) : "none" === WK && (0, ZK.n)(VK, rK);
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1265-L1267` → after: `L1224-L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1224-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1224-L1226) · [Before (L1265-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1265-L1267)

```diff
-           Th = (0, ch.v)(vh.heading, Zh.heading),
-           Hh = kB(hh, oh ? (0, ch.v)(vh.heading, this.beforeAngles.heading) : 0, vh.heading, Th, Wh ? (0, ch.v)(Th, this.afterAngles.heading) : 0, oh, Wh);
-         Bh.heading = (0, ch.r)(Hh), Bh.pitch = (0, ch.i)(kB(hh, this.beforeAngles.pitch, vh.pitch, Zh.pitch, this.afterAngles.pitch, oh, Wh))
+           sK = (0, ZK.C)(VK.heading, rK.heading),
+           jK = Vi(KK, UK ? (0, ZK.C)(VK.heading, this.beforeAngles.heading) : 0, VK.heading, sK, vK ? (0, ZK.C)(sK, this.afterAngles.heading) : 0, UK, vK);
+         iK.heading = (0, ZK.z)(jK), iK.pitch = (0, ZK.m)(Vi(KK, this.beforeAngles.pitch, VK.pitch, rK.pitch, this.afterAngles.pitch, UK, vK))
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1279` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1238) · [Before (L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1279)

```diff
-         if (Vh.lookDirection) return (0, ch.n)(Vh.lookDirection, xh), "aim";
+         if (aK.lookDirection) return (0, ZK.r)(aK.lookDirection, pK), "aim";
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1282` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1241) · [Before (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1282)

```diff
-           if (hh) return (0, ch.o)(bh, hh, xh), "aim"
+           if (KK) return (0, ZK.v)(wK, KK, pK), "aim"
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1285` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1244) · [Before (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1285)

```diff
-         return kh ? ((0, ch.j)(kh, xh), "tangent") : "none"
+         return AK ? ((0, ZK.n)(AK, pK), "tangent") : "none"
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1292` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1251) · [Before (L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1292)

```diff
-         return Mb(Vh) > 1e-9 ? ((0, ch.n)(Vh, bh), !0) : !(hB(Bh, xh) < Ab) && ((0, ch.n)(BB(Bh, xh, hh.u < .5 ? hh.toTangent : hh.fromTangent, Vh), bh), !0)
+         return nw(aK) > 1e-9 ? ((0, ZK.r)(aK, wK), !0) : !(wi(iK, pK) < lw) && ((0, ZK.r)(ai(iK, pK, KK.u < .5 ? KK.toTangent : KK.fromTangent, aK), wK), !0)
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1297` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1256) · [Before (L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1297)

```diff
-         if (Mb(Vh) > 1e-9) return (0, ch.n)(Vh, {
+         if (nw(aK) > 1e-9) return (0, ZK.r)(aK, {
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1301-L1302` → after: `L1260-L1261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1260-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1260-L1261) · [Before (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1301-L1302)

```diff
-         const kh = null !== (xh = this.restDirectionTo(Bh, Bh + 1, hh, bh)) && void 0 !== xh ? xh : this.restDirectionTo(Bh, Bh - 1, hh, bh);
-         return kh ? (0, ch.n)(kh, {
+         const AK = null !== (pK = this.restDirectionTo(iK, iK + 1, KK, wK)) && void 0 !== pK ? pK : this.restDirectionTo(iK, iK - 1, KK, wK);
+         return AK ? (0, ZK.r)(AK, {
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1322` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1281) · [Before (L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1322)

```diff
-       }(hh.lookDirection, bh.lookDirection) : (xh = hh.lookAt, Vh = bh.lookAt, "object" !== typeof xh || "object" !== typeof Vh ? xh === Vh : hB(xh, Vh) < Ab);
+       }(KK.lookDirection, wK.lookDirection) : (pK = KK.lookAt, aK = wK.lookAt, "object" !== typeof pK || "object" !== typeof aK ? pK === aK : wi(pK, aK) < lw);
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1349` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1308) · [Before (L1349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1349)

```diff
-             easing: (0, Hb.v)(null !== (bh = hh.easing) && void 0 !== bh ? bh : "linear")
+             easing: (0, jw.n)(null !== (wK = KK.easing) && void 0 !== wK ? wK : "linear")
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1363-L1366` → after: `L1322-L1325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1322-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1322-L1325) · [Before (L1363-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1363-L1366)

```diff
-             const Oh = null !== hh && void 0 !== hh ? hh : xB(null !== Bh && void 0 !== Bh ? Bh : bh, bh),
-               vh = null !== Bh && void 0 !== Bh ? Bh : xB(null !== hh && void 0 !== hh ? hh : bh, bh),
-               Zh = hh ? xh : Vh,
-               Rh = Bh ? Vh : xh,
+             const XK = null !== KK && void 0 !== KK ? KK : Ai(null !== iK && void 0 !== iK ? iK : wK, wK),
+               VK = null !== iK && void 0 !== iK ? iK : Ai(null !== KK && void 0 !== KK ? KK : wK, wK),
+               rK = KK ? pK : aK,
+               QK = iK ? aK : pK,
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1403` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1362) · [Before (L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1403)

```diff
-         return Bh.index = xh, Bh.toIndex = Vh, Bh.segmentMs = kh, Bh.u = kh > 0 ? (0, Hb.r)((hh - bh[xh].timeMs) / kh, bh[xh].easing) : 1, Bh.curved = this.smooth && kh > 0, Bh.beforeIndex = this.prevNodes[xh], Bh.afterIndex = this.nextNodes[Vh], Bh.beforeMs = this.prevGaps[xh],  … [truncated]
+         return iK.index = pK, iK.toIndex = aK, iK.segmentMs = AK, iK.u = AK > 0 ? (0, jw.j)((KK - wK[pK].timeMs) / AK, wK[pK].easing) : 1, iK.curved = this.smooth && AK > 0, iK.beforeIndex = this.prevNodes[pK], iK.afterIndex = this.nextNodes[aK], iK.beforeMs = this.prevGaps[pK],  … [truncated]
```
