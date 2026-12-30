# Changed — Bundle Modifications Report (Part 024 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `24 / 182` (**276** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (529 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 471. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10634-L10635` → after: `L10036-L10058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10036-L10058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10036-L10058) · [Before (L10634-L10635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10634-L10635)

```diff
-           set vignetteBlendMode(mm) {
-             this._vignetteBlendMode !== mm && (this._vignetteBlendMode = mm, this._updateParameters())
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const mm = this.getFlags(),
+           xm = this.getFlagVariants();
+         return {
+           flags: mm.filter((mm => xm[mm])),
+           flagVariants: Object.keys(xm).filter((mm => xm[mm])).reduce(((mm, Qm) => (mm[Qm] = xm[Qm], mm)), {})
+         }
+       }
+       _fireFeatureFlagsCallbacks(mm) {
+         this._rebuildEventProperties();
+         const {
+           flags: xm,
+           flagVariants: Qm
+         } = this._prepareFeatureFlagsForCallbacks();
+ ... (7 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10637-L10638` → after: `L10060-L10231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10060-L10231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10060-L10231) · [Before (L10637-L10638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10637-L10638)

```diff
-           get vignetteEnabled() {
-             return this._vignetteEnabled
+         }))
+       }
+       setPersonPropertiesForFlags(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._setPersonPropertiesForFlags(mm, xm)
+       }
+       _setPersonPropertiesForFlags(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const Qm = this._prop("$stored_person_properties") || {},
+           am = (null == mm ? void 0 : mm.$set) || ((null == mm ? void 0 : mm.$set_once) ? {} : mm),
+           Xm = null == mm ? void 0 : mm.$set_once,
+           Om = {};
+         if (Xm)
+           for (const nm in Xm)({}).hasOwnProperty.call(Xm, nm) && (nm in Qm || (Om[nm] = Xm[nm]));
+         this._set({
+           [Vm]: PX(PX(PX({}, Qm), Om), am)
+ ... (156 more added lines; see GitHub link above)
```

#### 473. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10640-L10641` → after: `L10233-L10251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10233-L10251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10233-L10251) · [Before (L10640-L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10640-L10641)

```diff
-           set vignetteEnabled(mm) {
-             this._vignetteEnabled !== mm && (this._vignetteEnabled = mm, this._updateParameters())
+         })
+       }
+       constructor(mm, xm) {
+         var Qm;
+         this._configSource = mm, this._getSdkContext = xm, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = En("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var mm, xm;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (mm = this._core) || void 0 === mm || mm.onReconnect(), null === (xm = this._consoleCore) || void 0 === xm || xm.onReconnect())
+         }, this._isLogsEnabled = !!(null === (Qm = mm.get()) || void 0 === Qm ? void 0 : Qm.captureConsoleLogs)
+       }
+       get _isRequestReady() {
+         return !0
+       }
+       _getConsoleLoader() {}
+       _listenForReconnect() {
+         if (!this._listeningForReconnect) {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10643-L10644` → after: `L10253-L10751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10253-L10751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10253-L10751) · [Before (L10643-L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10643-L10644)

```diff
-           get ditheringEnabled() {
-             return this._ditheringEnabled
+           this._window && (Rn(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
+         }
+       }
+       _buildCore(mm, xm, Qm, am) {
+         this._listenForReconnect();
+         const Xm = Oe(this._configSource.get(), Qm);
+         return [new Gn(this._createHost(mm, xm), Xm, this._coreLogger, (() => this._getSdkContext()), (mm => mm()), void 0, am), Xm]
+       }
+       _getCore() {
+         const mm = this._configSource.get();
+         var xm;
+         return this._core && this._resolvedFrom === mm || (null === (xm = this._core) || void 0 === xm || xm.reset(), this._resolvedFrom = mm, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (mm => {
+           this._queue = mm
+         }))), this._core
+       }
+       _getConsoleCore() {
+ ... (483 more added lines; see GitHub link above)
```

#### 475. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10646-L10647` → after: `L10753-L10754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10753-L10754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10753-L10754) · [Before (L10646-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10646-L10647)

```diff
-           set ditheringEnabled(mm) {
-             this._ditheringEnabled !== mm && (this._ditheringEnabled = mm, this._updateParameters())
+           get _crossTabPersistence() {
+             return this._instance.persistence
```

#### 476. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10649-L10650` → after: `L10756-L10757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10756-L10757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10756-L10757) · [Before (L10649-L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10649-L10650)

```diff
-           get ditheringIntensity() {
-             return this._ditheringIntensity
+           updateConfig(mm, xm) {
+             this._mutableConfigSource.update(mm, xm), this._onConfigUpdated()
```

#### 477. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10652-L10653` → after: `L10759-L10764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10759-L10764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10759-L10764) · [Before (L10652-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10652-L10653)

```diff
-           set ditheringIntensity(mm) {
-             this._ditheringIntensity !== mm && (this._ditheringIntensity = mm, this._updateParameters())
+         }
+       },
+       Ge = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 478. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10655-L10656` → after: `L10766-L10767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10766-L10767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10766-L10767) · [Before (L10655-L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10655-L10656)

```diff
-           get skipFinalColorClamp() {
-             return this._skipFinalColorClamp
+           get _persistence() {
+             return this._instance.persistence
```

#### 479. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10658-L10659` → after: `L10769-L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10769-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10769-L10791) · [Before (L10658-L10659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10658-L10659)

```diff
-           set skipFinalColorClamp(mm) {
-             this._skipFinalColorClamp !== mm && (this._skipFinalColorClamp = mm, this._updateParameters())
+           get started() {
+             var mm;
+             return !!(null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm ? void 0 : mm.isStarted)
+           }
+           get status() {
+             var mm, xm;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (mm = null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm ? void 0 : xm.status) && void 0 !== mm ? mm : this._recordingSta … [truncated]
+           }
+           constructor(mm) {
+             if (this._instance = mm, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = yy, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
+                 var mm, xm;
+                 if (!(null == mQ ? void 0 : mQ.visibilityState) || "visible" === mQ.visibilityState) return !0;
+                 const Qm = null == Cx || null === (mm = Cx.performance) || void 0 === mm || null === (xm = mm.getEntriesByType) || void 0 === xm ? void 0 : xm.call(mm, "visibility-state");
+                 return !(null == Qm ? void 0 : Qm.length) || Qm.some((mm => "visible" === mm.name))
+               })(), this._onVisibilityChange = () => {
+                 var mm, xm;
+ ... (7 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10661-L10662` → after: `L10793-L10798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10793-L10798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10793-L10798) · [Before (L10661-L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10661-L10662)

```diff
-           get applyByPostProcess() {
-             return this._applyByPostProcess
+           dispose() {
+             let {
+               discardBufferedEvents: mm = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var xm;
+             this._sessionRecordingDisposed = !0, null == mQ || null === (xm = mQ.removeEventListener) || void 0 === xm || xm.call(mQ, "visibilitychange", this._onVisibilityChange), mm ? this._discardRecording(!0) : this.stopRecording()
```

#### 481. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10664-L10665` → after: `L10800-L10805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10800-L10805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10800-L10805) · [Before (L10664-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10664-L10665)

```diff
-           set applyByPostProcess(mm) {
-             this._applyByPostProcess !== mm && (this._applyByPostProcess = mm, this._updateParameters())
+           get _isRecordingEnabled() {
+             var mm;
+             const xm = !!(null === (mm = this._instance.get_property("$session_recording_remote_config")) || void 0 === mm ? void 0 : mm.enabled),
+               Qm = !this._config.disable_session_recording,
+               am = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return Cx && xm && Qm && !am
```

#### 482. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10667-L10707` → after: `L10807-L10826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10807-L10826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10807-L10826) · [Before (L10667-L10707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10667-L10707)

```diff
-           get isEnabled() {
-             return this._isEnabled
-           }
-           set isEnabled(mm) {
-             this._isEnabled !== mm && (this._isEnabled = mm, this._updateParameters())
-           }
-           _updateParameters() {
-             this.onUpdateParameters.notifyObservers(this)
-           }
-           getClassName() {
-             return "ImageProcessingConfiguration"
-           }
-           prepareDefines(Hm) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Hm.WHITEBALANCE = !1, Hm.VIGNETTE = !1, Hm.TONEMAPPING = 0, Hm.CONTRAST = !1, Hm.EXPOSURE = !1, Hm.COLORCURVES = !1, Hm.COLORGRADING = !1, Hm. … [truncated]
-             if (Hm.WHITEBALANCE = this._whiteBalanceEnabled, Hm.VIGNETTE = this.vignetteEnabled, Hm.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === mm._VIGNETTEMODE_MULTIPLY, Hm.VIGNETTEBLENDMODEOPAQUE = !Hm.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case mm.TONEMAPPING_KHR_PBR_NEUTRAL:
- ... (25 more removed lines; see GitHub link above)
+           startIfEnabledOrStop(mm) {
+             var xm;
+             if (this._sessionRecordingDisposed) return;
+             if (this._isRecordingEnabled && (null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm ? void 0 : xm.isStarted)) return;
+             const Qm = !kQ(Object.assign) && !kQ(Array.from);
+             this._isRecordingEnabled && Qm ? (this._lazyLoadAndStart(mm), Fy.info("starting")) : (this._recordingStatus = yy, this.stopRecording())
+           }
+           _lazyLoadAndStart(mm) {
+             var xm, Qm;
+             if (this._isRecordingEnabled)
+               if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = ey), (null == YQ || null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.rrweb) || void 0 === xm ? void 0 : xm.record) … [truncated]
+               else {
+                 var am, Xm;
+                 const xm = this._instance.sessionManager;
+                 null === (am = YQ.__PosthogExtensions__) || void 0 === am || null === (Xm = am.loadExternalDependency) || void 0 === Xm || Xm.call(am, this._instance, this._scriptName, (Qm => {
+                   if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === xm) return Qm ? (this._instance.register_for_session({
+ ... (4 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10710-L10713` → after: `L10888-L10958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10888-L10958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10888-L10958) · [Before (L10710-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10710-L10713)

```diff
-             if (mm.setFloat("exposureLinear", this.exposure), mm.setFloat("contrast", this.contrast), this.colorGradingTexture) {
-               mm.setTexture("txColorTransform", this.colorGradingTexture);
-               const Hm = this.colorGradingTexture.getSize().height;
-               mm.setFloat4("colorTransformSettings", (Hm - 1) / Hm, .5 / Hm, Hm, this.colorGradingTexture.level)
+           }
+           onRemoteConfig(mm) {
+             const xm = mm.ok ? mm.config : void 0;
+             return xm && "sessionRecording" in xm ? !1 === xm.sessionRecording ? (this._persistRemoteConfig(xm), void this._discardRecording()) : (this._persistRemoteConfig(xm), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingSt … [truncated]
+               [Gx]: !0
+             }), Fy.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
+           }
+           log(mm) {
+             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
+             var Qm;
+             (null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm ? void 0 : Qm.log) ? this._lazyLoadedSessionRecording.log(mm, xm): Fy.warn("log called before recorder was ready")
+           }
+           get _scriptName() {
+             var mm, xm;
+             const Qm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.get_property(Wm);
+             return (null == Qm || null === (xm = Qm.scriptConfig) || void 0 === xm ? void 0 : xm.script) || "lazy-recorder"
+ ... (55 more added lines; see GitHub link above)
```

#### 484. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10716-L10947` → after: `L10964-L11044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10964-L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10964-L11044) · [Before (L10716-L10947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10716-L10947)

```diff
-           clone() {
-             return Mm.b.Clone((() => new mm), this)
-           }
-           serialize() {
-             return Mm.b.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const Am = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           Hm = [(0, xm.i)()], Um = [(0, xm.G)()], Lm = [(0, xm.y)("colorGradingTexture")], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], Im = [(0, xm.G)()], Km = [(0, xm.G)()], jm = [(0, xm.G)()], Zm = [(0, xm.G)()], Cm = [(0, xm.G)()], nm = [(0, xm.G)()], om = [(0, … [truncated]
-             kind: "field",
- ... (216 more removed lines; see GitHub link above)
+           tryAddCustomEvent(mm, xm) {
+             var Qm;
+             return !!(null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm ? void 0 : Qm.tryAddCustomEvent(mm, xm))
+           }
+           flushBeforeIdentityReset() {
+             var mm, xm;
+             null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || null === (xm = mm.flushBeforeIdentityReset) || void 0 === xm || xm.call(mm)
+           }
+         }
+       },
+       fe = {
+         autocapture: class extends my {
+           constructor(mm) {
+             super(new xy(mm)), this.instance = mm
+           }
+         },
+ ... (65 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10949-L10960` → after: `L11046-L11064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11046-L11064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11046-L11064) · [Before (L10949-L10960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10949-L10960)

```diff
-             },
-             metadata: Am
-           }, jH, ZH), (0, dm.h)(null, null, em, {
-             kind: "field",
-             name: "vignetteColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "vignetteColor" in mm,
-               get: mm => mm.vignetteColor,
-               set: (mm, Hm) => {
-                 mm.vignetteColor = Hm
+               this._lastLocation = Qm
+             } catch (xm) {
+               In.error(`Error capturing ${mm} pageview`, xm)
+             }
+           }
+           _isUrlChanging(mm) {
+             var xm, Qm;
+             return !(rQ(mm) || !Cx) && (null === (xm = pY(String(mm))) || void 0 === xm ? void 0 : xm.href) !== (null === (Qm = Cx.location) || void 0 === Qm ? void 0 : Qm.href)
+           }
+           _flushPendingPageview() {
+             const mm = this._pendingPageview;
+             if (mm) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 mm()
+               } catch (mm) {
+ ... (3 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10962-L11518` → after: `L11066-L11067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11066-L11067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11066-L11067) · [Before (L10962-L11518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10962-L11518)

```diff
-             },
-             metadata: Am
-           }, CH, nH), (0, dm.h)(null, null, Sm, {
-             kind: "field",
-             name: "vignetteCameraFov",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "vignetteCameraFov" in mm,
-               get: mm => mm.vignetteCameraFov,
-               set: (mm, Hm) => {
-                 mm.vignetteCameraFov = Hm
-               }
-             },
-             metadata: Am
-           }, oH, zH), (0, dm.h)(null, null, rm, {
- ... (541 more removed lines; see GitHub link above)
+               this._lastLocation = this._getCurrentLocation()
+             }
```

#### 487. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11520-L11529` → after: `L11069-L11076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11069-L11076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11069-L11076) · [Before (L11520-L11529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11520-L11529)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(Hm) {
-           this.fillMode = Hm ? mm.WireFrameFillMode : mm.TriangleFillMode
-         }
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case mm.PointFillMode:
-             case mm.PointListDrawMode:
-               return !0
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const mm = () => {
+               this._capturePageview("popstate")
+             };
+             Rn(Cx, "popstate", mm), this._popstateListener = () => {
+               Cx && Cx.removeEventListener("popstate", mm)
+             }
```

#### 488. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11531-L11678` → after: `L11078-L11085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11078-L11085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11078-L11085) · [Before (L11531-L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11531-L11678)

```diff
-           return this._scene.forcePointsCloud
-         }
-         set pointsCloud(Hm) {
-           this.fillMode = Hm ? mm.PointFillMode : mm.TriangleFillMode
-         }
-         get fillMode() {
-           return this._fillMode
-         }
-         set fillMode(Hm) {
-           this._fillMode !== Hm && (this._fillMode = Hm, this.markAsDirty(mm.MiscDirtyFlag))
-         }
-         get useLogarithmicDepth() {
-           return this._useLogarithmicDepth
-         }
-         set useLogarithmicDepth(mm) {
-           const Hm = this.xUm().JR().getCaps().fragmentDepthSupported;
- ... (132 more removed lines; see GitHub link above)
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const mm = () => {
+               this._capturePageview("hashchange")
+             };
+             Rn(Cx, "hashchange", mm), this._hashchangeListener = () => {
+               Cx && Cx.removeEventListener("hashchange", mm)
+             }
```

#### 489. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11680-L11682` → after: `L11087-L11090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11087-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11087-L11090) · [Before (L11680-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const mm = this._scene.JR();
-             this._cachedColorWriteState = mm.getColorWrite(), mm.setColorWrite(!1)
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
```

#### 490. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11684-L11686` → after: `L11092-L11094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11092-L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11092-L11094) · [Before (L11684-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const mm = this._scene.JR();
-             this._cachedDepthFunctionState = mm.getDepthFunction() || 0, mm.setDepthFunction(this.depthFunction)
+           constructor(mm) {
+             var xm;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = mm, this._enabledServerSide = !!(null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.props[Nm]), this.rageclicks = new zK(mm.config.rageclick)
```

#### 491. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11688-L11691` → after: `L11096-L11097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11096-L11097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11096-L11097) · [Before (L11688-L11691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11688-L11691)

```diff
-         }
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.JR().setDepthFunction(this._cachedDepthFunctionState)
+           initialize() {
+             this.startIfEnabled()
```

#### 492. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11693-L11694` → after: `L11099-L11101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11099-L11101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11099-L11101) · [Before (L11693-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.JR().setDepthWrite(this._cachedDepthWriteState)
+           get flushIntervalMilliseconds() {
+             let mm = 5e3;
+             return AQ(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (mm = this._config.capture_heatmaps.flush_interval_milliseconds), mm
```

#### 493. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11696-L11697` → after: `L11103-L11104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11103-L11104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11103-L11104) · [Before (L11696-L11697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.JR().setColorWrite(this._cachedColorWriteState)
+           get isEnabled() {
+             return rQ(this._config.capture_heatmaps) ? rQ(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
```

#### 494. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11699-L11717` → after: `L11106-L11112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11106-L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11106-L11112) · [Before (L11699-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11699-L11717)

```diff
-         }
-         getAnimatables() {
-           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
-         }
-         getActiveTextures() {
-           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
-         }
-         hasTexture(mm) {
-           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = mm, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
-         }
-         clone(mm) {
-           return null
-         }
-         _clonePlugins(Hm, Um) {
-           const dm = {};
-           if (this._serializePlugins(dm), mm._ParsePlugins(dm, Hm, this._scene, Um), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           startIfEnabled() {
+             if (this.isEnabled) {
+               if (this._initialized) return;
+               Vy.info("starting..."), this._setupListeners(), this._onVisibilityChange()
+             } else {
+               var mm;
+               clearInterval(null !== (mm = this._flushInterval) && void 0 !== mm ? mm : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 495. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11719-L11725` → after: `L11114-L11173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11114-L11173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11114-L11173) · [Before (L11719-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const mm = [];
-             for (const Hm in this.meshMap) {
-               const Um = this.meshMap[Hm];
-               Um && mm.push(Um)
+           }
+           onRemoteConfig(mm) {
+             if (!mm.ok) return;
+             const xm = mm.config;
+             if (!("heatmaps" in xm)) return;
+             const Qm = !!xm.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [Nm]: Qm
+             }), this._enabledServerSide = Qm, this.startIfEnabled()
+           }
+           getAndClearBuffer() {
+             const mm = this._buffer;
+             return this._buffer = void 0, mm
+           }
+           _onDeadClick(mm) {
+             Dy(mm.originalEvent) && this._onClick(mm.originalEvent, "deadclick")
+ ... (44 more added lines; see GitHub link above)
```

#### 496. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11729-L11827` → after: `L11176-L11332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11176-L11332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11176-L11332) · [Before (L11729-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11729-L11827)

```diff
-           return this._scene.meshes.filter((mm => mm.material === this))
-         }
-         forceCompilation(mm, Hm, Um, dm) {
-           const xm = {
-               clipPlane: !1,
-               useInstances: !1,
-               ...Um
-             },
-             Am = this.xUm(),
-             Dm = this.allowShaderHotSwapping;
-           this.allowShaderHotSwapping = !1;
-           const Bm = () => {
-             if (!this._scene || !this._scene.JR()) return;
-             const Um = Am.clipPlane;
-             if (xm.clipPlane && (Am.clipPlane = new hm.e(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
-               let Um = !0,
- ... (83 more removed lines; see GitHub link above)
+           _onClick(mm) {
+             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
+             var Qm;
+             if (sg(mm.target) || !Dy(mm)) return;
+             const am = this._getProperties(mm, xm);
+             (null === (Qm = this.rageclicks) || void 0 === Qm ? void 0 : Qm.isRageClick(mm.clientX, mm.clientY, (new Date).getTime())) && XY(pg(mm), this.instance.config.rageclick) && this._capture(PX(PX({}, am), {}, {
+               type: "rageclick"
+             })), this._capture(am)
+           }
+           _onMouseMove(mm) {
+             !sg(mm.target) && Dy(mm) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
+               this._capture(this._getProperties(mm, "mousemove"))
+             }), 500))
+           }
+           _capture(mm) {
+             if (!Cx) return;
+ ... (141 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11831-L30366` → after: `L11344-L11382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11344-L11382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11344-L11382) · [Before (L11831-L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L11831-L30366)

```diff
-         setPrePassRenderer(mm) {
-           return !1
-         }
-         dispose(mm, Hm, Um) {
-           const dm = this.xUm();
-           if (dm.stopAnimation(this), dm.freeProcessedMaterials(), dm.removeMaterial(this), this._eventInfo.forceDisposeTextures = Hm, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const mm = this._parentContainer.materials.indexOf(this);
-             mm > -1 && this._parentContainer.materials.splice(mm, 1), this._parentContainer = null
-           }
-           if (!0 !== Um)
-             if (this.meshMap)
-               for (const xm in this.meshMap) {
-                 const mm = this.meshMap[xm];
-                 this._disposeMeshResources(mm)
-               } else {
-                 const mm = dm.meshes;
- ... (18520 more removed lines; see GitHub link above)
+       },
+       he = {
+         exceptionObserver: class {
+           constructor(mm) {
+             var xm;
+             this._startCapturing = () => {
+               var mm;
+               if (!Cx || !this.isEnabled || !(null === (mm = YQ.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.errorWrappingFunctions)) return;
+               const xm = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 Qm = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 am = YQ.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = xm(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Qm(this.captureExceptio … [truncated]
+               } catch (mm) {
+                 Qy.error("failed to start", mm), this._stopCapturing()
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30368-L30370` → after: `L11384-L11385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11384-L11385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11384-L11385) · [Before (L30368-L30370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30368-L30370)

```diff
-           const Am = dm.hasThinInstances || "InstancedMesh" === dm.getClassName() || "InstancedLinesMesh" === dm.getClassName() || Um.getCaps().instancedArrays && dm.instances.length > 0;
-           for (let mm = 0, Hm = this._isReadyForMeshStage; mm < Hm.length; mm++) {
-             Hm[mm].action(dm, Am) || (xm = !1)
+           get isEnabled() {
+             return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
```

#### 499. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30372-L30383` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11387-L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11387-L11388) · [Before (L30372-L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30372-L30383)

```diff
-           if (!Hm) continue;
-           const Dm = dm.material || this.defaultMaterial;
-           if (Dm)
-             if (Dm._storeEffectOnSubMeshes)
-               for (const mm of dm.DUm) {
-                 const Hm = mm.pUm();
-                 Hm && Hm.hasRenderTargetTextures && null != Hm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Hm) && (this._processedMaterials.push(Hm), this._materialsRenderTargets.concatWithNoDuplicate(Hm.getRenderTargetTextures()))
-               } else Dm.hasRenderTargetTextures && null != Dm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Dm) && (this._processedMaterials.push(Dm), this._materialsRenderTargets.concatWithNoDuplicate(Dm.getRenderTargetTextures()))
-         }
-         if (Hm) {
-           for (mm = 0; mm < this._materialsRenderTargets.length; ++mm) {
-             this._materialsRenderTargets.data[mm].isReadyForRendering() || (xm = !1)
+           startIfEnabledOrStop() {
+             this.isEnabled ? (Qy.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
```

#### 500. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30385-L30386` → after: `L11390-L11395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11390-L11395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11390-L11395) · [Before (L30385-L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30385-L30386)

```diff
-           for (mm = 0; mm < this.customRenderTargets.length; ++mm) {
-             this.customRenderTargets[mm].isReadyForRendering() || (xm = !1)
+           _loadScript(mm) {
+             var xm, Qm, am;
+             (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.errorWrappingFunctions) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "exception-a … [truncated]
+               if (xm) return Qy.error("failed to load script", xm);
+               mm()
+             }))
```

#### 501. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30388-L30543` → after: `L11397-L11399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11397-L11399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11397-L11399) · [Before (L30388-L30543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30388-L30543)

```diff
-         }
-         for (mm = 0; mm < this.geometries.length; mm++) {
-           2 === this.geometries[mm].delayLoadState && (xm = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const Am of this.activeCameras) Am.isReady(!0) || (xm = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (xm = !1));
-         for (const Am of this.particleSystems) Am.isReady() || (xm = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const Am of this.proceduralTextures) Am.isReady() || (xm = !1);
-         if (this.layers)
-           for (const Am of this.layers) Am.isReady() || (xm = !1);
-         if (this.effectLayers)
-           for (const Am of this.effectLayers) Am.isLayerReady() || (xm = !1);
-         for (const Am of this._isReadyChecks) Am.isReady() || (xm = !1);
-         return Um.areAllEffectsReady() || (xm = !1), Um.currentRenderPassId = dm, xm
- ... (140 more removed lines; see GitHub link above)
+           _stopCapturing() {
+             var mm, xm, Qm;
+             null === (mm = this._unwrapOnError) || void 0 === mm || mm.call(this), this._unwrapOnError = void 0, null === (xm = this._unwrapUnhandledRejection) || void 0 === xm || xm.call(this), this._unwrapUnhandledRejection = void 0, null === (Qm = this._unwrapConsoleError) ||  … [truncated]
```

#### 502. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30545-L30594` → after: `L11401-L11406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11401-L11406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11401-L11406) · [Before (L30545-L30594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30545-L30594)

```diff
-           mm._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), mm.parent || mm._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(mm), Hm
-       }
-       removeSkeleton(mm) {
-         const Hm = this.skeletons.indexOf(mm);
-         return -1 !== Hm && (this.skeletons.splice(Hm, 1), this.onSkeletonRemovedObservable.notifyObservers(mm), this._executeActiveContainerCleanup(this._activeSkeletons)), Hm
-       }
-       removeMorphTargetManager(mm) {
-         const Hm = this.morphTargetManagers.indexOf(mm);
-         return -1 !== Hm && this.morphTargetManagers.splice(Hm, 1), Hm
-       }
-       removeLight(mm) {
-         const Hm = this.lights.indexOf(mm);
-         if (-1 !== Hm) {
-           for (const Hm of this.meshes) Hm._removeLightSource(mm, !1);
- ... (34 more removed lines; see GitHub link above)
+           onRemoteConfig(mm) {
+             if (!mm.ok) return;
+             const xm = mm.config;
+             "autocaptureExceptions" in xm && (this._remoteEnabled = !!xm.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
+               [wm]: this._remoteEnabled
+             }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
```

#### 503. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30596-L30726` → after: `L11408-L11687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11408-L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11408-L11687) · [Before (L30596-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30596-L30726)

```diff
-           mm._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(mm), Hm
-       }
-       removeActionManager(mm) {
-         const Hm = this.actionManagers.indexOf(mm);
-         return -1 !== Hm && this.actionManagers.splice(Hm, 1), Hm
-       }
-       removeTexture(mm) {
-         const Hm = this.textures.indexOf(mm);
-         return -1 !== Hm && this.textures.splice(Hm, 1), this.onTextureRemovedObservable.notifyObservers(mm), Hm
-       }
-       removeFrameGraph(mm) {
-         const Hm = this.frameGraphs.indexOf(mm);
-         return -1 !== Hm && this.frameGraphs.splice(Hm, 1), this.onFrameGraphRemovedObservable.notifyObservers(mm), Hm
-       }
- ... (115 more removed lines; see GitHub link above)
+           onConfigChange() {
+             this._config = this._requiredConfig()
+           }
+           captureException(mm) {
+             try {
+               var xm, Qm, am;
+               const Xm = null !== (xm = null == mm || null === (Qm = mm.$exception_list) || void 0 === Qm || null === (Qm = Qm[0]) || void 0 === Qm ? void 0 : Qm.type) && void 0 !== xm ? xm : "Exception";
+               if (this._rateLimiter.consumeRateLimit(Xm)) return void Qy.info("Skipping exception capture because of client rate limiting.", {
+                 exception: Xm
+               });
+               null === (am = this._instance.exceptions) || void 0 === am || am.sendExceptionEvent(mm)
+             } catch (mm) {}
+           }
+         },
+         exceptions: class {
+           constructor(mm) {
+ ... (264 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30909-L30975` → after: `L11690-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11690-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11690-L11805) · [Before (L30909-L30975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(mm) {
-         const Hm = this.getMeshById(mm);
-         if (Hm) return Hm;
-         const Um = this.getTransformNodeById(mm);
-         if (Um) return Um;
-         const dm = this.getLightById(mm);
-         if (dm) return dm;
-         const xm = this.getCameraById(mm);
-         if (xm) return xm;
-         const Am = this.getBoneById(mm);
-         return Am || null
-       }
-       getNodeByName(mm) {
-         const Hm = this.getMeshByName(mm);
- ... (51 more removed lines; see GitHub link above)
+       },
+       Ue = PX({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(mm) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = mm
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(mm) {
+             if (!mm.ok) return;
+             const xm = mm.config;
+             if ("productTours" in xm) {
+ ... (100 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30978-L30985` → after: `L11808-L12016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11808-L12016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L11808-L12016) · [Before (L30978-L30985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(mm) {
-         for (let Hm = 0; Hm < this.morphTargetManagers.length; ++Hm) {
-           const Um = this.morphTargetManagers[Hm];
-           for (let Hm = 0; Hm < Um.numTargets; ++Hm) {
-             const dm = Um.getTarget(Hm);
-             if (dm.name === mm) return dm
+       }, se),
+       Ne = {
+         siteApps: class {
+           constructor(mm) {
+             this._instance = mm, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(mm, xm) {
+             if (!xm) return;
+             const Qm = this.globalsForEvent(xm);
+             this._bufferedInvocations.push(Qm), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var mm;
+ ... (193 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30988-L30993` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12019-L12053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12019-L12053) · [Before (L30988-L30993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(mm) {
-         for (let Hm = 0; Hm < this.postProcesses.length; ++Hm) {
-           const Um = this.postProcesses[Hm];
-           if (Um.name === mm) return Um
+       },
+       we = {
+         tracingHeaders: class {
+           constructor(mm) {
+             this._instance = mm, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const mm = this._syncHostnamesForPatch();
+               var xm, Qm;
+               mm ? (kQ(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.tracingHeadersPatchFns) || void 0 === xm ? void 0 : xm._patchXHR(mm, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(mm) {
+             var xm, Qm, am;
+             (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.tracingHeadersPatchFns) ? mm(): null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L30995-L31018` → after: `L12055-L12083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12055-L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12055-L12083) · [Before (L30995-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(mm) {
-         return -1 !== this._activeMeshes.indexOf(mm)
-       }
-       get uid() {
-         return this._uid || (this._uid = dm.g.RandomId()), this._uid
-       }
-       addExternalData(mm, Hm) {
-         return this._externalData || (this._externalData = new Pm), this._externalData.add(mm, Hm)
-       }
-       getExternalData(mm) {
-         return this._externalData ? this._externalData.get(mm) : null
-       }
-       getOrAddExternalDataWithFactory(mm, Hm) {
-         return this._externalData || (this._externalData = new Pm), this._externalData.getOrAddWithFactory(mm, Hm)
- ... (8 more removed lines; see GitHub link above)
+       },
+       Ie = PX({
+         surveys: class extends Sy {
+           constructor(mm) {
+             var xm;
+             super(new fy(mm), (xm = mm, {
+               get projectToken() {
+                 return xm.config.token
+               },
+               kv: new Gy(xm)
+             })), this._instance = mm
+           }
+           _sendSurveysRequest(mm, xm) {
+             const Qm = xm.query ? Sc(mm, xm.query) : mm;
+             return new Promise((mm => {
+               var am;
+ ... (13 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31023-L31037` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12086-L12090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12086-L12090) · [Before (L31023-L31037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31023-L31037)

```diff
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(mm) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== mm && (mm && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = mm)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let mm = 0; mm < this.activeCameras.length; mm++) {
-             const Hm = this.activeCameras[mm];
-             Hm && Hm._activeMeshes && Hm._activeMeshes.dispose()
+       }, se),
+       Ee = {
+         toolbar: class {
+           constructor(mm) {
+             this.instance = mm
```

#### 509. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31039-L31044` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12092-L12093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12092-L12093) · [Before (L31039-L31044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let mm = 0; mm < this.textures.length; mm++) {
-             const Hm = this.textures[mm];
-             Hm && Hm.renderList && Hm.freeRenderingGroups()
+           _setToolbarState(mm) {
+             YQ.ph_toolbar_state = mm
```

#### 510. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31046-L31078` → after: `L12095-L12152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12095-L12152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12095-L12152) · [Before (L31046-L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31046-L31078)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Hm = arguments.length > 1 ? arguments[1] : void 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0,
-           dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const Dm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (17 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var mm;
+             return null !== (mm = YQ.ph_toolbar_state) && void 0 !== mm ? mm : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var am, Xm;
+             if (Hn(this.instance.config)) return !1;
+             if (!Cx || !mQ) return !1;
+             mm = null !== (am = mm) && void 0 !== am ? am : Cx.location, Qm = null !== (Xm = Qm) && void 0 !== Xm ? Xm : Cx.history;
+             try {
+ ... (42 more added lines; see GitHub link above)
```

#### 511. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31080-L31093` → after: `L12154-L12164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12154-L12164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12154-L12164) · [Before (L31080-L31093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Am, this._skipEvaluateActiveMeshesCompletely = mm, dm)
-               for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
-             Hm && Hm()
-           } else Um && Um("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const Hm = this.meshes[mm];
-           Hm._internalAbstractMeshDataInfo && (Hm._internalAbstractMeshDataInfo._isActive = !1)
+             return !0
+           }
+           _loadEditor(mm) {
+             return this.loadToolbar(mm)
+           }
+           maybeLoadEditor() {
+             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(mm, xm, Qm)
+           }
```

#### 512. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31095-L31111` → after: `L12166-L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12166-L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12166-L12207) · [Before (L31095-L31111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const mm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const Hm of mm) Hm.objectRenderer._unfreezeActiveMeshes()
-         } else
-           for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._unFreeze();
-         return this._activeMeshesFrozen = !1, this
-       }
-       _executeActiveContainerCleanup(mm) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => mm.dispose()))
-       }
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const mm = this._activeMeshes.length;
-             for (let Hm = 0; Hm < mm; Hm++) {
- ... (1 more removed lines; see GitHub link above)
+       },
+       Be = PX({
+         experiments: class mm {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(xm) {
+             var Qm = this;
+             this._instance = xm, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+               let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+               Qm.getWebExperiments((xm => {
+                 mm._logInfo("retrieved web experiments from the server"), Qm._flagToExperiments = new Map, xm.forEach((xm => {
+                   if (xm.feature_flag_key) {
+                     var am;
+                     Qm._flagToExperiments && (mm._logInfo("setting flag key ", xm.feature_flag_key, " to web experiment ", xm), null === (am = Qm._flagToExperiments) || void 0 === am || am.set(xm.feature_flag_key, xm));
+                     const Xm = Qm._instance.getFeatureFlag(xm.feature_flag_key);
+ ... (26 more added lines; see GitHub link above)
```

#### 513. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31114-L31141` → after: `L12210-L12248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12210-L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12210-L12248) · [Before (L31114-L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const mm = this._activeParticleSystems.length;
-             for (let Hm = 0; Hm < mm; Hm++) this._activeParticleSystems.data[Hm].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let xm = 0, Am = this._beforeEvaluateActiveMeshStage; xm < Am.length; xm++) {
-           Am[xm].action()
-         }
-         const mm = this.getActiveMeshCandidates(),
-           Hm = mm.length,
-           Um = Vm.e.Enabled,
-           dm = this.customLODSelector;
-         for (let xm = 0; xm < Hm; xm++) {
- ... (12 more removed lines; see GitHub link above)
+           previewWebExperiment() {
+             const xm = mm.getWindowLocation();
+             if (null == xm ? void 0 : xm.search) {
+               const Qm = lY(null == xm ? void 0 : xm.search, "__experiment_id"),
+                 am = lY(null == xm ? void 0 : xm.search, "__experiment_variant");
+               Qm && am && (mm._logInfo(`previewing web experiments ${Qm} && ${am}`), this.getWebExperiments((mm => {
+                 this._showPreviewWebExperiment(parseInt(Qm), am, mm)
+               }), !1, !0))
+             }
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(mm, xm, Qm) {
+             if (this._config.disable_web_experiments && !Qm) return mm([]);
+             const am = this._instance.get_property("$web_experiments");
+ ... (23 more added lines; see GitHub link above)
```

#### 514. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31144-L31151` → after: `L12252-L12287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12252-L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12252-L12287) · [Before (L31144-L31151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let mm = 0; mm < this.particleSystems.length; mm++) {
-             const Hm = this.particleSystems[mm];
-             if (!Hm.isStarted() || !Hm.emitter) continue;
-             const Um = Hm.emitter;
-             Um.position && !Um.isEnabled() || (this._activeParticleSystems.push(Hm), Hm.animate(), this._renderingManager.dispatchParticles(Hm))
+           static getWindowLocation() {
+             return null == Cx ? void 0 : Cx.location
+           }
+           static _matchUTMConditions(mm) {
+             var xm;
+             if (rQ(mm.conditions) || rQ(null === (xm = mm.conditions) || void 0 === xm ? void 0 : xm.utm)) return !0;
+             const Qm = LY();
+             if (Qm.utm_source) {
+               var am, Xm, Om, nm, gm, Ym, cm, Km;
+               const xm = !(null === (am = mm.conditions) || void 0 === am || null === (am = am.utm) || void 0 === am ? void 0 : am.utm_campaign) || (null === (Xm = mm.conditions) || void 0 === Xm || null === (Xm = Xm.utm) || void 0 === Xm ? void 0 : Xm.utm_campaign) == Qm.utm_cam … [truncated]
+                 ym = !(null === (Om = mm.conditions) || void 0 === Om || null === (Om = Om.utm) || void 0 === Om ? void 0 : Om.utm_source) || (null === (nm = mm.conditions) || void 0 === nm || null === (nm = nm.utm) || void 0 === nm ? void 0 : nm.utm_source) == Qm.utm_source,
+                 em = !(null === (gm = mm.conditions) || void 0 === gm || null === (gm = gm.utm) || void 0 === gm ? void 0 : gm.utm_medium) || (null === (Ym = mm.conditions) || void 0 === Ym || null === (Ym = Ym.utm) || void 0 === Ym ? void 0 : Ym.utm_medium) == Qm.utm_medium,
+                 Fm = !(null === (cm = mm.conditions) || void 0 === cm || null === (cm = cm.utm) || void 0 === cm ? void 0 : cm.utm_term) || (null === (Km = mm.conditions) || void 0 === Km || null === (Km = Km.utm) || void 0 === Km ? void 0 : Km.utm_term) == Qm.utm_term;
+               return xm && em && Fm && ym
+             }
+             return !1
+ ... (20 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31155-L31168` → after: `L12290-L12392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12290-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12290-L12392) · [Before (L31155-L31168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(mm) {
-         this._skeletonsEnabled && mm.skeleton && (this._activeSkeletons.pushNoDuplicate(mm.skeleton) && (mm.skeleton.prepare(), this._activeBones.addCount(mm.skeleton.bones.length, !1)), mm.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(mm) && this.frameG … [truncated]
-       }
-       _activeMesh(mm, Hm) {
-         this._prepareSkeleton(Hm);
-         let Um = mm.hasInstances || mm.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Hm.Sy;
-         if (Hm && Hm.DUm && Hm.DUm.length > 0) {
-           const dm = this.getActiveSubMeshCandidates(Hm),
-             xm = dm.length;
-           Um = Um || 1 === xm;
-           for (let Am = 0; Am < xm; Am++) {
-             const xm = dm.data[Am];
-             this._evaluateSubMesh(xm, Hm, mm, Um)
+       }, se),
+       pe = {
+         conversations: class {
+           constructor(mm) {
+             this._instance = mm, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(mm) {
+             if (this._instance.config.disable_conversations) return;
+             if (this._remoteConfigSuccessful = mm.ok, !mm.ok) return;
+             const xm = mm.config.conversations;
+             rQ(xm) || (GQ(xm) ? this._isConversationsEnabled = xm : (this._isConversationsEnabled = xm.enabled, this._remoteConfig = xm), this.loadIfEnabled())
+           }
+           reset() {
+ ... (87 more added lines; see GitHub link above)
```

#### 516. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31170-L31224` → after: `L12394-L12398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12394-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12394-L12398) · [Before (L31170-L31224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(mm) {
-         const Hm = this.activeCamera;
-         if (Hm)
-           if (Hm._renderingMultiview) {
-             const Um = Hm._rigCameras[0],
-               dm = Hm._rigCameras[1];
-             this.setTransformMatrix(Um.getViewMatrix(), Um.getProjectionMatrix(mm), dm.getViewMatrix(), dm.getProjectionMatrix(mm))
-           } else this.setTransformMatrix(Hm.getViewMatrix(), Hm.getProjectionMatrix(mm))
-       }
-       _bindFrameBuffer(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (mm && mm._multiviewTexture ? mm._multiviewTexture._bindFrameBuffer() : mm && mm.outputRenderTarget ? mm.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(mm) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var mm = this;
+             return iQ((function*() {
+               return mm._conversationsManager ? mm._conversationsManager.restoreFromUrlToken() : (ae.warn(Xe), null)
+             }))()
```

#### 517. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31226-L31232` → after: `L12400-L12402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12400-L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12400-L12402) · [Before (L31226-L31232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const Hm = this.getBoundingBoxRenderer?.();
-             Hm && !mm && (mm = Hm.renderList.length > 0 ? Hm.renderList.data.slice() : [], mm.length = Hm.renderList.length);
-             for (let mm = 0, Um = this._cameraDrawRenderTargetStage; mm < Um.length; mm++) {
-               Am = Um[mm].action(this.activeCamera) || Am
-             }
-             Hm && mm && (Hm.renderList.data = mm, Hm.renderList.length = mm.length)
+           getCurrentTicketId() {
+             var mm, xm;
+             return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getCurrentTicketId()) && void 0 !== mm ? mm : null
```

#### 518. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31234-L31308` → after: `L12404-L12406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12404-L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12404-L12406) · [Before (L31234-L31308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         Am && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || mm._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let dm = 0, Bm = this._beforeCameraDrawStage; dm < Bm.length; dm++) {
-           Bm[dm].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const Dm = xm.snapshotRendering && 1 === xm.snapshotRenderingMode;
-         Dm && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Dm), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let dm = 0, Bm = this._afterCameraDrawStage; dm < Bm.length; dm++) {
-           Bm[dm].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !mm._multiviewTexture) {
-           const Hm = mm.outputRenderTarget ? mm.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(mm.isIntermediate, Hm)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var mm, xm;
+             return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getWidgetSessionId()) && void 0 !== mm ? mm : null
```

#### 519. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31310-L31337` → after: `L12408-L12414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12408-L12414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12408-L12414) · [Before (L31310-L31337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(mm) {
-         if (this.meshes)
-           for (const Hm of this.meshes) Hm.resetDrawCache(mm)
-       }
-       _renderWithFrameGraph() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Hm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, mm)
-           for (const Um of this.cameras)
-             if (Um.update(), 0 !== Um.cameraRigMode)
-               for (let mm = 0; mm < Um._rigCameras.length; mm++) Um._rigCameras[mm].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(Hm)
-         } finally {
- ... (12 more removed lines; see GitHub link above)
+           _onIdentityChanged() {
+             var mm;
+             null === (mm = this._conversationsManager) || void 0 === mm || mm.setIdentity()
+           }
+           _onIdentityCleared() {
+             var mm;
+             null === (mm = this._conversationsManager) || void 0 === mm || mm.clearIdentity()
```

#### 520. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31345-L31353` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12417-L12429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12417-L12429) · [Before (L31345-L31353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const Hm = this.getActiveMeshCandidates(),
-             Um = Hm.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let mm = 0; mm < Um; mm++) {
-                 const Um = Hm.data[mm];
-                 Um._internalAbstractMeshDataInfo._wasActiveLastFrame && Um.computeWorldMatrix()
+       },
+       le = {
+         logs: class extends ye {
+           constructor(mm) {
+             super({
+               get() {
+                 var xm;
+                 return null == mm || null === (xm = mm.config) || void 0 === xm ? void 0 : xm.logs
+               },
+               captureHintKey: Mm,
+               get remoteConfigWillArrive() {
+                 var xm, Qm;
+                 return !(null === (xm = mm._shouldDisableFlags) || void 0 === xm ? void 0 : xm.call(mm)) || !!(null === (Qm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === Qm || null === (Qm = Qm[mm.config.token]) || void 0 === Qm ? void 0 : Qm.config)
```

#### 521. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31355-L31370` → after: `L12431-L12445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12431-L12445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12431-L12445) · [Before (L31355-L31370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const mm = this._activeParticleSystems.length;
-               for (let Hm = 0; Hm < mm; Hm++) this._activeParticleSystems.data[Hm].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let dm = 0; dm < Um; dm++) {
-               const Um = Hm.data[dm];
-               Um._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Um.isBlocked || (this._totalVertices.addCount(Um.getTotalVertices(), !1), Um.isReady() && Um.isEnabled() && !Um.bb.hasAZeroComponent && (Um.computeWorldMatrix(mm), Um.actionManager && Um.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let mm = 0; mm < this.particleSystems.length; mm++) {
-                 const Hm = this.particleSystems[mm];
-                 if (!Hm.isStarted() || !Hm.emitter) continue;
-                 const Um = Hm.emitter;
-                 Um.position && !Um.isEnabled() || (this._activeParticleSystems.push(Hm), Hm.animate())
+             }, (() => function(mm) {
+               var xm;
+               const Qm = {};
+               if (Qm.distinctId = mm.get_distinct_id(), mm.sessionManager) {
+                 const {
+                   sessionId: xm,
+                   windowId: am,
+                   sessionStartTimestamp: Xm,
+                   lastActivityTimestamp: Om
+                 } = mm.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 Qm.sessionId = xm, Qm.windowId = am, rQ(Xm) || (Qm.sessionStartTimestamp = Xm), rQ(Om) || (Qm.lastActivityTimestamp = Om)
+               }
+               if ((null == YQ || null === (xm = YQ.location) || void 0 === xm ? void 0 : xm.href) && (Qm.currentUrl = mm.config.disable_capture_url_hashes ? KX(YQ.location.href) : YQ.location.href), mm.featureFlags) {
+                 const xm = mm.featureFlags.getFlags();
+                 xm && xm.length > 0 && (Qm.activeFeatureFlags = xm)
```

#### 522. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31374-L31420` → after: `L12473-L12533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12473-L12533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12473-L12533) · [Before (L31374-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, mm._shouldRender()) {
-           if (this._renderId++, this.activeCamera = Hm, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), mm.render(Um, dm)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.BUm) return;
-         const Um = this._renderingMeshEvaluationDepth;
- ... (31 more removed lines; see GitHub link above)
+       },
+       Me = {
+         metrics: class {
+           constructor(mm) {
+             this._instance = mm, this._logger = En("[metrics]"), this._disposed = !1
+           }
+           initialize() {
+             this.onConfigChange()
+           }
+           onConfigChange() {
+             var mm;
+             if (this._disposed) return;
+             const xm = !!(null === (mm = this._instance.config.metrics) || void 0 === mm ? void 0 : mm.network);
+             xm && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (mm => {
+               let xm = !0;
+               const Qm = () => xm ? (mm => {
+ ... (45 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31422` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12535) · [Before (L31422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31422)

```diff
-             dm.g.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((mm => this._logger.error("PostHog metrics flush failed:", mm)))
```

#### 524. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31424-L31426` → after: `L12537-L12539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12537-L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12537-L12539) · [Before (L31424-L31426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = mm?.renderPassId ?? 0, this.activeCamera = mm, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let Hm = 0, Um = this._beforeClearStage; Hm < Um.length; Hm++) {
-             Um[Hm].action()
+           reset() {
+             var mm;
+             null === (mm = this._core) || void 0 === mm || mm.reset()
```

#### 525. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31428-L31430` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12541-L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12541-L12543) · [Before (L31428-L31430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let Hm = 0, Um = this._gatherRenderTargetsStage; Hm < Um.length; Hm++) {
-             Um[Hm].action(this._renderTargets)
+           dispose() {
+             var mm, xm;
+             this._disposed = !0, null === (mm = this._stopNetworkMetrics) || void 0 === mm || mm.call(this), this._stopNetworkMetrics = void 0, null === (xm = this._core) || void 0 === xm || xm.reset()
```

#### 526. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31432-L31436` → after: `L12545-L12558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12545-L12558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12545-L12558) · [Before (L31432-L31436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Hm = 0; Hm < this.activeCameras.length; Hm++) this._processSubCameras(this.activeCameras[Hm], Hm > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           _createHost() {
+             const mm = this._instance,
+               xm = this;
+             return {
+               get isDisabled() {
+                 return !1
+               },
+               get optedOut() {
+                 return !mm.is_capturing()
+               },
+               _sendMetricsBatch: mm => xm._sendMetricsBatch(mm),
+               getLibraryId: () => Om.LIB_NAME,
+               getLibraryVersion: () => Om.LIB_VERSION
+             }
```

#### 527. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31438-L31446` → after: `L12560-L12604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12560-L12604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12560-L12604) · [Before (L31438-L31446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let Um = 0, dm = this._afterRenderStage; Um < dm.length; Um++) {
-           dm[Um].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let mm = 0; mm < this._toBeDisposed.length; mm++) {
-             const Hm = this._toBeDisposed[mm];
-             Hm && Hm.dispose()
+           _sendMetricsBatch(mm, xm) {
+             return new Promise((Qm => {
+               let am = !1;
+               const Xm = mm => {
+                   am || (am = !0, clearTimeout(Om), Qm(mm))
+                 },
+                 Om = setTimeout((() => Xm({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(PX(PX({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: mm,
+                 compression: "best-available",
+                 batchKey: "metrics"
+ ... (29 more added lines; see GitHub link above)
```

#### 528. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31473-L31488` → after: `L12607-L12765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12607-L12765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12607-L12765) · [Before (L31473-L31488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31473-L31488)

```diff
-         this.detachControl();
-         const Hm = this._engine.getInputElement?.();
-         if (Hm)
-           for (let Am = 0; Am < this.cameras.length; Am++) this.cameras[Am].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (mm => mm.dispose(!0))), this._disp … [truncated]
-         const Um = this.cameras;
-         this._disposeList(Um), this._disposeList(this.particleSystems), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo &&  … [truncated]
-         let dm = this._engine.scenes.indexOf(this);
-         if (dm > -1 && this._engine.scenes.splice(dm, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, lm.f)(), pm.e._LastCreatedScene === this) {
-           pm.e._LastCreatedScene = null;
-           let mm = pm.e.Instances.length - 1;
-           for (; mm >= 0;) {
-             const Hm = pm.e.Instances[mm];
-             if (Hm.scenes.length > 0) {
-               pm.e._LastCreatedScene = Hm.scenes[this._engine.scenes.length - 1];
-               break
+       },
+       ie = {
+         webMCP: class {
+           constructor(mm) {
+             this._instance = mm, this._isPatched = !1
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           startIfEnabled() {
+             if (!this._instance.config.capture_webmcp || this._isPatched) return;
+             const mm = null == mQ ? void 0 : mQ.modelContext;
+             if (!mm || !JQ(mm.registerTool)) return;
+             const xm = Ae.get(mm);
+             if (xm) return xm.instances.add(this._instance), void(this._isPatched = !0);
+             const Qm = {
+ ... (143 more added lines; see GitHub link above)
```

#### 529. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L31493-L31852` → after: `L12769-L12783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12769-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L12769-L12783) · [Before (L31493-L31852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L31493-L31852)

```diff
-         dm = this._engine._virtualScenes.indexOf(this), dm > -1 && this._engine._virtualScenes.splice(dm, 1), this._engine.wipeCaches(!0), this.AUm.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(mm, Hm) {
-         const Um = mm.slice(0);
-         Hm = Hm ?? (mm => mm.dispose());
-         for (const dm of Um) Hm(dm);
-         mm.length = 0
-       }
-       get BUm() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const Hm = this.meshes[mm].geometry;
-           Hm && Hm.clearCachedData()
-         }
- ... (344 more removed lines; see GitHub link above)
+       };
+     qK.__defaultExtensionClasses = PX({}, PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX(PX({}, se), Ge), fe), he), Ue), Ne), Ie), we), Ee), Be), pe), le), Me), ie));
+     const We = function() {
+       Om.SDK_DIST_CHANNEL = "npm";
+       const mm = SK[pK] = new qK;
+       return function() {
+         function mm() {
+           mm.done || (mm.done = !0, Bc = !1, pn(SK, (function(mm) {
+             mm._dom_loaded()
+           })))
+         }(null == mQ ? void 0 : mQ.addEventListener) ? "complete" === mQ.readyState ? mm() : Rn(mQ, "DOMContentLoaded", mm, {
+           capture: !1
+         }): Cx && In.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), mm
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L4)

```diff
-   44631: (mm, Hm, Um) => {
+   43426: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L6)

```diff
-       default: () => eU
+       playDocsSound: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L8-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L8-L36) · [Before (L8-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L8-L281)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm);
-     const Dm = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Bm = 3e3;
- 
-     function Pm(mm) {
-       return mm.down && mm.inPlay && !mm.bound
-     }
- 
-     function Lm(mm, Hm) {
-       let Um = 0,
-         dm = mm.length;
-       for (; Um < dm;) {
-         const xm = Um + dm >> 1;
-         mm[xm].atMs <= Hm ? Um = xm + 1 : dm = xm
- ... (258 more removed lines; see GitHub link above)
+     var am = Qm(8598),
+       Xm = Qm(14117),
+       Om = Qm(1485),
+       nm = Qm(14109);
+     const gm = new Map;
+ 
+     function Ym(mm, xm, Qm, Ym, cm) {
+       let Km, ym = 0;
+       if (xm) Km = new am.Howl({
+         src: [`${Om.clientSideServerUrls.staticUrl}/sounds/music/${mm}.mp3`],
+         html5: !0,
+         volume: Qm
+       });
+       else {
+         const xm = (0, Xm.s)(mm);
+         ym = xm.ms / 1e3, Km = gm.get(mm), Km || (Km = new am.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L38-L39) · [Before (L283-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L283-L284)

```diff
-         onPointerUp: mm => {
-           null !== tm.current && (Hm.seekToPosition(Tm(mm.clientX).positionMs), tm.current = null)
+         Dm = () => {
+           cm.onPlay(Fm())
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L41-L42) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           tm.current = null, Xm(null)
+         um = () => {
+           Vm(!1)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L44-L45) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           Xm(null)
+         Pm = (xm, Qm) => {
+           console.error(`Could not play docs sound ${mm}`, Qm), Vm(!0)
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L48) · [Before (L573-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L573-L577)

```diff
-           const Um = xm[mm];
-           void 0 !== Um && (dm.push({
-             startMs: Um.sinceMs,
-             endMs: Math.min(Hm, Um.sinceMs + 6e4)
-           }), delete xm[mm])
+           xm || gm.get(mm) !== Km || (gm.delete(mm), Km.unload()), Pm(Qm, am)
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L50-L52) · [Before (L579-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L579-L1154)

```diff
-       let Dm = 0;
-       const Bm = mm => {
-         for (; Dm < Um.length && Um[Dm].startMs <= mm; Dm++) Am("mouse", Um[Dm].startMs), Am("touch", Um[Dm].startMs)
-       };
-       for (const Pm of mm) {
-         const mm = Hm.toEpoch(Pm.timestamp);
-         Bm(mm);
-         for (const Hm of ["mouse", "touch"]) void 0 !== xm[Hm] && mm - xm[Hm].sinceMs > 6e4 && Am(Hm, mm);
-         if (mH(Pm)) Am("touch", mm);
-         else {
-           const Hm = im(Pm),
-             Um = null === Hm ? void 0 : xm[Hm.kind];
-           1 === (null === Hm || void 0 === Hm ? void 0 : Hm.change) && void 0 === Um ? xm[Hm.kind] = {
-             count: 1,
-             sinceMs: mm
-           } : null !== Hm && void 0 !== Um && (Um.count += Hm.change, 0 === Um.count && Am(Hm.kind, mm))
- ... (560 more removed lines; see GitHub link above)
+       return Km.on("play", Dm, em), Km.once("end", um, em), Km.once("loaderror", tm), Km.once("playerror", Pm, em), {
+         pause: () => {
+           Km.pause(em)
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L54-L55) · [Before (L1156-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       uH = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       TH = "(min-width: 0px)",
-       eH = "(not (min-width: 0px))",
-       SH = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           Km.play(em)
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L57-L60) · [Before (L1437-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L1437-L2253)

```diff
-         Am = mm => xm(mm) * 2 ** 24 + 65536 * xm(mm + 1) + 256 * xm(mm + 2) + xm(mm + 3);
-       let Dm = 0,
-         Bm = !1,
-         Pm = !1,
-         Lm = 0;
-       for (; Dm + 8 <= Um;) {
-         const mm = String.fromCharCode(xm(Dm + 4), xm(Dm + 5), xm(Dm + 6), xm(Dm + 7));
-         let Hm = Am(Dm);
-         if (1 === Hm) {
-           if (Dm + 16 > Um) break;
-           Hm = Am(Dm + 8) * 2 ** 32 + Am(Dm + 12)
-         } else 0 === Hm && (Hm = Um - Dm);
-         if (Hm < 8 || Dm + Hm > Um) break;
-         Dm += Hm, "moov" === mm ? Bm = !0 : "moof" === mm ? Pm = !0 : "mdat" === mm && Pm ? (Pm = !1, Lm = Dm) : !Pm && Lm > 0 && (Lm = Dm)
-       }
-       return Bm && Lm > 0 ? Lm : null
- ... (801 more removed lines; see GitHub link above)
+         seek: mm => {
+           const xm = Fm(),
+             Qm = Math.max(mm, 0);
+           Km.seek(xm > 0 ? Math.min(Qm, xm) : Qm, em)
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L2255-L2395` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L62-L64) · [Before (L2255-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L2255-L2395)

```diff
-         children: [(0, lm.jsxs)("div", {
-           ref: Pm,
-           className: "brv-viewport",
-           "data-click-sound": "on",
-           onClick: () => {
-             null === am || void 0 === am || am.togglePlay()
-           },
-           children: [null !== Rm && null !== Rm.notice && (0, lm.jsx)("div", {
-             className: "brv-overlay",
-             children: Dm[Rm.notice]
-           }), null !== am && sm && Qm && (0, lm.jsx)(pU, {
-             controller: am,
-             labels: Dm
-           })]
-         }), null !== am && null !== Rm && (0, lm.jsxs)(lm.Fragment, {
-           children: [(0, lm.jsx)(Km, {
- ... (125 more removed lines; see GitHub link above)
+         gJ: () => {
+           const mm = Km.seek(em);
+           return "number" === typeof mm ? Math.max(0, mm) : 0
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L2397-L2434` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/339.js#L66-L71) · [Before (L2397-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/339.js#L2397-L2434)

```diff
-         telemetryUrls: {
-           load: async mm => (await XU.c.getReplaySegmentUrls(xm, Hm, Um, [], mm)).telemetrySegments,
-           maxSequences: nm.k
-         }
-       })), [Hm, Um]);
-       return (0, dm.useEffect)((() => {
-         let mm = !1;
-         return Pm({
-           status: "loading"
-         }), (0, Zm.z)({
-           getReplay: () => XU.c.getReplay(xm, Hm, Um),
-           loadDomEvents: Zm.x,
-           onPreparing: () => {
-             Pm({
-               status: "preparing"
-             })
- ... (22 more removed lines; see GitHub link above)
+         getDuration: Fm,
+         setVolume: mm => {
+           (0, nm.f)(Km, mm, em)
+         },
+         stop: () => {
+           bm || (Km.stop(em), Vm(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (572 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5)

```diff
-   44638: (mm, Hm, Um) => {
+   44033: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7-L10` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6-L8) · [Before (L7-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7-L10)

```diff
-       d: () => ZD,
-       h: () => CD,
-       i: () => nD,
-       m: () => FP
+       c: () => gm,
+       f: () => cm,
+       j: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L10-L16) · [Before (L12-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L12-L67)

```diff
-     var dm, xm = Object.defineProperty,
-       Am = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? xm(mm, Hm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Um
-       }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um),
-       Dm = Object.defineProperty,
-       Bm = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? Dm(mm, Hm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Um
-       }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um),
-       Pm = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Pm || {});
-     const Lm = {
- ... (40 more removed lines; see GitHub link above)
+     var am = Qm(43830),
+       Xm = Qm(43756),
+       Om = Qm(43982),
+       nm = Qm(43863);
+     class gm {
+       get Pxm() {
+         return this._isDisposed
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L18-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L18-L55) · [Before (L69-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L69-L157)

```diff
-     }
-     const km = {};
- 
-     function Rm(mm, Hm, Um) {
-       var dm, xm;
-       const Am = null == (dm = km[mm]) ? void 0 : dm[Um];
-       if (Am) return Am.call(Hm);
-       const Dm = am(mm),
-         Bm = null == (xm = Object.getOwnPropertyDescriptor(Dm, Um)) ? void 0 : xm.get;
-       return Bm ? ((km[mm] || (km[mm] = {}))[Um] = Bm, Bm.call(Hm)) : Hm[Um]
-     }
-     const lm = {};
- 
-     function Im(mm, Hm, Um) {
-       const dm = `${mm}.${String(Um)}`;
-       if (lm[dm]) return lm[dm].bind(Hm);
- ... (73 more removed lines; see GitHub link above)
+       constructor(mm, xm, Qm) {
+         let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           gm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Ym = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           cm = arguments.length > 7 ? arguments[7] : void 0,
+           Km = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, nm.e)(), mm && mm.Vxm ? this._engine = mm.Vxm().mD() : this._engine = mm, this._updatable = Qm, this._instanced = gm, this._divisor = cm || 1, this._label = Km, xm instanceof am.d ? (this._data = null, this._buffer = x … [truncated]
+       }
+       createVertexBuffer(mm, xm, Qm, am, Xm) {
+         let Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           nm = arguments.length > 6 ? arguments[6] : void 0;
+         const gm = Om ? xm : xm * Float32Array.BYTES_PER_ELEMENT,
+           cm = am ? Om ? am : am * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new Ym(this._engine, this, mm, this._updatable, !0, cm, void 0 === Xm ? this._instanced : Xm, gm, Qm, void 0, void 0, !0, this._divisor || nm)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L58-L59) · [Before (L160-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L160-L184)

```diff
-     };
- 
-     function pm(mm) {
-       return mm.nodeType === mm.ELEMENT_NODE
-     }
- 
-     function Mm(mm) {
-       const Hm = mm && "host" in mm && "mode" in mm && sm.host(mm) || null;
-       return Boolean(Hm && "shadowRoot" in Hm && sm.shadowRoot(Hm) === mm)
-     }
- 
-     function Km(mm) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(mm)
-     }
- 
-     function Qm(mm) {
- ... (9 more removed lines; see GitHub link above)
+       update(mm) {
+         this.create(mm)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L61-L69) · [Before (L186-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L186-L214)

```diff
-       var Hm
-     }
- 
-     function qm(mm, Hm) {
-       if (function(mm) {
-           return "styleSheet" in mm
-         }(mm)) {
-         let Hm;
-         try {
-           Hm = Qm(mm.styleSheet) || function(mm) {
-             const {
-               cssText: Hm
-             } = mm;
-             if (Hm.split('"').length < 3) return Hm;
-             const Um = ["@import", `url(${JSON.stringify(mm.href)})`];
-             return "" === mm.layerName ? Um.push("layer") : mm.layerName && Um.push(`layer(${mm.layerName})`), mm.supportsText && Um.push(`supports(${mm.supportsText})`), mm.media.length && Um.push(mm.media.mediaText), Um.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       updateDirectly(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, mm, am ? xm : xm * Float32Array.BYTES_PER_ELEMENT, Qm ? Qm * this.byteStride : void 0), this._data = 0 === xm && void 0 === Qm ? mm : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L73-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L73-L119) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L218-L219)

```diff
-       constructor() {
-         Bm(this, "idNodeMap", new Map), Bm(this, "nodeMetaMap", new WeakMap)
+       get Pxm() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(mm) {
+         const xm = 0 != mm;
+         this._instanceDivisor = mm, xm !== this._instanced && (this._instanced = xm, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const mm = this.getData();
+         return mm ? Array.isArray(mm) ? mm.length / (this.byteStride / 4) - this.byteOffset / 4 : (mm.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(mm, xm, Qm, am, Xm, nm, ym, em, Fm, bm) {
+         let Vm, Dm = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L121-L122) · [Before (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L221-L224)

```diff
-       getId(mm) {
-         var Hm;
-         if (!mm) return -1;
-         return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (Ym._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L124-L125) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L226-L227)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L127-L128) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L130-L131) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L232-L233)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L133-L134) · [Before (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L235-L237)

```diff
-       removeNodeFromMap(mm) {
-         const Hm = this.getId(mm);
-         this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       getData() {
+         return this._buffer.getData()
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L136-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L136-L138) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L239-L240)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       getFloatData(mm, xm) {
+         const Qm = this.getData();
+         return Qm ? (0, Om.o)(Qm, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, mm, xm) : null
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L140-L141) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L242-L243)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L143-L144) · [Before (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L245-L247)

```diff
-       add(mm, Hm) {
-         const Um = Hm.id;
-         this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L146-L147) · [Before (L249-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L249-L255)

```diff
-       replace(mm, Hm) {
-         const Um = this.getNode(mm);
-         if (Um) {
-           const mm = this.nodeMetaMap.get(Um);
-           mm && this.nodeMetaMap.set(Hm, mm)
-         }
-         this.idNodeMap.set(mm, Hm)
+       getStrideSize() {
+         return this.byteStride / (0, Om.q)(this.type)
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L149-L150) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       rxm() {
+         return this.byteOffset / (0, Om.q)(this.type)
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L260-L276` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L152-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L152-L179) · [Before (L260-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L260-L276)

```diff
-     }
- 
-     function Xm() {
-       return new cm
-     }
- 
-     function tm(mm) {
-       let {
-         element: Hm,
-         maskInputOptions: Um,
-         tagName: dm,
-         type: xm,
-         value: Am,
-         maskInputFn: Dm
-       } = mm, Bm = Am || "";
-       const Pm = xm && jm(xm);
- ... (1 more removed lines; see GitHub link above)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Om.q)(this.type) : this._size
+       }
+       getIsInstanced() {
+         return this._instanced
+       }
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(mm) {
+         this._buffer.create(mm), this._alignBuffer()
+       }
+       update(mm) {
+         this._buffer.update(mm), this._alignBuffer()
+       }
+       updateDirectly(mm, xm) {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L280` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L183-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L183-L204) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L280)

```diff
-       return mm.toLowerCase()
+       switch (mm) {
+         case Ym.UVKind:
+         case Ym.UV2Kind:
+         case Ym.UV3Kind:
+         case Ym.UV4Kind:
+         case Ym.UV5Kind:
+         case Ym.UV6Kind:
+           return 2;
+         case Ym.NormalKind:
+         case Ym.PositionKind:
+           return 3;
+         case Ym.ColorKind:
+         case Ym.ColorInstanceKind:
+         case Ym.MatricesIndicesKind:
+         case Ym.MatricesIndicesExtraKind:
+         case Ym.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L285-L286` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L208) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L285-L286)

```diff
-       const Hm = mm.type;
-       return mm.hasAttribute("data-rr-is-password") ? "password" : Hm ? jm(Hm) : null
+       return mm instanceof Int8Array ? Ym.BYTE : mm instanceof Uint8Array ? Ym.UNSIGNED_BYTE : mm instanceof Int16Array ? Ym.SHORT : mm instanceof Uint16Array ? Ym.UNSIGNED_SHORT : mm instanceof Int32Array ? Ym.INT : mm instanceof Uint32Array ? Ym.UNSIGNED_INT : Ym.FLOAT
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L289-L294` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L224-L251) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L289-L294)

```diff
-     function nm(mm, Hm) {
-       let Um;
-       try {
-         Um = new URL(mm, Hm ?? window.location.href)
-       } catch (xm) {
-         return null
+     function Om(mm, xm, Qm, am) {
+       switch (xm) {
+         case 5120: {
+           let xm = mm.getInt8(Qm);
+           return am && (xm = Math.max(xm / 127, -1)), xm
+         }
+         case 5121: {
+           let xm = mm.getUint8(Qm);
+           return am && (xm /= 255), xm
+         }
+         case 5122: {
+           let xm = mm.getInt16(Qm, !0);
+           return am && (xm = Math.max(xm / 32767, -1)), xm
+         }
+         case 5123: {
+           let xm = mm.getUint16(Qm, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L304-L319` → after: `L255-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L255-L283) · [Before (L304-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L304-L319)

```diff
-     function Tm(mm, Hm) {
-       return (mm || "").replace(om, ((mm, Um, dm, xm, Am, Dm) => {
-         const Bm = dm || Am || Dm,
-           Pm = Um || xm || "";
-         if (!Bm) return mm;
-         if (zm.test(Bm) || Jm.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
-         if (um.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
-         if ("/" === Bm[0]) return `url(${Pm}${function(mm){let Hm="";return Hm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],Hm=Hm.split("?")[0],Hm}(Hm)+Bm}${Pm})`;
-         const Lm = Bm.split("#")[0],
-           Fm = Bm.substring(Lm.length),
-           hm = Hm.split("#")[0].split("/"),
-           bm = Lm.split("/");
-         hm.pop();
-         for (const Hm of bm) "." !== Hm && (".." === Hm ? hm.pop() : hm.push(Hm));
-         return `url(${Pm}${hm.join("/")}${Fm}${Pm})`
-       }))
+     function nm(mm, xm, Qm, am, Om) {
+       switch (xm) {
+         case 5120:
+           am && (Om = Math.round(127 * Om)), mm.setInt8(Qm, Om);
+           break;
+         case 5121:
+           am && (Om = Math.round(255 * Om)), mm.setUint8(Qm, Om);
+           break;
+         case 5122:
+           am && (Om = Math.round(32767 * Om)), mm.setInt16(Qm, Om, !0);
+           break;
+         case 5123:
+           am && (Om = Math.round(65535 * Om)), mm.setUint16(Qm, Om, !0);
+           break;
+         case 5131:
+           mm.setUint16(Qm, (0, Xm.h)(Om), !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L326` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L287-L301) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.replace(rm, "") : mm.replace(Sm, "$1")
+       switch (mm) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${mm}'`)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L329-L375` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L304-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L304-L314) · [Before (L329-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L329-L375)

```diff
-     function ym(mm, Hm) {
-       return function(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const dm = Array.from(Hm.childNodes),
-           xm = [];
-         let Am = 0;
-         if (dm.length > 1 && mm && "string" === typeof mm) {
-           let Hm = gm(mm, Um);
-           const Dm = Hm.length / mm.length;
-           for (let Bm = 1; Bm < dm.length; Bm++)
-             if (dm[Bm].textContent && "string" === typeof dm[Bm].textContent) {
-               const Pm = gm(dm[Bm].textContent, Um),
-                 Lm = 100;
-               let Fm = 3;
-               for (; Fm < Pm.length && (Pm[Fm].match(/[a-zA-Z0-9]/) || -1 !== Pm.indexOf(Pm.substring(0, Fm), 1)); Fm++);
-               for (; Fm < Pm.length; Fm++) {
- ... (31 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm, am, Xm, Ym, cm, Km) {
+       const ym = new Array(am),
+         em = new Array(am);
+       if (mm instanceof Array) {
+         let Xm = xm / 4;
+         const Om = Qm / 4;
+         for (let xm = 0; xm < Ym; xm += am) {
+           for (let xm = 0; xm < am; xm++) ym[xm] = em[xm] = mm[Xm + xm];
+           Km(em, xm);
+           for (let xm = 0; xm < am; xm++) ym[xm] !== em[xm] && (mm[Xm + xm] = em[xm]);
+           Xm += Om
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L377-L404` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L316-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L316-L325) · [Before (L377-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L377-L404)

```diff
-         return xm.push(mm), xm
-       }(mm, Hm).join("/* rr_split */")
-     }
-     let Em = 1;
-     const Vm = new RegExp("[^a-z0-9-_:]");
- 
-     function Wm() {
-       return Em++
-     }
-     let Om, fm;
-     const Gm = /^[^ \t\n\r\u000c]+/,
-       wm = /^[, \t\n\r\u000c]+/;
-     const Ym = new WeakMap;
- 
-     function im(mm, Hm) {
-       return Hm && "" !== Hm.trim() ? HH(mm, Hm) : Hm
- ... (12 more removed lines; see GitHub link above)
+       } else {
+         const Fm = ArrayBuffer.isView(mm) ? new DataView(mm.buffer, mm.byteOffset, mm.byteLength) : new DataView(mm),
+           bm = gm(Xm);
+         for (let mm = 0; mm < Ym; mm += am) {
+           for (let mm = 0, Qm = xm; mm < am; mm++, Qm += bm) ym[mm] = em[mm] = Om(Fm, Xm, Qm, cm);
+           Km(em, mm);
+           for (let mm = 0, Qm = xm; mm < am; mm++, Qm += bm) ym[mm] !== em[mm] && nm(Fm, Xm, Qm, cm, em[mm]);
+           xm += Qm
+         }
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L407-L415` → after: `L328-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L328-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L328-L340) · [Before (L407-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L407-L415)

```diff
-     function UH(mm, Hm, Um, dm) {
-       return dm ? "src" === Um || "href" === Um && ("use" !== Hm || "#" !== dm[0]) || "xlink:href" === Um && "#" !== dm[0] || "background" === Um && ["table", "td", "th"].includes(Hm) ? im(mm, dm) : "srcset" === Um ? function(mm, Hm) {
-         if ("" === Hm.trim()) return Hm;
-         let Um = 0;
- 
-         function dm(mm) {
-           let dm;
-           const xm = mm.exec(Hm.substring(Um));
-           return xm ? (dm = xm[0], Um += dm.length, dm) : ""
+     function cm(mm, xm, Qm, Xm, Om, nm, cm, Km) {
+       const ym = xm * gm(Qm),
+         em = cm * xm;
+       if (5126 !== Qm || Om !== ym) {
+         const am = new Float32Array(em);
+         return Ym(mm, Xm, Om, xm, Qm, em, nm, ((mm, Qm) => {
+           for (let Xm = 0; Xm < xm; Xm++) am[Qm + Xm] = mm[Xm]
+         })), am
+       }
+       if (!(mm instanceof Array || mm instanceof Float32Array) || 0 !== Xm || mm.length !== em) {
+         if (mm instanceof Array) {
+           const xm = Xm / 4;
+           return mm.slice(xm, xm + em)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L417-L441` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L342-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L342-L344) · [Before (L417-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L417-L441)

```diff
-         const xm = [];
-         for (; dm(wm), !(Um >= Hm.length);) {
-           let Am = dm(Gm);
-           if ("," === Am.slice(-1)) Am = im(mm, Am.substring(0, Am.length - 1)), xm.push(Am);
-           else {
-             let dm = "";
-             Am = im(mm, Am);
-             let Dm = !1;
-             for (;;) {
-               const mm = Hm.charAt(Um);
-               if ("" === mm) {
-                 xm.push((Am + dm).trim());
-                 break
-               }
-               if (Dm) ")" === mm && (Dm = !1);
-               else {
- ... (9 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(mm)) {
+           const xm = mm.byteOffset + Xm;
+           return 0 !== (3 & xm) && (am.c.Warn("Float array must be aligned to 4-bytes border"), Km = !0), Km ? new Float32Array(mm.buffer.slice(xm, xm + em * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(mm.buffer, xm, em)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L443-L456` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L346) · [Before (L443-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L443-L456)

```diff
-         return xm.join(", ")
-       }(mm, dm) : "style" === Um ? Tm(dm, HH(mm)) : "object" === Hm && "data" === Um ? im(mm, dm) : dm : dm
-     }
- 
-     function dH(mm, Hm, Um) {
-       return ["video", "audio"].includes(mm) && "autoplay" === jm(Hm)
-     }
- 
-     function xH(mm, Hm, Um) {
-       if (!mm) return !1;
-       if (mm.nodeType !== mm.ELEMENT_NODE) return !!Um && xH(sm.parentNode(mm), Hm, Um);
-       for (let dm = mm.classList.length; dm--;) {
-         const Um = mm.classList[dm];
-         if (Hm.test(Um)) return !0
+         return new Float32Array(mm, Xm, em)
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L458` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L348) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L458)

```diff
-       return !!Um && xH(sm.parentNode(mm), Hm, Um)
+       return Km ? mm.slice() : mm
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L461-L467` → after: `L351-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L351-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L351-L387) · [Before (L461-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L461-L467)

```diff
-     function AH(mm, Hm, Um, dm) {
-       let xm;
-       if (pm(mm)) {
-         if (xm = mm, !sm.childNodes(xm).length) return !1
-       } else {
-         if (null === sm.parentElement(mm)) return !1;
-         xm = sm.parentElement(mm)
+     function Km(mm, xm, Qm, Xm, Om, nm, cm) {
+       const Km = gm(Qm),
+         ym = function(mm) {
+           switch (mm) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (21 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L469-L694` → after: `L389-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L389-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L389-L400) · [Before (L469-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L469-L694)

```diff
-       try {
-         if ("string" === typeof Hm) {
-           if (dm) {
-             if (xm.closest(`.${Hm}`)) return !0
-           } else if (xm.classList.contains(Hm)) return !0
-         } else if (xH(xm, Hm, dm)) return !0;
-         if (Um)
-           if (dm) {
-             if (xm.closest(Um)) return !0
-           } else if (xm.matches(Um)) return !0
-       } catch (Am) {}
-       return !1
-     }
- 
-     function DH(mm, Hm) {
-       const {
- ... (210 more removed lines; see GitHub link above)
+       let Fm, bm = Xm;
+       ArrayBuffer.isView(mm) ? (Fm = mm.buffer, bm += mm.byteOffset) : Fm = mm;
+       if (bm + (nm - 1) * Om + xm * Km > Fm.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const Vm = xm * Km;
+       if (Om < Vm) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (Om !== Vm) {
+         const mm = new ym(em),
+           Qm = new Uint8Array(Fm, bm),
+           am = new Uint8Array(mm.buffer),
+           Xm = xm * Km;
+         for (let xm = 0, gm = 0, Ym = 0; xm < nm; xm++, gm += Om, Ym += Xm) am.set(Qm.subarray(gm, gm + Xm), Ym);
+         return mm
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L698-L699` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L405-L423) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L698-L699)

```diff
-     function BH(mm) {
-       return void 0 === mm || null === mm ? "" : mm.toLowerCase()
+     function ym(mm, xm, Qm, Xm, Om, nm, cm, Km) {
+       const ym = xm * gm(Qm),
+         em = cm * xm;
+       if (Km.length !== em) throw new Error("Output length is not valid");
+       if (5126 === Qm && Om === ym)
+         if (mm instanceof Array) {
+           const xm = Xm / 4;
+           Km.set(mm, xm)
+         } else if (ArrayBuffer.isView(mm)) {
+         const xm = mm.byteOffset + Xm;
+         if (0 !== (3 & xm)) return am.c.Warn("Float array must be aligned to 4-bytes border"), void Km.set(new Float32Array(mm.buffer.slice(xm, xm + em * Float32Array.BYTES_PER_ELEMENT)));
+         const Qm = new Float32Array(mm.buffer, xm, em);
+         Km.set(Qm)
+       } else {
+         const xm = new Float32Array(mm, Xm, em);
+         Km.set(xm)
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L703-L715` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L427-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L427-L430) · [Before (L703-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L703-L715)

```diff
-       return !0 === mm || "all" === mm ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === mm,
-         headMetaDescKeywords: "all" === mm,
-         headTitleMutations: "all" === mm
-       } : mm || {}
+       const xm = mm.buffer;
+       if (xm instanceof ArrayBuffer) return mm;
+       const Qm = new ArrayBuffer(mm.byteLength);
+       return new Uint8Array(Qm).set(new Uint8Array(xm, mm.byteOffset, mm.byteLength)), Qm
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L717-L839` → after: `L432-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L432-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L432-L442) · [Before (L717-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L717-L839)

```diff
- 
-     function LH(mm, Hm) {
-       const {
-         doc: Um,
-         mirror: dm,
-         blockClass: xm,
-         blockSelector: Am,
-         maskTextClass: Dm,
-         maskTextSelector: Bm,
-         skipChild: Lm = !1,
-         inlineStylesheet: Fm = !0,
-         maskInputOptions: hm = {},
-         maskTextFn: bm,
-         maskInputFn: am,
-         slimDOMOptions: km,
-         dataURLOptions: Rm = {},
- ... (107 more removed lines; see GitHub link above)
+   },
+   43830: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am
+     });
+     class am {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = am._Counter++
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L937-L957` → after: `L445-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L445-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L445-L493) · [Before (L937-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L937-L957)

```diff
-     const FH = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       hH = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(mm) {
-             mm.params.match(FH) && (mm.params = mm.params.replace(FH, "$1-$2"))
-           }
-         })
-       },
-       bH = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const mm = [];
-           return {
-             Rule: function(Hm) {
- ... (5 more removed lines; see GitHub link above)
+     am._Counter = 0
+   },
+   44111: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Vm
+     });
+     var am = Qm(43914),
+       Xm = Qm(43921),
+       Om = Qm(44014),
+       nm = Qm(43736),
+       gm = Qm(43874),
+       Ym = Qm(44117),
+       cm = Qm(43756),
+       Km = Qm(43785),
+       ym = Qm(44124),
+       em = Qm(44087),
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L959-L1070` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L495-L496) · [Before (L959-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L959-L1070)

```diff
-       };
- 
-     function aH(mm) {
-       return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
-     }
- 
-     function kH(mm) {
-       if (mm.__esModule) return mm;
-       var Hm = mm.default;
-       if ("function" == typeof Hm) {
-         var Um = function mm() {
-           return this instanceof mm ? Reflect.construct(Hm, arguments, this.constructor) : Hm.apply(this, arguments)
-         };
-         Um.prototype = Hm.prototype
-       } else Um = {};
-       return Object.defineProperty(Um, "__esModule", {
- ... (96 more removed lines; see GitHub link above)
+         set position(mm) {
+           this._position = mm
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1072-L1074` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L498-L499) · [Before (L1072-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1072-L1074)

```diff
-         toString() {
-           let mm = this.showSourceCode();
-           return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
+         set upVector(mm) {
+           this._upVector = mm
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1076-L1104` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L501-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L501-L502) · [Before (L1076-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1076-L1104)

```diff
-       }
-       return sH = Um, Um.default = Um, sH
-     }
-     var KH, QH, qH, cH, vH, XH, tH, jH, ZH, CH, nH, oH, zH, JH, uH, TH, eH, SH, rH, gH, yH, EH, VH, WH, OH, fH, GH, wH, YH, iH, mU, HU, UU, dU, xU, AU, DU, BU, PU, LU, FU, hU, bU, aU, kU, RU, lU, IU, NU, sU, pU, MU, KU, QU = {};
- 
-     function qU() {
-       return KH || (KH = 1, QU.isClean = Symbol("isClean"), QU.my = Symbol("my")), QU
-     }
- 
-     function cU() {
-       if (qH) return QH;
-       qH = 1;
-       const mm = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get upVector() {
+           return this._upVector
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1106-L1109` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L504-L506) · [Before (L1106-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1106-L1109)

```diff
-         atrule(mm, Hm) {
-           let Um = "@" + mm.name,
-             dm = mm.params ? this.rawValue(mm, "params") : "";
-           if ("undefined" !== typeof mm.raws.afterName ? Um += mm.raws.afterName : dm && (Um += " "), mm.nodes) this.block(mm, Um + dm);
+         get screenArea() {
+           let xm, Qm;
+           if (this.mode === mm.PERSPECTIVE_CAMERA) this.fovMode === mm.FOVMODE_VERTICAL_FIXED ? (Qm = 2 * this.minZ * Math.tan(this.fov / 2), xm = this.mD().getAspectRatio(this) * Qm) : (xm = 2 * this.minZ * Math.tan(this.fov / 2), Qm = xm / this.mD().getAspectRatio(this));
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1111-L1124` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L508-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L508-L510) · [Before (L1111-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1111-L1124)

```diff
-             let xm = (mm.raws.between || "") + (Hm ? ";" : "");
-             this.builder(Um + dm + xm, mm)
-           }
-         }
-         beforeAfter(mm, Hm) {
-           let Um;
-           Um = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === Hm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
-           let dm = mm.parent,
-             xm = 0;
-           for (; dm && "root" !== dm.type;) xm += 1, dm = dm.parent;
-           if (Um.includes("\n")) {
-             let Hm = this.raw(mm, null, "indent");
-             if (Hm.length)
-               for (let mm = 0; mm < xm; mm++) Um += Hm
+             const mm = this.mD().getRenderWidth() / 2,
+               am = this.mD().getRenderHeight() / 2;
+             xm = (this.orthoRight ?? mm) - (this.orthoLeft ?? -mm), Qm = (this.orthoTop ?? am) - (this.orthoBottom ?? -am)
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1126` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L512) · [Before (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1126)

```diff
-           return Um
+           return xm * Qm
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1128-L1130` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L514-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L514-L516) · [Before (L1128-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1128-L1130)

```diff
-         block(mm, Hm) {
-           let Um, dm = this.raw(mm, "between", "beforeOpen");
-           this.builder(Hm + dm + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Um = this.raw(mm, "after")) : Um = this.raw(mm, "after", "emptyBody"), Um && this.builder(Um), this.builder("}", mm, "end")
+         set orthoLeft(mm) {
+           this._orthoLeft = mm;
+           for (const xm of this._rigCameras) xm.orthoLeft = mm
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1132-L1140` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L518-L519) · [Before (L1132-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1132-L1140)

```diff
-         body(mm) {
-           let Hm = mm.nodes.length - 1;
-           for (; Hm > 0 && "comment" === mm.nodes[Hm].type;) Hm -= 1;
-           let Um = this.raw(mm, "semicolon");
-           for (let dm = 0; dm < mm.nodes.length; dm++) {
-             let xm = mm.nodes[dm],
-               Am = this.raw(xm, "before");
-             Am && this.builder(Am), this.stringify(xm, Hm !== dm || Um)
-           }
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1142-L1145` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L521-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L521-L523) · [Before (L1142-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1142-L1145)

```diff
-         comment(mm) {
-           let Hm = this.raw(mm, "left", "commentLeft"),
-             Um = this.raw(mm, "right", "commentRight");
-           this.builder("/*" + Hm + mm.text + Um + "*/", mm)
+         set orthoRight(mm) {
+           this._orthoRight = mm;
+           for (const xm of this._rigCameras) xm.orthoRight = mm
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1147-L1150` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L525-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L525-L526) · [Before (L1147-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1147-L1150)

```diff
-         decl(mm, Hm) {
-           let Um = this.raw(mm, "between", "colon"),
-             dm = mm.prop + Um + this.rawValue(mm, "value");
-           mm.important && (dm += mm.raws.important || " !important"), Hm && (dm += ";"), this.builder(dm, mm)
+         get orthoRight() {
+           return this._orthoRight
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1152-L1153` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L528-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L528-L530) · [Before (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1152-L1153)

```diff
-         document(mm) {
-           this.body(mm)
+         set orthoBottom(mm) {
+           this._orthoBottom = mm;
+           for (const xm of this._rigCameras) xm.orthoBottom = mm
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1155-L1174` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L532-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L532-L533) · [Before (L1155-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1155-L1174)

```diff
-         raw(Hm, Um, dm) {
-           let xm;
-           if (dm || (dm = Um), Um && (xm = Hm.raws[Um], "undefined" !== typeof xm)) return xm;
-           let Am = Hm.parent;
-           if ("before" === dm) {
-             if (!Am || "root" === Am.type && Am.first === Hm) return "";
-             if (Am && "document" === Am.type) return ""
-           }
-           if (!Am) return mm[dm];
-           let Dm = Hm.root();
-           if (Dm.rawCache || (Dm.rawCache = {}), "undefined" !== typeof Dm.rawCache[dm]) return Dm.rawCache[dm];
-           if ("before" === dm || "after" === dm) return this.beforeAfter(Hm, dm);
-           {
-             let mm = "raw" + ((Bm = dm)[0].toUpperCase() + Bm.slice(1));
-             this[mm] ? xm = this[mm](Dm, Hm) : Dm.walk((mm => {
-               if (xm = mm.raws[Um], "undefined" !== typeof xm) return !1
- ... (4 more removed lines; see GitHub link above)
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1176-L1180` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L535-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L535-L537) · [Before (L1176-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1176-L1180)

```diff
-         rawBeforeClose(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return Hm = mm.raws.after, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
-           })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
+         set orthoTop(mm) {
+           this._orthoTop = mm;
+           for (const xm of this._rigCameras) xm.orthoTop = mm
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1182-L1186` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L539-L540) · [Before (L1182-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1182-L1186)

```diff
-         rawBeforeComment(mm, Hm) {
-           let Um;
-           return mm.walkComments((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeDecl") : Um && (Um = Um.replace(/\S/g, "")), Um
+         get orthoTop() {
+           return this._orthoTop
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1188-L1192` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L542-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L542-L544) · [Before (L1188-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1188-L1192)

```diff
-         rawBeforeDecl(mm, Hm) {
-           let Um;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeRule") : Um && (Um = Um.replace(/\S/g, "")), Um
+         setFocalLength(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(xm / (2 * mm))
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1198` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L546-L547) · [Before (L1194-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1194-L1198)

```diff
-         rawBeforeOpen(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if ("decl" !== mm.type && (Hm = mm.raws.between, "undefined" !== typeof Hm)) return !1
-           })), Hm
+         get inertia() {
+           return this._baseInertia
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1200-L1204` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L549-L550) · [Before (L1200-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1200-L1204)

```diff
-         rawBeforeRule(mm) {
-           let Hm;
-           return mm.walk((Um => {
-             if (Um.nodes && (Um.parent !== mm || mm.first !== Um) && "undefined" !== typeof Um.raws.before) return Hm = Um.raws.before, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
-           })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
+         set inertia(mm) {
+           this._baseInertia = mm
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1206-L1210` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L552-L554) · [Before (L1206-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1206-L1210)

```diff
-         rawColon(mm) {
-           let Hm;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.between) return Hm = mm.raws.between.replace(/[^\s:]/g, ""), !1
-           })), Hm
+         set mode(mm) {
+           this._mode = mm;
+           for (const xm of this._rigCameras) xm.mode = mm
```

#### 54. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1212-L1216` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L556-L557) · [Before (L1212-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1212-L1216)

```diff
-         rawEmptyBody(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && 0 === mm.nodes.length && (Hm = mm.raws.after, "undefined" !== typeof Hm)) return !1
-           })), Hm
+         get mode() {
+           return this._mode
```

#### 55. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1218-L1227` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L559-L560) · [Before (L1218-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1218-L1227)

```diff
-         rawIndent(mm) {
-           if (mm.raws.indent) return mm.raws.indent;
-           let Hm;
-           return mm.walk((Um => {
-             let dm = Um.parent;
-             if (dm && dm !== mm && dm.parent && dm.parent === mm && "undefined" !== typeof Um.raws.before) {
-               let mm = Um.raws.before.split("\n");
-               return Hm = mm[mm.length - 1], Hm = Hm.replace(/\S/g, ""), !1
-             }
-           })), Hm
+         get hasMoved() {
+           return this._hasMoved
```

#### 56. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1229-L1233` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L562-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L562-L564) · [Before (L1229-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1229-L1233)

```diff
-         rawSemicolon(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (Hm = mm.raws.semicolon, "undefined" !== typeof Hm)) return !1
-           })), Hm
+         constructor(xm, Qm, Xm) {
+           let Ym = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, Fm.c)(), super(xm, Xm, !1), this.inputs = (0, am.j)(this, hm), this._position = (0, am.j)(this, Um, gm.n.Zero()), this._upVector = ((0, am.j)(this, Nm), (0, am.j)(this, wm, gm.n.Up())), this.oblique = ((0, am.j)(this, Im), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1235-L1238` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L566-L567) · [Before (L1235-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1235-L1238)

```diff
-         rawValue(mm, Hm) {
-           let Um = mm[Hm],
-             dm = mm.raws[Hm];
-           return dm && dm.value === Um ? dm.raw : Um
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 58. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1240-L1241` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L569-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L569-L570) · [Before (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1240-L1241)

```diff
-         root(mm) {
-           this.body(mm), mm.raws.after && this.builder(mm.raws.after)
+         hasStateStored() {
+           return !!this._stateStored
```

#### 59. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1243-L1244` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L572-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L572-L573) · [Before (L1243-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1243-L1244)

```diff
-         rule(mm) {
-           this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 60. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1246-L1248` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L575-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L575-L576) · [Before (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1246-L1248)

```diff
-         stringify(mm, Hm) {
-           if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
-           this[mm.type](mm, Hm)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 61. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1250-L1280` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L578-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L578-L579) · [Before (L1250-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1250-L1280)

```diff
-       }
-       return QH = Hm, Hm.default = Hm, QH
-     }
- 
-     function vU() {
-       if (vH) return cH;
-       vH = 1;
-       let mm = cU();
- 
-       function Hm(Hm, Um) {
-         new mm(Um).stringify(Hm)
-       }
-       return cH = Hm, Hm.default = Hm, cH
-     }
- 
-     function XU() {
- ... (15 more removed lines; see GitHub link above)
+         getClassName() {
+           return "uF"
```

#### 62. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1282-L1298` → after: `L581-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L581-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L581-L584) · [Before (L1282-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1282-L1298)

```diff
-         return Um
-       }
-       class Dm {
-         constructor() {
-           let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[mm] = !1, this[Hm] = !0;
-           for (let mm in Um)
-             if ("nodes" === mm) {
-               this.nodes = [];
-               for (let Hm of Um[mm]) "function" === typeof Hm.clone ? this.append(Hm.clone()) : this.append(Hm)
-             } else this[mm] = Um[mm]
-         }
-         addToError(mm) {
-           if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
-             let Hm = this.source;
-             mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${Hm.input.from}:${Hm.start.line}:${Hm.start.column}$&`)
- ... (1 more removed lines; see GitHub link above)
+         toString(mm) {
+           let xm = "Name: " + this.name;
+           if (xm += ", type: " + this.getClassName(), this.animations)
+             for (let Qm = 0; Qm < this.animations.length; Qm++) xm += ", animation[0]: " + this.animations[Qm].toString(mm);
```

#### 63. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1301-L1302` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L587-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L587-L589) · [Before (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1301-L1302)

```diff
-         after(mm) {
-           return this.parent.insertAfter(this, mm), this
+         applyVerticalCorrection() {
+           const mm = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -mm.x : mm.x
```

#### 64. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1304-L1307` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L591-L592) · [Before (L1304-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1304-L1307)

```diff
-         assign() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let Hm in mm) this[Hm] = mm[Hm];
-           return this
+         get globalPosition() {
+           return this._globalPosition
```

#### 65. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1309-L1310` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L594-L595) · [Before (L1309-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1309-L1310)

```diff
-         before(mm) {
-           return this.parent.insertBefore(this, mm), this
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 66. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1312-L1313` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L597-L598) · [Before (L1312-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1312-L1313)

```diff
-         cleanRaws(mm) {
-           delete this.raws.before, delete this.raws.after, mm || delete this.raws.between
+         isActiveMesh(mm) {
+           return -1 !== this._activeMeshes.indexOf(mm)
```

#### 67. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1315-L1319` → after: `L600-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L600-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L600-L605) · [Before (L1315-L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1315-L1319)

```diff
-         clone() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Hm = Am(this);
-           for (let Um in mm) Hm[Um] = mm[Um];
-           return Hm
+         isReady() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (mm)
+             for (const xm of this._postProcesses)
+               if (xm && !xm.isReady()) return !1;
+           return super.isReady(mm)
```

#### 68. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1321-L1346` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L607-L608) · [Before (L1321-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1321-L1346)

```diff
-         cloneAfter() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Hm = this.clone(mm);
-           return this.parent.insertAfter(this, Hm), Hm
-         }
-         cloneBefore() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Hm = this.clone(mm);
-           return this.parent.insertBefore(this, Hm), Hm
-         }
-         error(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: Um,
-               start: dm
- ... (10 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 69. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1348-L1352` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L610-L611) · [Before (L1348-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (mm, Hm) => "proxyOf" === Hm ? mm : "root" === Hm ? () => mm.root().toProxy() : mm[Hm],
-             set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "prop" !== Hm && "value" !== Hm && "name" !== Hm && "params" !== Hm && "important" !== Hm && "text" !== Hm || mm.markDirty()), !0)
-           }
+         _updateCache(mm) {
+           mm || super._updateCache(), this._cache.position.Dmm(this.position), this._cache.upVector.Dmm(this.upVector)
```

#### 70. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1354-L1359` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L613-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L613-L614) · [Before (L1354-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1354-L1359)

```diff
-         markDirty() {
-           if (this[mm]) {
-             this[mm] = !1;
-             let Hm = this;
-             for (; Hm = Hm.parent;) Hm[mm] = !1
-           }
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 71. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1361-L1364` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L616-L617) · [Before (L1361-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm + 1]
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 72. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1366-L1372` → after: `L619-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L619-L624) · [Before (L1366-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1366-L1372)

```diff
-         positionBy(mm, Hm) {
-           let Um = this.source.start;
-           if (mm.index) Um = this.positionInside(mm.index, Hm);
-           else if (mm.word) {
-             let dm = (Hm = this.toString()).indexOf(mm.word); - 1 !== dm && (Um = this.positionInside(dm, Hm))
-           }
-           return Um
+         _isSynchronizedProjectionMatrix() {
+           const xm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let Qm = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === xm;
+           if (!Qm) return !1;
+           const am = this.mD();
+           return this.mode === mm.PERSPECTIVE_CAMERA ? Qm = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === am.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Qm = this._cache.orthoLeft == … [truncated]
```

#### 73. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1374-L1417` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L626-L629) · [Before (L1374-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1374-L1417)

```diff
-         positionInside(mm, Hm) {
-           let Um = Hm || this.toString(),
-             dm = this.source.start.column,
-             xm = this.source.start.line;
-           for (let Am = 0; Am < mm; Am++) "\n" === Um[Am] ? (dm = 1, xm += 1) : dm += 1;
-           return {
-             column: dm,
-             line: xm
-           }
-         }
-         prev() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm - 1]
-         }
-         rangeBy(mm) {
- ... (28 more removed lines; see GitHub link above)
+         attachControl(mm, xm) {}
+         detachControl(mm) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== mm.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
```

#### 74. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1419-L1420` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L631-L632) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1419-L1420)

```diff
-         raw(mm, Hm) {
-           return (new dm).raw(this, mm, Hm)
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
```

#### 75. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1422-L1423` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L634-L635) · [Before (L1422-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         get rigCameras() {
+           return this._rigCameras
```

#### 76. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1425-L1433` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L637-L638) · [Before (L1425-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1425-L1433)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let dm = this,
-               xm = !1;
-             for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-             for (let mm of Hm) mm === this ? xm = !0 : xm ? (this.parent.insertAfter(dm, mm), dm = mm) : this.parent.insertBefore(dm, mm);
-             xm || this.remove()
-           }
-           return this
+         get rigPostProcess() {
+           return this._rigPostProcess
```

#### 77. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1435-L1438` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L640-L643) · [Before (L1435-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1435-L1438)

```diff
-         root() {
-           let mm = this;
-           for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
-           return mm
+         _getFirstPostProcess() {
+           for (let mm = 0; mm < this._postProcesses.length; mm++)
+             if (null !== this._postProcesses[mm]) return this._postProcesses[mm];
+           return null
```

#### 78. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1440-L1463` → after: `L645-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L645-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L645-L654) · [Before (L1440-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1440-L1463)

```diff
-         toJSON(mm, Hm) {
-           let Um = {},
-             dm = null == Hm;
-           Hm = Hm || new Map;
-           let xm = 0;
-           for (let Am in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Am)) continue;
-             if ("parent" === Am || "proxyCache" === Am) continue;
-             let mm = this[Am];
-             if (Array.isArray(mm)) Um[Am] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, Hm) : mm));
-             else if ("object" === typeof mm && mm.toJSON) Um[Am] = mm.toJSON(null, Hm);
-             else if ("source" === Am) {
-               let dm = Hm.get(mm.input);
-               null == dm && (dm = xm, Hm.set(mm.input, xm), xm++), Um[Am] = {
-                 end: mm.end,
-                 inputId: dm,
- ... (8 more removed lines; see GitHub link above)
+         _cascadePostProcessesToRigCams() {
+           const mm = this._getFirstPostProcess();
+           mm && mm.markTextureDirty();
+           for (let xm = 0, Qm = this._rigCameras.length; xm < Qm; xm++) {
+             const mm = this._rigCameras[xm],
+               Qm = mm._rigPostProcess;
+             if (Qm) {
+               "pass" === Qm.getEffectName() && (mm.isIntermediate = 0 === this._postProcesses.length), mm._postProcesses = this._postProcesses.slice(0).concat(Qm), Qm.markTextureDirty()
+             } else mm._postProcesses = this._postProcesses.slice(0)
+           }
```

#### 79. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1465-L1471` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L656-L658) · [Before (L1465-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1465-L1471)

```diff
-         toString() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm;
-           mm.stringify && (mm = mm.stringify);
-           let Hm = "";
-           return mm(this, (mm => {
-             Hm += mm
-           })), Hm
+         attachPostProcess(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !mm.isReusable() && this._postProcesses.indexOf(mm) > -1 ? (cm.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == xm || xm < 0 ? this._postProcesses.push(mm) : null === this._postProcesses[xm] ? this._postProcesses[xm] = mm : … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1473-L1478` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L660-L661) · [Before (L1473-L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1473-L1478)

```diff
-         warn(mm, Hm, Um) {
-           let dm = {
-             node: this
-           };
-           for (let xm in Um) dm[xm] = Um[xm];
-           return mm.warn(Hm, dm)
+         detachPostProcess(mm) {
+           const xm = this._postProcesses.indexOf(mm); - 1 !== xm && (this._postProcesses[xm] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
```

#### 81. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1480-L1481` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L663-L664) · [Before (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 82. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1483-L1496` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L666-L667) · [Before (L1483-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1483-L1496)

```diff
-       }
-       return XH = Dm, Dm.default = Dm, XH
-     }
- 
-     function tU() {
-       if (ZH) return jH;
-       ZH = 1;
-       let mm = XU();
-       class Hm extends mm {
-         constructor(mm) {
-           mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
-             ...mm,
-             value: String(mm.value)
-           }), super(mm), this.type = "decl"
+         _getViewMatrix() {
+           return gm.b.Identity()
```

#### 83. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1498-L1499` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L669-L670) · [Before (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         getViewMatrix(mm) {
+           return !mm && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Vxm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1501-L1522` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L672-L673) · [Before (L1501-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1501-L1522)

```diff
-       }
-       return jH = Hm, Hm.default = Hm, jH
-     }
- 
-     function jU() {
-       if (nH) return CH;
-       nH = 1;
-       return CH = {
-         nanoid: function() {
-           let mm = "",
-             Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Hm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return mm
-         },
-         customAlphabet: function(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (6 more removed lines; see GitHub link above)
+         freezeProjectionMatrix(mm) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== mm && (this._projectionMatrix = mm)
```

#### 85. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1524-L1556` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L675-L676) · [Before (L1524-L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1524-L1556)

```diff
-       }, CH
-     }
- 
-     function ZU() {
-       if (zH) return oH;
-       zH = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = NH, {
-         existsSync: Um,
-         readFileSync: dm
-       } = NH, {
-         dirname: xm,
-         join: Am
-       } = NH;
- ... (17 more removed lines; see GitHub link above)
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 86. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1558-L1559` → after: `L678-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L678-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L678-L693) · [Before (L1558-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1558-L1559)

```diff
-         getAnnotationURL(mm) {
-           return mm.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
+         getProjectionMatrix(xm) {
+           if (this._doNotComputeProjectionMatrix || !xm && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const Qm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Qm, this._refreshFrustumPlanes = !0;
+           const am = this.mD(),
+             Xm = this.Vxm(),
+             Om = am.useReverseDepthBuffer;
+           if (this.mode === mm.PERSPECTIVE_CAMERA) {
+             let xm;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = am.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), xm = Xm.useRightHandedSystem ? gm.b.PerspectiveFovRHToRef … [truncated]
+           } else {
+             const mm = am.getRenderWidth() / 2,
+               xm = am.getRenderHeight() / 2;
+             Xm.useRightHandedSystem ? this.oblique ? gm.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -mm, this.orthoRight ?? mm, this.orthoBottom ?? -xm, this.orthoTop ?? xm, Om ? Qm : this.minZ, Om ? this.minZ : Qm, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+           }
+           return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
```

#### 87. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1561-L1562` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L695-L696) · [Before (L1561-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1561-L1562)

```diff
-         isMap(mm) {
-           return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 88. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1564-L1569` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L698-L699) · [Before (L1564-L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1564-L1569)

```diff
-         loadAnnotation(mm) {
-           let Hm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!Hm) return;
-           let Um = mm.lastIndexOf(Hm.pop()),
-             dm = mm.indexOf("*/", Um);
-           Um > -1 && dm > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Um, dm)))
+         _computeObliqueDistance(mm) {
+           return (this.radius || (this.target ? gm.n.Distance(this.position, this.target) : this.position.length())) + mm
```

#### 89. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1571-L1572` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L701-L702) · [Before (L1571-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1571-L1572)

```diff
-         loadFile(mm) {
-           if (this.root = xm(mm), Um(mm)) return this.mapFile = mm, dm(mm, "utf-8").toString().trim()
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? em.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = em.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 90. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1574-L1596` → after: `L704-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L704-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L704-L709) · [Before (L1574-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1574-L1596)

```diff
-         loadMap(Um, dm) {
-           if (!1 === dm) return !1;
-           if (dm) {
-             if ("string" === typeof dm) return dm;
-             if ("function" !== typeof dm) {
-               if (dm instanceof mm) return Hm.fromSourceMap(dm).toString();
-               if (dm instanceof Hm) return dm.toString();
-               if (this.isMap(dm)) return JSON.stringify(dm);
-               throw new Error("Unsupported previous source map format: " + dm.toString())
-             } {
-               let mm = dm(Um);
-               if (mm) {
-                 let Hm = this.loadFile(mm);
-                 if (!Hm) throw new Error("Unable to load previous source map: " + mm.toString());
-                 return Hm
-               }
- ... (7 more removed lines; see GitHub link above)
+         isInFrustum(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), xm && this.rigCameras.length > 0) {
+             let xm = !1;
+             for (const Qm of this.rigCameras) Qm._updateFrustumPlanes(), xm = xm || mm.isInFrustum(Qm._frustumPlanes);
+             return xm
```

#### 91. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1599-L1600` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L713-L714) · [Before (L1599-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1599-L1600)

```diff
-         startWith(mm, Hm) {
-           return !!mm && mm.substr(0, Hm.length) === Hm
+         isCompletelyInFrustum(mm) {
+           return this._updateFrustumPlanes(), mm.isCompletelyInFrustum(this._frustumPlanes)
```

#### 92. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1602-L1603` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L716-L717) · [Before (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         getForwardRay() {
+           throw (0, Km.j)("Ray")
```

#### 93. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1605-L1636` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L719-L720) · [Before (L1605-L1636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1605-L1636)

```diff
-       }
-       return oH = Dm, Dm.default = Dm, oH
-     }
- 
-     function CU() {
-       if (uH) return JH;
-       uH = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = NH, {
-         fileURLToPath: Um,
-         pathToFileURL: dm
-       } = NH, {
-         isAbsolute: xm,
-         resolve: Am
- ... (16 more removed lines; see GitHub link above)
+         getForwardRayToRef(mm) {
+           throw (0, Km.j)("Ray")
```

#### 94. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1638-L1684` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L722-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L722-L726) · [Before (L1638-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1638-L1684)

```diff
-         error(mm, Hm, Um) {
-           let xm, Am, Dm, Bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (Hm && "object" === typeof Hm) {
-             let mm = Hm,
-               dm = Um;
-             if ("number" === typeof mm.offset) {
-               let dm = this.fromOffset(mm.offset);
-               Hm = dm.line, Um = dm.col
-             } else Hm = mm.line, Um = mm.column;
-             if ("number" === typeof dm.offset) {
-               let mm = this.fromOffset(dm.offset);
-               Am = mm.line, Dm = mm.col
-             } else Am = dm.line, Dm = dm.column
-           } else if (!Um) {
-             let mm = this.fromOffset(Hm);
-             Hm = mm.line, Um = mm.col
- ... (31 more removed lines; see GitHub link above)
+         dispose(xm) {
+           let Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Vxm().stopAnimation(this), this.Vxm().removeCame … [truncated]
+             const mm = this._rigCameras.pop();
+             mm && mm.dispose()
```

#### 95. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1686-L1699` → after: `L728-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L728-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L728-L730) · [Before (L1686-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1686-L1699)

```diff
-           Hm = Um[Um.length - 1];
-           let dm = 0;
-           if (mm >= Hm) dm = Um.length - 1;
-           else {
-             let Hm, xm = Um.length - 2;
-             for (; dm < xm;)
-               if (Hm = dm + (xm - dm >> 1), mm < Um[Hm]) xm = Hm - 1;
-               else {
-                 if (!(mm >= Um[Hm + 1])) {
-                   dm = Hm;
-                   break
-                 }
-                 dm = Hm + 1
-               }
+           if (this._parentContainer) {
+             const mm = this._parentContainer.cameras.indexOf(this);
+             mm > -1 && this._parentContainer.cameras.splice(mm, 1), this._parentContainer = null
```

#### 96. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1701-L1703` → after: `L732-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L732-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L732-L739) · [Before (L1701-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1701-L1703)

```diff
-           return {
-             col: mm - Um[dm] + 1,
-             line: dm + 1
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== mm.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let mm = this._postProcesses.length;
+             for (; --mm >= 0;) {
+               const xm = this._postProcesses[mm];
+               xm && xm.dispose(this)
+             }
```

#### 97. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1706-L1707` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L745-L746) · [Before (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1706-L1707)

```diff
-         mapResolve(mm) {
-           return /^\w+:\/\//.test(mm) ? mm : Am(this.map.consumer().sourceRoot || this.map.root || ".", mm)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 98. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1709-L1733` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L748-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L748-L749) · [Before (L1709-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1709-L1733)

```diff
-         origin(mm, Hm, Am, Dm) {
-           if (!this.map) return !1;
-           let Bm, Pm, Lm = this.map.consumer(),
-             Fm = Lm.originalPositionFor({
-               column: Hm,
-               line: mm
-             });
-           if (!Fm.source) return !1;
-           "number" === typeof Am && (Bm = Lm.originalPositionFor({
-             column: Dm,
-             line: Am
-           })), Pm = xm(Fm.source) ? dm(Fm.source) : new URL(Fm.source, this.map.consumer().sourceRoot || dm(this.map.mapFile));
-           let hm = {
-             column: Fm.column,
-             endColumn: Bm && Bm.column,
-             endLine: Bm && Bm.line,
- ... (9 more removed lines; see GitHub link above)
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 99. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1735-L1740` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L751-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L751-L752) · [Before (L1735-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1735-L1740)

```diff
-         toJSON() {
-           let mm = {};
-           for (let Hm of ["hasBOM", "css", "file", "id"]) null != this[Hm] && (mm[Hm] = this[Hm]);
-           return this.map && (mm.map = {
-             ...this.map
-           }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 100. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1742-L1743` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L754-L755) · [Before (L1742-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 101. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1745-L1765` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L757-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L757-L758) · [Before (L1745-L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1745-L1765)

```diff
-       }
-       return JH = am, am.default = am, Bm && Bm.registerInput && Bm.registerInput(am), JH
-     }
- 
-     function nU() {
-       if (eH) return TH;
-       eH = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = NH, {
-         dirname: Um,
-         relative: dm,
-         resolve: xm,
-         sep: Am
-       } = NH, {
- ... (5 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 102. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1767-L1771` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L760-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L760-L761) · [Before (L1767-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1767-L1771)

```diff
-         addAnnotation() {
-           let mm;
-           mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let Hm = "\n";
-           this.css.includes("\r\n") && (Hm = "\r\n"), this.css += Hm + "/*# sourceMappingURL=" + mm + " */"
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 103. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1773-L1777` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L763-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L763-L775) · [Before (L1773-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1773-L1777)

```diff
-         applyPrevMaps() {
-           for (let Hm of this.previous()) {
-             let dm, xm = this.toUrl(this.path(Hm.file)),
-               Am = Hm.root || Um(Hm.file);
-             !1 === this.mapOpts.sourcesContent ? (dm = new mm(Hm.text), dm.sourcesContent && (dm.sourcesContent = null)) : dm = Hm.consumer(), this.map.applySourceMap(dm, xm, this.toUrl(this.path(Am)))
+         setCameraRigMode(xm, Qm) {
+           if (this.cameraRigMode !== xm) {
+             for (; this._rigCameras.length > 0;) {
+               const mm = this._rigCameras.pop();
+               mm && mm.dispose()
+             }
+             if (this.cameraRigMode = xm, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Qm.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== mm.RI … [truncated]
+               const mm = this.createRigCamera(this.name + "_L", 0);
+               mm && (mm._isLeftCamera = !0);
+               const xm = this.createRigCamera(this.name + "_R", 1);
+               xm && (xm._isRightCamera = !0), mm && xm && (this._rigCameras.push(mm), this._rigCameras.push(xm))
+             }
+             this._setRigMode(Qm), this._cascadePostProcessesToRigCams(), this.update()
```

#### 104. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1780-L1794` → after: `L778-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L778-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L778-L780) · [Before (L1780-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let mm;
-               for (let Hm = this.root.nodes.length - 1; Hm >= 0; Hm--) mm = this.root.nodes[Hm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Hm)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), Lm && Pm && this.isMap()) return this.generateMap();
-           {
-             let mm = "";
-             return this.stringify(this.root, (Hm => {
-               mm += Hm
-             })), [mm]
-           }
+         _setRigMode(mm) {}
+         _getVRProjectionMatrix() {
+           return gm.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.mD().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1796-L1817` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L782-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L782-L783) · [Before (L1796-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1796-L1817)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let mm = this.previous()[0].consumer();
-             mm.file = this.outputFile(), this.map = Hm.fromSourceMap(mm, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new Hm({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
- ... (6 more removed lines; see GitHub link above)
+         setCameraRigParameter(mm, xm) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[mm] = xm, "interaxialDistance" === mm && (this._cameraRigParams.stereoHalfAngle = xm / .0637 * (Math.PI / 180))
```

#### 106. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1819-L1845` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L785-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L785-L786) · [Before (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1819-L1845)

```diff
-         generateString() {
-           this.css = "", this.map = new Hm({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           });
-           let mm, Um, dm = 1,
-             xm = 1,
-             Am = "<no source>",
-             Dm = {
-               generated: {
-                 column: 0,
-                 line: 0
-               },
-               original: {
-                 column: 0,
-                 line: 0
- ... (11 more removed lines; see GitHub link above)
+         createRigCamera(mm, xm) {
+           return null
```

#### 107. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1847-L1886` → after: `L788-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L788-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L788-L790) · [Before (L1847-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1847-L1886)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((mm => mm.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let mm = this.mapOpts.annotation;
-           return ("undefined" === typeof mm || !0 === mm) && (!this.previous().length || this.previous().some((mm => mm.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((mm => mm.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (24 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let mm = 0; mm < this._rigCameras.length; mm++) this._rigCameras[mm].minZ = this.minZ, this._rigCameras[mm].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[mm].fov = this.fov, this._rigCameras[mm].upVector.Dmm(this.upVector);
+           this.cameraRigMode === mm.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 108. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1888-L1903` → after: `L792-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L792-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L792-L795) · [Before (L1888-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1888-L1903)

```diff
-         setSourcesContent() {
-           let mm = {};
-           if (this.root) this.root.walk((Hm => {
-             if (Hm.source) {
-               let Um = Hm.source.input.from;
-               if (Um && !mm[Um]) {
-                 mm[Um] = !0;
-                 let dm = this.usesFileUrls ? this.toFileUrl(Um) : this.toUrl(this.path(Um));
-                 this.map.setSourceContent(dm, Hm.source.input.css)
-               }
-             }
-           }));
-           else if (this.css) {
-             let mm = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(mm, this.css)
-           }
+         _setupInputs() {}
+         serialize() {
+           const mm = bm.d.Serialize(this);
+           return mm.uniqueId = this.uniqueId, mm.type = this.getClassName(), this.parent && this.parent._serializeAsParent(mm), this.inputs && this.inputs.serialize(mm), bm.d.AppendSerializedAnimations(this, mm), mm.iy = this.serializeAnimationRanges(), mm.isEnabled = this.isEnab … [truncated]
```

#### 109. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1905-L1906` → after: `L797-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L797-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L797-L800) · [Before (L1905-L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1905-L1906)

```diff
-         sourcePath(mm) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(mm.source.input.from) : this.toUrl(this.path(mm.source.input.from))
+         clone(xm) {
+           let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const am = bm.d.Clone(mm.GetConstructorFromName(this.getClassName(), xm, this.Vxm(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return am.name = xm, am.parent = Qm, this.onClonedObservable.notifyObservers(am), am
```

#### 110. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1908-L1909` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L802-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L802-L804) · [Before (L1908-L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1908-L1909)

```diff
-         toBase64(mm) {
-           return Buffer ? Buffer.from(mm).toString("base64") : window.btoa(unescape(encodeURIComponent(mm)))
+         getDirection(mm) {
+           const xm = gm.n.Zero();
+           return this.getDirectionToRef(mm, xm), xm
```

#### 111. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1911-L1918` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L806-L807) · [Before (L1911-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1911-L1918)

```diff
-         toFileUrl(mm) {
-           let Hm = this.memoizedFileURLs.get(mm);
-           if (Hm) return Hm;
-           if (Dm) {
-             let Hm = Dm(mm).toString();
-             return this.memoizedFileURLs.set(mm, Hm), Hm
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 112. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1920-L1936` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L809-L810) · [Before (L1920-L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1920-L1936)

```diff
-         toUrl(mm) {
-           let Hm = this.memoizedURLs.get(mm);
-           if (Hm) return Hm;
-           "\\" === Am && (mm = mm.replace(/\\/g, "/"));
-           let Um = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(mm, Um), Um
-         }
-       }
-     }
- 
-     function oU() {
-       if (rH) return SH;
-       rH = 1;
-       let mm = XU();
-       class Hm extends mm {
-         constructor(mm) {
- ... (1 more removed lines; see GitHub link above)
+         getDirectionToRef(mm, xm) {
+           gm.n.TransformNormalToRef(mm, this.getWorldMatrix(), xm)
```

#### 113. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1941-L1954` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1117-L1119) · [Before (L1941-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1941-L1954)

```diff
- 
-     function zU() {
-       if (yH) return gH;
-       yH = 1;
-       let mm, Hm, Um, dm, {
-           isClean: xm,
-           my: Am
-         } = qU(),
-         Dm = tU(),
-         Bm = oU(),
-         Pm = XU();
- 
-       function Lm(mm) {
-         return mm.map((mm => (mm.nodes && (mm.nodes = Lm(mm.nodes)), delete mm.source, mm)))
+     class Km {
+       constructor(mm, xm) {
+         this.inputMap = [], this.handlers = mm, this._createDefaultEntries = xm, this.resetInputMap()
```

#### 114. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1956-L1959` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1121-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1121-L1124) · [Before (L1956-L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1956-L1959)

```diff
- 
-       function Fm(mm) {
-         if (mm[xm] = !1, mm.proxyOf.nodes)
-           for (let Hm of mm.proxyOf.nodes) Fm(Hm)
+       resolveInteraction(mm, xm) {
+         for (const Qm of this.inputMap)
+           if (Qm.source === mm && this._entryMatches(Qm, xm)) return Qm;
+         return null
```

#### 115. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1961-L1968` → after: `L1126-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1126-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1126-L1133) · [Before (L1961-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1961-L1968)

```diff
-       class hm extends Pm {
-         append() {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           for (let dm of Hm) {
-             let mm = this.normalize(dm, this.last);
-             for (let Hm of mm) this.proxyOf.nodes.push(Hm)
-           }
-           return this.markDirty(), this
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(mm, xm, Qm) {
+         const am = this.inputMap;
+         for (let Xm = 0; Xm < am.length; Xm++) {
+           const Om = am[Xm];
+           if (Om.source === mm && Om.interaction === xm && this._entryConditionsMatch(Om, Qm)) return Om
```

#### 116. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1970-L1972` → after: `L1135-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1135-L1141) · [Before (L1970-L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1970-L1972)

```diff
-         cleanRaws(mm) {
-           if (super.cleanRaws(mm), this.nodes)
-             for (let Hm of this.nodes) Hm.cleanRaws(mm)
+       }
+       getEntries(mm, xm, Qm) {
+         const am = [],
+           Xm = this.inputMap;
+         for (let Om = 0; Om < Xm.length; Om++) {
+           const nm = Xm[Om];
+           nm.source === mm && nm.interaction === xm && this._entryConditionsMatch(nm, Qm) && am.push(nm)
```

#### 117. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1974-L1978` → after: `L1143-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1143-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1143-L1172) · [Before (L1974-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1974-L1978)

```diff
-         each(mm) {
-           if (!this.proxyOf.nodes) return;
-           let Hm, Um, dm = this.getIterator();
-           for (; this.indexes[dm] < this.proxyOf.nodes.length && (Hm = this.indexes[dm], Um = mm(this.proxyOf.nodes[Hm], Hm), !1 !== Um);) this.indexes[dm] += 1;
-           return delete this.indexes[dm], Um
+         return am
+       }
+       addEntry(mm) {
+         const xm = this._entrySpecificity(mm);
+         let Qm = this.inputMap.length;
+         for (let am = 0; am < this.inputMap.length; am++)
+           if (this._entrySpecificity(this.inputMap[am]) < xm) {
+             Qm = am;
+             break
+           } this.inputMap.splice(Qm, 0, mm)
+       }
+       setInteraction(mm, xm, Qm) {
+         const am = this.resolveInteraction(mm, xm);
+         return am && this._entryCoversAllConditionsOf(am, xm) ? (am.interaction = Qm, !0) : (this.addEntry({
+           source: mm,
+           ...xm ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1980-L1981` → after: `L1174-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1174-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1174-L1181) · [Before (L1980-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1980-L1981)

```diff
-         every(mm) {
-           return this.nodes.every(mm)
+         return !0
+       }
+       setInteractions(mm, xm, Qm) {
+         let am = 0;
+         const Xm = this.inputMap;
+         for (let Om = 0; Om < Xm.length; Om++) {
+           const nm = Xm[Om];
+           nm.source === mm && this._entryMatches(nm, xm) && (nm.interaction = Qm, am++)
```

#### 119. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1983-L1986` → after: `L1183-L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1183-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1183-L1211) · [Before (L1983-L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1983-L1986)

```diff
-         getIterator() {
-           this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
-           let mm = this.lastEach;
-           return this.indexes[mm] = 0, mm
+         return am
+       }
+       _entryMatches(mm, xm) {
+         switch (mm.source) {
+           case "pointer":
+             return (void 0 === mm.button || mm.button === xm?.button) && this._matchModifiers(mm.modifiers, xm?.modifiers);
+           case "wheel":
+             return this._matchModifiers(mm.modifiers, xm?.modifiers);
+           case "touch":
+             return void 0 === mm.touchCount || mm.touchCount === xm?.touchCount;
+           case "keyboard":
+             return (void 0 === mm.key || (Array.isArray(mm.key) ? -1 !== mm.key.indexOf(xm?.key ?? -1) : mm.key === xm?.key)) && this._matchModifiers(mm.modifiers, xm?.modifiers)
+         }
+       }
+       _entryConditionsMatch(mm, xm) {
+         if (!xm) return !0;
+ ... (13 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1988-L2037` → after: `L1213-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1213-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1213-L1233) · [Before (L1988-L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L1988-L2037)

```diff
-         getProxyProcessor() {
-           return {
-             get: (mm, Hm) => "proxyOf" === Hm ? mm : mm[Hm] ? "each" === Hm || "string" === typeof Hm && Hm.startsWith("walk") ? function() {
-               for (var Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
-               return mm[Hm](...dm.map((mm => "function" === typeof mm ? (Hm, Um) => mm(Hm.toProxy(), Um) : mm)))
-             } : "every" === Hm || "some" === Hm ? Um => mm[Hm]((function(mm) {
-               for (var Hm = arguments.length, dm = new Array(Hm > 1 ? Hm - 1 : 0), xm = 1; xm < Hm; xm++) dm[xm - 1] = arguments[xm];
-               return Um(mm.toProxy(), ...dm)
-             })) : "root" === Hm ? () => mm.root().toProxy() : "nodes" === Hm ? mm.nodes.map((mm => mm.toProxy())) : "first" === Hm || "last" === Hm ? mm[Hm].toProxy() : mm[Hm] : mm[Hm],
-             set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "name" !== Hm && "params" !== Hm && "selector" !== Hm || mm.markDirty()), !0)
-           }
-         }
-         index(mm) {
-           return "number" === typeof mm ? mm : (mm.proxyOf && (mm = mm.proxyOf), this.proxyOf.nodes.indexOf(mm))
-         }
-         insertAfter(mm, Hm) {
- ... (34 more removed lines; see GitHub link above)
+       }
+       _entrySpecificity(mm) {
+         let xm = 0;
+         return "button" in mm && void 0 !== mm.button && xm++, "key" in mm && void 0 !== mm.key && xm++, "touchCount" in mm && void 0 !== mm.touchCount && xm++, "modifiers" in mm && mm.modifiers && xm++, xm
+       }
+       _matchModifiers(mm, xm) {
+         return !mm || (void 0 === mm.ctrl || mm.ctrl === (xm?.ctrl ?? !1)) && ((void 0 === mm.shift || mm.shift === (xm?.shift ?? !1)) && (void 0 === mm.alt || mm.alt === (xm?.alt ?? !1)))
+       }
+       _entryModifiersMatch(mm, xm) {
+         if (!xm) return !mm;
+         return void 0 !== xm.ctrl || void 0 !== xm.shift || void 0 !== xm.alt ? (void 0 === xm.ctrl || mm?.ctrl === xm.ctrl) && ((void 0 === xm.shift || mm?.shift === xm.shift) && (void 0 === xm.alt || mm?.alt === xm.alt)) : !mm || void 0 === mm.ctrl && void 0 === mm.shift && voi … [truncated]
+       }
+     }
+     class ym extends cm {
+       constructor(mm, xm, Qm) {
+         super(mm, xm, Qm), this.input = new Km({
+ ... (5 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2039` → after: `L1235-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1235-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1235-L1271) · [Before (L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2039)

```diff
-           return dm.map((mm => (mm[Am] || hm.rebuild(mm), (mm = mm.proxyOf).parent && mm.parent.removeChild(mm), mm[xm] && Fm(mm), "undefined" === typeof mm.raws.before && Pm && "undefined" !== typeof Pm.raws.before && (mm.raws.before = Pm.raws.before.replace(/\S/g, "")), mm.pare … [truncated]
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "rotate"
+         }, {
+ ... (21 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2041-L2047` → after: `L1273-L1353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1273-L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1273-L1353) · [Before (L2041-L2047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2041-L2047)

```diff
-         prepend() {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           Hm = Hm.reverse();
-           for (let dm of Hm) {
-             let mm = this.normalize(dm, this.first, "prepend").reverse();
-             for (let Hm of mm) this.proxyOf.nodes.unshift(Hm);
-             for (let Hm in this.indexes) this.indexes[Hm] = this.indexes[Hm] + mm.length
+         set inertia(mm) {
+           this._targetInertia = mm, this.movement && (this.movement.panInertia = mm, this.movement.rotationInertia = mm)
+         }
+         constructor(mm, xm, Qm) {
+           super(mm, xm, Qm, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Om.n(0, 0, 0), this.cameraRotation = new Om.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, am.j)(this, Vm, !1), this.rotation = (( … [truncated]
+         }
+         getFrontPosition(mm) {
+           this.getWorldMatrix();
+           const xm = Om.l.JG[0],
+             Qm = Om.l.JG[1];
+           return Qm.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Qm, xm), xm.scaleInPlace(mm), this.globalPosition.add(xm)
+         }
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const mm = this.lockedTarget;
+ ... (65 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2049` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1355) · [Before (L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2049)

```diff
-           return this.markDirty(), this
+           this.cameraDirection.setAll(0), this.cameraRotation.set(0, 0), super._checkInputs()
```

#### 124. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2051-L2052` → after: `L1357-L1358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1357-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1357-L1358) · [Before (L2051-L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2051-L2052)

```diff
-         push(mm) {
-           return mm.parent = this, this.proxyOf.nodes.push(mm), this
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Om.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 125. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2054-L2056` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1360-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1360-L1361) · [Before (L2054-L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2054-L2056)

```diff
-         removeAll() {
-           for (let mm of this.proxyOf.nodes) mm.parent = void 0;
-           return this.proxyOf.nodes = [], this.markDirty(), this
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return Om.n.TransformNormalToRef(Om.n.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 126. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2058-L2062` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1363-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1363-L1364) · [Before (L2058-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2058-L2062)

```diff
-         removeChild(mm) {
-           let Hm;
-           mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
-           for (let Um in this.indexes) Hm = this.indexes[Um], Hm >= mm && (this.indexes[Um] = Hm - 1);
-           return this.markDirty(), this
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2064-L2067` → after: `L1366-L1370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1366-L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1366-L1370) · [Before (L2064-L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2064-L2067)

```diff
-         replaceValues(mm, Hm, Um) {
-           return Um || (Um = Hm, Hm = {}), this.walkDecls((dm => {
-             Hm.props && !Hm.props.includes(dm.prop) || Hm.fast && !dm.value.includes(Hm.fast) || (dm.value = dm.value.replace(mm, Um))
-           })), this.markDirty(), this
+         _computeViewMatrix(mm, xm, Qm) {
+           if (this.Vxm().useRightHandedSystem ? Om.b.LookAtRHToRef(mm, xm, Qm, this._viewMatrix) : Om.b.LookAtLHToRef(mm, xm, Qm, this._viewMatrix), this.parent) {
+             const mm = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(mm, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 128. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2069-L2070` → after: `L1372-L1377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1372-L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1372-L1377) · [Before (L2069-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2069-L2070)

```diff
-         some(mm) {
-           return this.nodes.some(mm)
+         createRigCamera(xm, Qm) {
+           if (this.cameraRigMode !== nm.d.RIG_MODE_NONE) {
+             const Qm = new mm(xm, this.position.clone(), this.Vxm());
+             return Qm.isRigCamera = !0, Qm.rigParent = this, this.cameraRigMode === nm.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Om.f), Qm._cameraRigParams = {}, Qm.rotationQuaternion = new Om.f), Qm.mode = this.mode, Qm.orthoLeft = this.orthoLef … [truncated]
+           }
+           return null
```

#### 129. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2072-L2078` → after: `L1379-L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1379-L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1379-L1391) · [Before (L2072-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2072-L2078)

```diff
-         walk(mm) {
-           return this.each(((Hm, Um) => {
-             let dm;
-             try {
-               dm = mm(Hm, Um)
-             } catch (xm) {
-               throw Hm.addToError(xm)
+         _updateRigCameras() {
+           const mm = this._rigCameras[0],
+             xm = this._rigCameras[1];
+           switch (this.computeWorldMatrix(), this.cameraRigMode) {
+             case nm.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case nm.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case nm.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const Qm = this.cameraRigMode === nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 am = this.cameraRigMode === nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Qm, mm), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * am, xm);
+               break
```

#### 130. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2080-L2104` → after: `L1393-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1393-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1393-L1482) · [Before (L2080-L2104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2080-L2104)

```diff
-             return !1 !== dm && Hm.walk && (dm = Hm.walk(mm)), dm
-           }))
-         }
-         walkAtRules(mm, Hm) {
-           return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
-             if ("atrule" === Um.type && mm.test(Um.name)) return Hm(Um, dm)
-           })) : this.walk(((Um, dm) => {
-             if ("atrule" === Um.type && Um.name === mm) return Hm(Um, dm)
-           })) : (Hm = mm, this.walk(((mm, Um) => {
-             if ("atrule" === mm.type) return Hm(mm, Um)
-           })))
-         }
-         walkComments(mm) {
-           return this.walk(((Hm, Um) => {
-             if ("comment" === Hm.type) return mm(Hm, Um)
-           }))
- ... (9 more removed lines; see GitHub link above)
+             case nm.d.RIG_MODE_VR:
+               mm.rotationQuaternion && xm.rotationQuaternion && this.rotationQuaternion ? (mm.rotationQuaternion.Dmm(this.rotationQuaternion), xm.rotationQuaternion.Dmm(this.rotationQuaternion)) : (mm.rotation.Dmm(this.rotation), xm.rotation.Dmm(this.rotation)), mm.position.Dmm(t … [truncated]
+           }
+           super._updateRigCameras()
+         }
+         _getRigCamPositionAndTarget(xm, Qm) {
+           this.getTarget().subtractToRef(this.position, mm._TargetFocalPoint), mm._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
+           const am = mm._TargetFocalPoint.addInPlace(this.position);
+           Om.b.TranslationToRef(-am.x, -am.y, -am.z, mm._TargetTransformMatrix), mm._TargetTransformMatrix.multiplyToRef(Om.b.RotationAxis(Qm.upVector, xm), mm._RigCamTransformMatrix), Om.b.TranslationToRef(am.x, am.y, am.z, mm._TargetTransformMatrix), mm._RigCamTransformMatrix.m … [truncated]
+         }
+         getClassName() {
+           return "TargetCamera"
+         }
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(bm[Symbol.metadata] ?? null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.B)()], cm = [(0, Xm.D)()], Km = [(0, Xm.r)("lockedTargetId")], (0, am.i)(null, null, xm, {
+ ... (74 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2106-L2113` → after: `L1484-L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1484-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1484-L1488) · [Before (L2106-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2106-L2113)

```diff
-         walkRules(mm, Hm) {
-           return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
-             if ("rule" === Um.type && mm.test(Um.selector)) return Hm(Um, dm)
-           })) : this.walk(((Um, dm) => {
-             if ("rule" === Um.type && Um.selector === mm) return Hm(Um, dm)
-           })) : (Hm = mm, this.walk(((mm, Um) => {
-             if ("rule" === mm.type) return Hm(mm, Um)
-           })))
+       }
+       removeByType(mm) {
+         for (const xm in this.attached) {
+           const Qm = this.attached[xm];
+           Qm.getClassName() === mm && (Qm.detachControl(), Qm.camera = null, delete this.attached[xm], this.rebuildInputCheck())
```

#### 132. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2115-L2116` → after: `L1490-L1494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1490-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1490-L1494) · [Before (L2115-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2115-L2116)

```diff
-         get first() {
-           if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
+       }
+       _addCheckInputs(mm) {
+         const xm = this.checkInputs;
+         return () => {
+           xm(), mm()
```

#### 133. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2118-L2119` → after: `L1496-L1504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1496-L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1496-L1504) · [Before (L2118-L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2118-L2119)

```diff
-         get last() {
-           if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
+       }
+       attachInput(mm) {
+         this.attachedToElement && mm.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           mm = !nm.d.ForceAttachControlToAlwaysPreventDefault && mm, this.attachedToElement = !0, this.noPreventDefault = mm;
+           for (const xm in this.attached) this.attached[xm].attachControl(mm)
```

#### 134. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2122-L2146` → after: `L1507-L1516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1507-L1516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1507-L1516) · [Before (L2122-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2122-L2146)

```diff
-       return hm.registerParse = Hm => {
-         mm = Hm
-       }, hm.registerRule = mm => {
-         Hm = mm
-       }, hm.registerAtRule = mm => {
-         Um = mm
-       }, hm.registerRoot = mm => {
-         dm = mm
-       }, gH = hm, hm.default = hm, hm.rebuild = mm => {
-         "atrule" === mm.type ? Object.setPrototypeOf(mm, Um.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, Hm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, Dm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, Bm.prototype) : "root" === mm.t … [truncated]
-           hm.rebuild(mm)
-         }))
-       }, gH
-     }
- 
-     function JU() {
- ... (9 more removed lines; see GitHub link above)
+       detachElement() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const xm in this.attached) this.attached[xm].detachControl(), mm && (this.attached[xm].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const mm in this.attached) {
+           const xm = this.attached[mm];
+           xm.checkInputs && (this.checkInputs = this._addCheckInputs(xm.checkInputs.bind(xm)))
```

#### 135. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2148-L2150` → after: `L1518-L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1518-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1518-L1527) · [Before (L2148-L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2148-L2150)

```diff
-         toResult() {
-           let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new mm(new Hm, this, Um).stringify()
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(mm) {
+         const xm = {};
+         for (const Qm in this.attached) {
+           const mm = this.attached[Qm],
+             am = Dm.d.Serialize(mm);
+           xm[mm.getClassName()] = am
```

#### 136. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2153-L2165` → after: `L1531-L1550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1531-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1531-L1550) · [Before (L2153-L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2153-L2165)

```diff
-       return dm.registerLazyResult = Hm => {
-         mm = Hm
-       }, dm.registerProcessor = mm => {
-         Hm = mm
-       }, EH = dm, dm.default = dm, EH
-     }
- 
-     function uU() {
-       if (OH) return WH;
-       OH = 1;
-       let mm = {};
-       return WH = function(Hm) {
-         mm[Hm] || (mm[Hm] = !0, "undefined" !== typeof console && console.warn && console.warn(Hm))
+       parse(mm) {
+         const xm = mm.inputsmgr;
+         if (xm) {
+           this.clear();
+           for (const mm in xm) {
+             const Qm = um[mm];
+             if (Qm) {
+               const am = xm[mm],
+                 Xm = Dm.d.Parse((() => new Qm), am, null);
+               this.add(Xm)
+             }
+           }
+         } else
+           for (const Qm in this.attached) {
+             const xm = um[this.attached[Qm].getClassName()];
+             if (xm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2168-L2177` → after: `L1553-L1616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1553-L1616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1553-L1616) · [Before (L2168-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2168-L2177)

```diff
- 
-     function TU() {
-       if (GH) return fH;
-       GH = 1;
-       class mm {
-         constructor(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = mm, Hm.node && Hm.node.source) {
-             let mm = Hm.node.rangeBy(Hm);
-             this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
+     var tm = Qm(44070),
+       Jm = Qm(44001);
+     let Am = (() => {
+       var mm;
+       let xm, Qm, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm = [],
+         Dm = [],
+         um = [],
+         Pm = [],
+         Am = [],
+         Zm = [],
+         km = [],
+         om = [],
+         Sm = [],
+         Tm = [],
+         rm = [],
+         dm = [],
+ ... (48 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2181-L2186` → after: `L1619-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1619-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1619-L1801) · [Before (L2181-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2181-L2186)

```diff
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
-           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const mm = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * mm
+         }
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], (0, am.i)(null, null, xm, {
+ ... (167 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2188-L2198` → after: `L1803-L2004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1803-L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1803-L2004) · [Before (L2188-L2198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2188-L2198)

```diff
-       }
-       return fH = mm, mm.default = mm, fH
-     }
- 
-     function eU() {
-       if (YH) return wH;
-       YH = 1;
-       let mm = TU();
-       class Hm {
-         constructor(mm, Hm, Um) {
-           this.processor = mm, this.messages = [], this.root = Hm, this.opts = Um, this.css = void 0, this.map = void 0
+         constructor() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = mm, this.buttons = (0, am.j)(this, Om, [0, 1, 2]), this.angularSensibility = ((0, am.j)(this, nm), (0, am.j)(this, gm, 2e3)), this._pointerInput = (0, am.j)(this, Ym), this._previousPosition = null, this.onPointerMovedObservable = new Zm.b, this._all … [truncated]
+         }
+         attachControl(mm) {
+           mm = Jm.f.BackCompatCameraNoPreventDefault(arguments);
+           const xm = this.camera.mD(),
+             Qm = xm.getInputElement();
+           this._pointerInput || (this._pointerInput = am => {
+             const Xm = am.event,
+               Om = "touch" === Xm.pointerType;
+             if (!this.touchEnabled && Om) return;
+             if (am.type !== km.b.POINTERMOVE && -1 === this.buttons.indexOf(Xm.button)) return;
+             const nm = Xm.target;
+             if (am.type === km.b.POINTERDOWN) {
+               if (Om && -1 !== this._activePointerId || !Om && -1 !== this._currentActiveButton) return;
+ ... (186 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2200-L2201` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2006-L2007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2006-L2007) · [Before (L2200-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 141. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2203-L2207` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2009-L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2009-L2010) · [Before (L2203-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2203-L2207)

```diff
-         warn(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Um.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Um.plugin = this.lastPlugin.postcssPlugin);
-           let dm = new mm(Hm, Um);
-           return this.messages.push(dm), dm
+         set wheelXMoveRelative(mm) {
+           null === mm && this._wheelXAction !== rm.MoveRelative || (this._wheelXAction = rm.MoveRelative, this._wheelXActionCoordinate = mm)
```

#### 142. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2209-L2210` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2012-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2012-L2013) · [Before (L2209-L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((mm => "warning" === mm.type))
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== rm.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 143. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2212-L2213` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2015-L2016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2015-L2016) · [Before (L2212-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         set wheelYMoveRelative(mm) {
+           null === mm && this._wheelYAction !== rm.MoveRelative || (this._wheelYAction = rm.MoveRelative, this._wheelYActionCoordinate = mm)
```

#### 144. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2215-L2284` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2018-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2018-L2019) · [Before (L2215-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2215-L2284)

```diff
-       }
-       return wH = Hm, Hm.default = Hm, wH
-     }
- 
-     function SU() {
-       if (UU) return HU;
-       UU = 1;
-       let mm = zU();
-       class Hm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
- ... (54 more removed lines; see GitHub link above)
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== rm.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 145. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2286-L2297` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2021-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2021-L2022) · [Before (L2286-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2286-L2297)

```diff
-       };
-       return AU = mm, mm.default = mm, AU
-     }
- 
-     function yU() {
-       if (PU) return BU;
-       PU = 1;
-       let mm = zU(),
-         Hm = gU();
-       class Um extends mm {
-         constructor(mm) {
-           super(mm), this.type = "rule", this.nodes || (this.nodes = [])
+         set wheelZMoveRelative(mm) {
+           null === mm && this._wheelZAction !== rm.MoveRelative || (this._wheelZAction = rm.MoveRelative, this._wheelZActionCoordinate = mm)
```

#### 146. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2299-L2300` → after: `L2024-L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2024-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2024-L2025) · [Before (L2299-L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2299-L2300)

```diff
-         get selectors() {
-           return Hm.comma(this.selector)
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== rm.MoveRelative ? null : this._wheelZActionCoordinate
```

#### 147. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2302-L2305` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2027-L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2027-L2028) · [Before (L2302-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2302-L2305)

```diff
-         set selectors(mm) {
-           let Hm = this.selector ? this.selector.match(/,\s*/) : null,
-             Um = Hm ? Hm[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = mm.join(Um)
+         set wheelXRotateRelative(mm) {
+           null === mm && this._wheelXAction !== rm.RotateRelative || (this._wheelXAction = rm.RotateRelative, this._wheelXActionCoordinate = mm)
```

#### 148. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2307-L2457` → after: `L2030-L2031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2030-L2031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2030-L2031) · [Before (L2307-L2457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2307-L2457)

```diff
-       }
-       return BU = Um, Um.default = Um, mm.registerRule(Um), BU
-     }
- 
-     function EU() {
-       if (FU) return LU;
-       FU = 1;
-       let mm = tU(),
-         Hm = function() {
-           if (mU) return iH;
-           mU = 1;
-           const mm = "'".charCodeAt(0),
-             Hm = '"'.charCodeAt(0),
-             Um = "\\".charCodeAt(0),
-             dm = "/".charCodeAt(0),
-             xm = "\n".charCodeAt(0),
- ... (135 more removed lines; see GitHub link above)
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== rm.RotateRelative ? null : this._wheelXActionCoordinate
```

#### 149. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2459-L2491` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2033-L2034) · [Before (L2459-L2491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2459-L2491)

```diff
-         atrule(mm) {
-           let Hm, Um, xm, Am = new dm;
-           Am.name = mm[1].slice(1), "" === Am.name && this.unnamedAtrule(Am, mm), this.init(Am, mm[2]);
-           let Dm = !1,
-             Bm = !1,
-             Pm = [],
-             Lm = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (Hm = (mm = this.tokenizer.nextToken())[0], "(" === Hm || "[" === Hm ? Lm.push("(" === Hm ? ")" : "]") : "{" === Hm && Lm.length > 0 ? Lm.push("}") : Hm === Lm[Lm.length - 1] && Lm.pop(), 0 === Lm.length) {
-               if (";" === Hm) {
-                 Am.source.end = this.zN(mm[2]), Am.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === Hm) {
-                 Bm = !0;
-                 break
- ... (17 more removed lines; see GitHub link above)
+         set wheelYRotateRelative(mm) {
+           null === mm && this._wheelYAction !== rm.RotateRelative || (this._wheelYAction = rm.RotateRelative, this._wheelYActionCoordinate = mm)
```

#### 150. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2493-L2498` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2036-L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2036-L2037) · [Before (L2493-L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2493-L2498)

```diff
-         checkMissedSemicolon(mm) {
-           let Hm = this.colon(mm);
-           if (!1 === Hm) return;
-           let Um, dm = 0;
-           for (let xm = Hm - 1; xm >= 0 && (Um = mm[xm], "space" === Um[0] || (dm += 1, 2 !== dm)); xm--);
-           throw this.input.error("Missed semicolon", "word" === Um[0] ? Um[3] + 1 : Um[2])
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== rm.RotateRelative ? null : this._wheelYActionCoordinate
```

#### 151. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2500-L2512` → after: `L2039-L2040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2039-L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2039-L2040) · [Before (L2500-L2512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2500-L2512)

```diff
-         colon(mm) {
-           let Hm, Um, dm, xm = 0;
-           for (let [Am, Dm] of mm.entries()) {
-             if (Hm = Dm, Um = Hm[0], "(" === Um && (xm += 1), ")" === Um && (xm -= 1), 0 === xm && ":" === Um) {
-               if (dm) {
-                 if ("word" === dm[0] && "progid" === dm[1]) continue;
-                 return Am
-               }
-               this.doubleColon(Hm)
-             }
-             dm = Hm
-           }
-           return !1
+         set wheelZRotateRelative(mm) {
+           null === mm && this._wheelZAction !== rm.RotateRelative || (this._wheelZAction = rm.RotateRelative, this._wheelZActionCoordinate = mm)
```

#### 152. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2514-L2574` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2042-L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2042-L2043) · [Before (L2514-L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2514-L2574)

```diff
-         comment(mm) {
-           let Hm = new Um;
-           this.init(Hm, mm[2]), Hm.source.end = this.zN(mm[3] || mm[2]), Hm.source.end.offset++;
-           let dm = mm[1].slice(2, -2);
-           if (/^\s*$/.test(dm)) Hm.text = "", Hm.raws.left = dm, Hm.raws.right = "";
-           else {
-             let mm = dm.match(/^(\s*)([^]*\S)(\s*)$/);
-             Hm.text = mm[2], Hm.raws.left = mm[1], Hm.raws.right = mm[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = Hm(this.input)
-         }
-         decl(Hm, Um) {
-           let dm = new mm;
-           this.init(dm, Hm[0][2]);
- ... (45 more removed lines; see GitHub link above)
+         get wheelZRotateRelative() {
+           return this._wheelZAction !== rm.RotateRelative ? null : this._wheelZActionCoordinate
```

#### 153. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2576-L2581` → after: `L2045-L2046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2045-L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2045-L2046) · [Before (L2576-L2581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2576-L2581)

```diff
-         doubleColon(mm) {
-           throw this.input.error("Double colon", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + mm[1].length
-           })
+         set wheelXMoveScene(mm) {
+           null === mm && this._wheelXAction !== rm.MoveScene || (this._wheelXAction = rm.MoveScene, this._wheelXActionCoordinate = mm)
```

#### 154. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2583-L2585` → after: `L2048-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2048-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2048-L2049) · [Before (L2583-L2585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2583-L2585)

```diff
-         emptyRule(mm) {
-           let Hm = new Am;
-           this.init(Hm, mm[2]), Hm.selector = "", Hm.raws.between = "", this.current = Hm
+         get wheelXMoveScene() {
+           return this._wheelXAction !== rm.MoveScene ? null : this._wheelXActionCoordinate
```

#### 155. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2587-L2588` → after: `L2051-L2052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2051-L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2051-L2052) · [Before (L2587-L2588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2587-L2588)

```diff
-         end(mm) {
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zN(mm … [truncated]
+         set wheelYMoveScene(mm) {
+           null === mm && this._wheelYAction !== rm.MoveScene || (this._wheelYAction = rm.MoveScene, this._wheelYActionCoordinate = mm)
```

#### 156. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2590-L2591` → after: `L2054-L2055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2054-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2054-L2055) · [Before (L2590-L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2590-L2591)

```diff
-         endFile() {
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zN(this.tokenizer.positio … [truncated]
+         get wheelYMoveScene() {
+           return this._wheelYAction !== rm.MoveScene ? null : this._wheelYActionCoordinate
```

#### 157. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2593-L2597` → after: `L2057-L2058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2057-L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2057-L2058) · [Before (L2593-L2597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2593-L2597)

```diff
-         freeSemicolon(mm) {
-           if (this.spaces += mm[1], this.current.nodes) {
-             let mm = this.current.nodes[this.current.nodes.length - 1];
-             mm && "rule" === mm.type && !mm.raws.ownSemicolon && (mm.raws.ownSemicolon = this.spaces, this.spaces = "")
-           }
+         set wheelZMoveScene(mm) {
+           null === mm && this._wheelZAction !== rm.MoveScene || (this._wheelZAction = rm.MoveScene, this._wheelZActionCoordinate = mm)
```

#### 158. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2599-L2605` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2060-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2060-L2061) · [Before (L2599-L2605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2599-L2605)

```diff
-         zN(mm) {
-           let Hm = this.input.fromOffset(mm);
-           return {
-             column: Hm.col,
-             line: Hm.line,
-             offset: mm
-           }
+         get wheelZMoveScene() {
+           return this._wheelZAction !== rm.MoveScene ? null : this._wheelZActionCoordinate
```

#### 159. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2607-L2611` → after: `L2063-L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2063-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2063-L2069) · [Before (L2607-L2611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2607-L2611)

```diff
-         init(mm, Hm) {
-           this.current.push(mm), mm.source = {
-             input: this.input,
-             start: this.zN(Hm)
-           }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
+         checkInputs() {
+           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
+           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.Vxm().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const mm = Om.b.Zero();
+           this.camera.getViewMatrix().invertToRef(mm);
+           const xm = Om.n.Zero();
+           Om.n.TransformNormalToRef(this._moveRelative, mm, xm), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(xm), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 160. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2613-L2643` → after: `L2071-L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2071-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2071-L2072) · [Before (L2613-L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2613-L2643)

```diff
-         other(mm) {
-           let Hm = !1,
-             Um = null,
-             dm = !1,
-             xm = null,
-             Am = [],
-             Dm = mm[1].startsWith("--"),
-             Bm = [],
-             Pm = mm;
-           for (; Pm;) {
-             if (Um = Pm[0], Bm.push(Pm), "(" === Um || "[" === Um) xm || (xm = Pm), Am.push("(" === Um ? ")" : "]");
-             else if (Dm && dm && "{" === Um) xm || (xm = Pm), Am.push("}");
-             else if (0 === Am.length) {
-               if (";" === Um) {
-                 if (dm) return void this.decl(Bm, Dm);
-                 break
- ... (15 more removed lines; see GitHub link above)
+         _updateCamera() {
+           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
```

#### 161. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2645-L2649` → after: `L2074-L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2074-L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2074-L2080) · [Before (L2645-L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2645-L2649)

```diff
-         parse() {
-           let mm;
-           for (; !this.tokenizer.endOfFile();) switch (mm = this.tokenizer.nextToken(), mm[0]) {
-             case "space":
-               this.spaces += mm[1];
+         _updateCameraProperty(mm, xm, Qm) {
+           if (0 === mm) return;
+           if (null === xm || null === Qm) return;
+           let am = null;
+           switch (xm) {
+             case rm.MoveRelative:
+               am = this._moveRelative;
```

#### 162. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2651-L2652` → after: `L2082-L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2082-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2082-L2083) · [Before (L2651-L2652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2651-L2652)

```diff
-             case ";":
-               this.freeSemicolon(mm);
+             case rm.RotateRelative:
+               am = this._rotateRelative;
```

#### 163. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2654-L2661` → after: `L2085-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2085-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2085-L2090) · [Before (L2654-L2661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2654-L2661)

```diff
-             case "}":
-               this.end(mm);
-               break;
-             case "comment":
-               this.comment(mm);
-               break;
-             case "at-word":
-               this.atrule(mm);
+             case rm.MoveScene:
+               am = this._moveScene
+           }
+           switch (Qm) {
+             case 0:
+               am.set(mm, 0, 0);
```

#### 164. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2663-L2664` → after: `L2092-L2093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2092-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2092-L2093) · [Before (L2663-L2664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2663-L2664)

```diff
-             case "{":
-               this.emptyRule(mm);
+             case 1:
+               am.set(0, mm, 0);
```

#### 165. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2666-L2667` → after: `L2095-L2096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2095-L2096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2095-L2096) · [Before (L2666-L2667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2666-L2667)

```diff
-             default:
-               this.other(mm)
+             case 2:
+               am.set(0, 0, mm)
```

#### 166. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2671-L2681` → after: `L2099-L2121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2099-L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2099-L2121) · [Before (L2671-L2681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2671-L2681)

```diff
-         precheckMissedSemicolon() {}
-         raw(mm, Hm, Um, dm) {
-           let xm, Am, Bm, Pm, Lm = Um.length,
-             Fm = "",
-             hm = !0;
-           for (let bm = 0; bm < Lm; bm += 1) xm = Um[bm], Am = xm[0], "space" !== Am || bm !== Lm - 1 || dm ? "comment" === Am ? (Pm = Um[bm - 1] ? Um[bm - 1][0] : "empty", Bm = Um[bm + 1] ? Um[bm + 1][0] : "empty", Dm[Pm] || Dm[Bm] || "," === Fm.slice(-1) ? hm = !1 : Fm += xm[1] … [truncated]
-           if (!hm) {
-             let dm = Um.reduce(((mm, Hm) => mm + Hm[1]), "");
-             mm.raws[Hm] = {
-               raw: dm,
-               value: Fm
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fm[Symbol.metadata] ?? null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], (0, am.i)(mm, null, xm, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelXMoveRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelXMoveRelative = xm
+             }
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, Qm, {
+           kind: "setter",
+ ... (7 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2706-L2734` → after: `L2260-L2267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2260-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2260-L2267) · [Before (L2706-L2734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2706-L2734)

```diff
-         stringFrom(mm, Hm) {
-           let Um = "";
-           for (let dm = Hm; dm < mm.length; dm++) Um += mm[dm][1];
-           return mm.splice(Hm, mm.length - Hm), Um
-         }
-         unclosedBlock() {
-           let mm = this.current.source.start;
-           throw this.input.error("Unclosed block", mm.line, mm.column)
-         }
-         unclosedBracket(mm) {
-           throw this.input.error("Unclosed bracket", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + 1
-           })
-         }
- ... (13 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.Vxm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const mm = this.camera.mD().getInputElement();
+               mm && mm.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
```

#### 168. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2736-L2741` → after: `L2269-L2287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2269-L2287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2269-L2287) · [Before (L2736-L2741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2736-L2741)

```diff
-         unnamedAtrule(mm, Hm) {
-           throw this.input.error("At-rule without name", {
-             offset: Hm[2]
-           }, {
-             offset: Hm[2] + Hm[1].length
-           })
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const mm = this.camera,
+             xm = mm.movement.input,
+             Qm = xm.getEntry("touch", "rotate"),
+             am = xm.getEntry("touch", "translate"),
+             Xm = mm._calculateHandednessMultiplier(),
+             nm = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (Qm) {
+             const xm = Qm.sensitivity ?? 1 / this.touchAngularSensibility;
+             mm.cameraRotation.y = this._offsetX * Xm * xm, nm && (mm.cameraRotation.x = -this._offsetY * Xm * xm)
+           }
+           if (!nm && am) {
+             const xm = mm._computeLocalCameraSpeed(),
+               Qm = am.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
+ ... (3 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2744-L2761` → after: `L2337-L2338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2337-L2338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2337-L2338) · [Before (L2744-L2761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2744-L2761)

```diff
-     }
- 
-     function VU() {
-       if (bU) return hU;
-       bU = 1;
-       let mm = zU(),
-         Hm = EU(),
-         Um = CU();
- 
-       function dm(mm, dm) {
-         let xm = new Um(mm, dm),
-           Am = new Hm(xm);
-         try {
-           Am.parse()
-         } catch (Dm) {
-           throw Dm
- ... (2 more removed lines; see GitHub link above)
+       addKeyboard() {
+         return this.add(new Am), this
```

#### 170. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2763-L2806` → after: `L2340-L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2340-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2340-L2342) · [Before (L2763-L2806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2763-L2806)

```diff
-       return hU = dm, dm.default = dm, mm.registerParse(dm), hU
-     }
- 
-     function WU() {
-       if (kU) return aU;
-       kU = 1;
-       let {
-         isClean: mm,
-         my: Hm
-       } = qU(), Um = nU(), dm = vU(), xm = zU(), Am = JU(), Dm = (uU(), eU()), Bm = VU(), Pm = rU();
-       const Lm = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       addMouse() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new om(mm), this.add(this._mouseInput)), this
```

#### 171. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2808-L2812` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2344-L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2344-L2345) · [Before (L2808-L2812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2808-L2812)

```diff
- 
-       function am(mm) {
-         let Hm = !1,
-           Um = Lm[mm.type];
-         return "decl" === mm.type ? Hm = mm.prop.toLowerCase() : "atrule" === mm.type && (Hm = mm.name.toLowerCase()), Hm && mm.append ? [Um, Um + "-" + Hm, 0, Um + "Exit", Um + "Exit-" + Hm] : Hm ? [Um, Um + "-" + Hm, Um + "Exit", Um + "Exit-" + Hm] : mm.append ? [Um, 0, Um + "E … [truncated]
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 172. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2814-L2824` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2347-L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2347-L2348) · [Before (L2814-L2824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2814-L2824)

```diff
- 
-       function km(mm) {
-         let Hm;
-         return Hm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : am(mm), {
-           eventIndex: 0,
-           events: Hm,
-           iterator: 0,
-           node: mm,
-           visitorIndex: 0,
-           visitors: []
-         }
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new dm, this.add(this._mouseWheelInput)), this
```

#### 173. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2826-L2828` → after: `L2350-L2351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2350-L2351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2350-L2351) · [Before (L2826-L2828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2826-L2828)

```diff
- 
-       function Rm(Hm) {
-         return Hm[mm] = !1, Hm.nodes && Hm.nodes.forEach((mm => Rm(mm))), Hm
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 174. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2830-L2871` → after: `L2353-L2376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2353-L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2353-L2376) · [Before (L2830-L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2830-L2871)

```diff
-       let lm = {};
-       class Im {
-         constructor(mm, Um, dm) {
-           let Am;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Um || null === Um || "root" !== Um.type && "document" !== Um.type)
-             if (Um instanceof Im || Um instanceof Dm) Am = Rm(Um.root), Um.map && ("undefined" === typeof dm.map && (dm.map = {}), dm.map.inline || (dm.map.inline = !1), dm.map.prev = Um.map);
-             else {
-               let mm = Bm;
-               dm.syntax && (mm = dm.syntax.parse), dm.parser && (mm = dm.parser), mm.parse && (mm = mm.parse);
-               try {
-                 Am = mm(Um, dm)
-               } catch (Pm) {
-                 this.processed = !0, this.error = Pm
-               }
-               Am && !Am[Hm] && xm.rebuild(Am)
-             }
- ... (26 more removed lines; see GitHub link above)
+       addTouch() {
+         return this.add(new sm), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(Gm = Nm.prototype).addDeviceOrientation ?? (Gm.addDeviceOrientation = (0, Um.h)("FreeCameraInputsManager", "addDeviceOrientation")), (fm = Nm.prototype).addVirtualJoystick ?? (fm.addVirtualJoystick = (0, Um.h)("FreeCameraInputsManager", "addVirtualJoystick")), (hm = Nm.prot … [truncated]
+     var wm = Qm(43796),
+       Im = Qm(43903);
+     let Em = (() => {
+         var mm;
+         let xm, Qm, nm, gm, Ym = bm,
+           cm = [],
+           Km = [],
+           ym = [],
+           em = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2873-L2928` → after: `L2378-L2380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2378-L2380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2378-L2380) · [Before (L2873-L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2873-L2928)

```diff
-           return mm
-         }
-         prepareVisitors() {
-           this.listeners = {};
-           let mm = (mm, Hm, Um) => {
-             this.listeners[Hm] || (this.listeners[Hm] = []), this.listeners[Hm].push([mm, Um])
-           };
-           for (let Hm of this.plugins)
-             if ("object" === typeof Hm)
-               for (let Um in Hm) {
-                 if (!Fm[Um] && /^[A-Z]/.test(Um)) throw new Error(`Unknown event ${Um} in ${Hm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!hm[Um])
-                   if ("object" === typeof Hm[Um])
-                     for (let dm in Hm[Um]) mm(Hm, "*" === dm ? Um : Um + "-" + dm.toLowerCase(), Hm[Um][dm]);
-                   else "function" === typeof Hm[Um] && mm(Hm, Um, Hm[Um])
-               }
- ... (40 more removed lines; see GitHub link above)
+           set angularSensibility(mm) {
+             const xm = this.inputs.attached.mouse;
+             xm && (xm.angularSensibility = mm)
```

#### 176. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2930-L2944` → after: `L2382-L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2382-L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2382-L2384) · [Before (L2930-L2944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2930-L2944)

```diff
-           return this.processed = !0, this.stringify()
-         }
-         runOnRoot(mm) {
-           this.result.lastPlugin = mm;
-           try {
-             if ("object" === typeof mm && mm.Once) {
-               if ("document" === this.result.root.type) {
-                 let Hm = this.result.root.nodes.map((Hm => mm.Once(Hm, this.helpers)));
-                 return bm(Hm[0]) ? Promise.all(Hm) : Hm
-               }
-               return mm.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof mm) return mm(this.result.root, this.result)
-           } catch (Hm) {
-             throw this.handleError(Hm)
+           get keysUp() {
+             const mm = this.inputs.attached.keyboard;
+             return mm ? mm.keysUp : []
```

#### 177. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2946-L2990` → after: `L2386-L2388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2386-L2388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2386-L2388) · [Before (L2946-L2990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2946-L2990)

```diff
-         }
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let mm = this.result.opts,
-             Hm = dm;
-           mm.syntax && (Hm = mm.syntax.stringify), mm.stringifier && (Hm = mm.stringifier), Hm.stringify && (Hm = Hm.stringify);
-           let xm = new Um(Hm, this.result.root, this.result.opts).generate();
-           return this.result.css = xm[0], this.result.map = xm[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let mm of this.plugins) {
- ... (29 more removed lines; see GitHub link above)
+           set keysUp(mm) {
+             const xm = this.inputs.attached.keyboard;
+             xm && (xm.keysUp = mm)
```

#### 178. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2992-L3007` → after: `L2390-L2496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2390-L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2390-L2496) · [Before (L2992-L3007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L2992-L3007)

```diff
-         }
-         visitTick(Hm) {
-           let Um = Hm[Hm.length - 1],
-             {
-               node: dm,
-               visitors: xm
-             } = Um;
-           if ("root" !== dm.type && "document" !== dm.type && !dm.parent) return void Hm.pop();
-           if (xm.length > 0 && Um.visitorIndex < xm.length) {
-             let [mm, Hm] = xm[Um.visitorIndex];
-             Um.visitorIndex += 1, Um.visitorIndex === xm.length && (Um.visitors = [], Um.visitorIndex = 0), this.result.lastPlugin = mm;
-             try {
-               return Hm(dm.toProxy(), this.helpers)
-             } catch (Dm) {
-               throw this.handleError(Dm, dm)
-             }
+           get keysUpward() {
+             const mm = this.inputs.attached.keyboard;
+             return mm ? mm.keysUpward : []
+           }
+           set keysUpward(mm) {
+             const xm = this.inputs.attached.keyboard;
+             xm && (xm.keysUpward = mm)
+           }
+           get keysDown() {
+             const mm = this.inputs.attached.keyboard;
+             return mm ? mm.keysDown : []
+           }
+           set keysDown(mm) {
+             const xm = this.inputs.attached.keyboard;
+             xm && (xm.keysDown = mm)
+           }
+ ... (91 more added lines; see GitHub link above)
```

#### 179. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3009-L3013` → after: `L2498-L2499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2498-L2499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2498-L2499) · [Before (L3009-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3009-L3013)

```diff
-           if (0 !== Um.iterator) {
-             let xm, Am = Um.iterator;
-             for (; xm = dm.nodes[dm.indexes[Am]];)
-               if (dm.indexes[Am] += 1, !xm[mm]) return xm[mm] = !0, void Hm.push(km(xm));
-             Um.iterator = 0, delete dm.indexes[Am]
+           _decideIfNeedsToMove() {
+             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
```

#### 180. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3015-L3019` → after: `L2501-L2502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2501-L2502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2501-L2502) · [Before (L3015-L3019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3015-L3019)

```diff
-           let Am = Um.events;
-           for (; Um.eventIndex < Am.length;) {
-             let Hm = Am[Um.eventIndex];
-             if (Um.eventIndex += 1, 0 === Hm) return void(dm.nodes && dm.nodes.length && (dm[mm] = !0, Um.iterator = dm.getIterator()));
-             if (this.listeners[Hm]) return void(Um.visitors = this.listeners[Hm])
+           _updatePosition() {
+             this.checkCollisions && this.Vxm().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
```

#### 181. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3021` → after: `L2504-L2607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2504-L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2504-L2607) · [Before (L3021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3021)

```diff
-           Hm.pop()
+           dispose() {
+             this.inputs.clear(), super.dispose()
+           }
+           getClassName() {
+             return "FreeCamera"
+           }
+         }, (() => {
+           const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ym[Symbol.metadata] ?? null) : void 0;
+           xm = [(0, Xm.B)()], Qm = [(0, Xm.B)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], (0, am.i)(null, null, xm, {
+             kind: "field",
+             name: "ellipsoid",
+             static: !1,
+             private: !1,
+             access: {
+               has: mm => "ellipsoid" in mm,
+               get: mm => mm.ellipsoid,
+ ... (88 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3023-L3032` → after: `L2609-L2615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2609-L2615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2609-L2615) · [Before (L3023-L3032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3023-L3032)

```diff
-         walkSync(Hm) {
-           Hm[mm] = !0;
-           let Um = am(Hm);
-           for (let dm of Um)
-             if (0 === dm) Hm.nodes && Hm.each((Hm => {
-               Hm[mm] || this.walkSync(Hm)
-             }));
-             else {
-               let mm = this.listeners[dm];
-               if (mm && this.visitSync(mm, Hm.toProxy())) return
+         const cm = (mm, xm) => {
+           if (-1 !== this.thinInstanceIndex) {
+             const Qm = mm._thinInstanceDataStorage.matrixData,
+               Xm = this.thinInstanceIndex << 4;
+             if (Qm && Qm.length > Xm) {
+               const mm = am.l.Matrix[0];
+               am.b.FromArrayToRef(Qm, Xm, mm), am.n.TransformNormalToRef(xm, mm, xm)
```

#### 183. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3035-L3061` → after: `L2625-L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2625-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2625-L2637) · [Before (L3035-L3061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3035-L3061)

```diff
-         warnings() {
-           return this.sync().warnings()
-         }
-         get content() {
-           return this.stringify().content
-         }
-         get css() {
-           return this.stringify().css
-         }
-         get map() {
-           return this.stringify().map
-         }
-         get messages() {
-           return this.sync().messages
-         }
-         get opts() {
- ... (11 more removed lines; see GitHub link above)
+         return Qm.normalize(), Qm
+       }
+       getTextureCoordinates() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.j.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(mm)) return null;
+         const xm = this.pickedMesh.sxm();
+         if (!xm) return null;
+         const Qm = this.pickedMesh.getVerticesData(mm);
+         if (!Qm) return null;
+         let Om = am.m.FromArray(Qm, 2 * xm[3 * this.faceId]),
+           nm = am.m.FromArray(Qm, 2 * xm[3 * this.faceId + 1]),
+           gm = am.m.FromArray(Qm, 2 * xm[3 * this.faceId + 2]);
+         return Om = Om.scale(this.bu), nm = nm.scale(this.bv), gm = gm.scale(1 - this.bu - this.bv), new am.m(Om.x + nm.x + gm.x, Om.y + nm.y + gm.y)
```

#### 184. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3067-L3164` → after: `L2640-L2696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2640-L2696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2640-L2696) · [Before (L3067-L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3067-L3164)

```diff
- 
-     function OU() {
-       if (NU) return IU;
-       NU = 1;
-       let mm = function() {
-           if (lU) return RU;
-           lU = 1;
-           let mm = nU(),
-             Hm = vU(),
-             Um = (uU(), VU());
-           const dm = eU();
-           class xm {
-             constructor(Um, xm, Am) {
-               let Dm;
-               xm = xm.toString(), this.stringified = !1, this._processor = Um, this._css = xm, this._opts = Am, this._map = void 0;
-               let Bm = Hm;
- ... (82 more removed lines; see GitHub link above)
+   },
+   44243: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     let am = !1
+   },
+   44158: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em
+     });
+     var am = Qm(43888),
+       Xm = Qm(43874),
+       Om = Qm(43881);
+     class nm {
+       constructor(mm, xm, Qm) {
+ ... (41 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3166-L3170` → after: `L2698-L2758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2698-L2758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2698-L2758) · [Before (L3166-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3166-L3170)

```diff
-           return Hm
-         }
-         process(Um) {
-           let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           return this.plugins.length || dm.parser || dm.stringifier || dm.syntax ? new Hm(this, Um, dm) : new mm(this, Um, dm)
+           Qm.subtractToRef(xm, this.extendSizeWorld).scaleInPlace(.5), Qm.addToRef(xm, this.centerWorld).scaleInPlace(.5)
+         }
+         Xm.n.FromArrayToRef(mm.m, 0, am[0]), Xm.n.FromArrayToRef(mm.m, 4, am[1]), Xm.n.FromArrayToRef(mm.m, 8, am[2]), this._worldMatrix = mm
+       }
+       isInFrustum(mm) {
+         return nm.IsInFrustum(this.vectorsWorld, mm)
+       }
+       isCompletelyInFrustum(mm) {
+         return nm.IsCompletelyInFrustum(this.vectorsWorld, mm)
+       }
+       intersectsPoint(mm) {
+         const xm = this.minimumWorld,
+           Qm = this.maximumWorld,
+           am = xm.x,
+           Xm = xm.y,
+           nm = xm.z,
+ ... (45 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3172-L3173` → after: `L2760-L2770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2760-L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2760-L2770) · [Before (L3172-L3173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3172-L3173)

```diff
-         use(mm) {
-           return this.plugins = this.plugins.concat(this.normalize([mm])), this
+         return !0
+       }
+       static IsInFrustum(mm, xm) {
+         for (let Qm = 0; Qm < 6; ++Qm) {
+           let am = !0;
+           const Xm = xm[Qm];
+           for (let xm = 0; xm < 8; ++xm)
+             if (Xm.dotCoordinate(mm[xm]) >= 0) {
+               am = !1;
+               break
+             } if (am) return !1
```

#### 187. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3178-L3247` → after: `L2775-L2805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2775-L2805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2775-L2805) · [Before (L3178-L3247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3178-L3247)

```diff
-     const fU = aH(function() {
-       if (KU) return MU;
-       KU = 1;
-       let mm = MH(),
-         Hm = tU(),
-         Um = WU(),
-         dm = zU(),
-         xm = OU(),
-         Am = vU(),
-         Dm = function() {
-           if (pU) return sU;
-           pU = 1;
-           let mm = tU(),
-             Hm = ZU(),
-             Um = oU(),
-             dm = SU(),
- ... (54 more removed lines; see GitHub link above)
+     nm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
+     class gm {
+       constructor(mm, xm, Qm) {
+         this.center = Xm.n.Zero(), this.centerWorld = Xm.n.Zero(), this.minimum = Xm.n.Zero(), this.maximum = Xm.n.Zero(), this.reConstruct(mm, xm, Qm)
+       }
+       reConstruct(mm, xm, Qm) {
+         this.minimum.Dmm(mm), this.maximum.Dmm(xm);
+         const am = Xm.n.Distance(mm, xm);
+         xm.addToRef(mm, this.center).scaleInPlace(.5), this.radius = .5 * am, this._update(Qm || Xm.b.IdentityReadOnly)
+       }
+       scale(mm) {
+         const xm = gm._TmpVector3,
+           Qm = this.maximum.subtractToRef(this.minimum, xm[0]),
+           am = Qm.length();
+         Qm.normalizeFromLength(am);
+         const Xm = am * mm,
+ ... (15 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3249-L3328` → after: `L2807-L2812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2807-L2812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2807-L2812) · [Before (L3249-L3328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3249-L3328)

```diff
-       return Nm.plugin = function(mm, Hm) {
-         let Um, dm = !1;
- 
-         function Am() {
-           console && console.warn && !dm && (dm = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.LANG && {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
- ... (64 more removed lines; see GitHub link above)
+       isInFrustum(mm) {
+         const xm = this.centerWorld,
+           Qm = this.radiusWorld;
+         for (let am = 0; am < 6; am++)
+           if (mm[am].dotCoordinate(xm) <= -Qm) return !1;
+         return !0
```

#### 189. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3330-L3335` → after: `L2814-L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2814-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2814-L2818) · [Before (L3330-L3335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3330-L3335)

```diff
-       return null == Hm || Hm.stylesWithHoverClass.set(mm, dm), dm
-     }
- 
-     function YU() {
-       return {
-         stylesWithHoverClass: new Map
+       isCenterInFrustum(mm) {
+         const xm = this.centerWorld;
+         for (let Qm = 0; Qm < 6; Qm++)
+           if (mm[Qm].dotCoordinate(xm) < 0) return !1;
+         return !0
```

#### 190. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3337-L3478` → after: `L2820-L2832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2820-L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2820-L2832) · [Before (L3337-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3337-L3478)

```diff
-     }
-     const iU = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       md = new WeakSet;
- 
-     function Hd(mm) {
-       if (mm.UNSAFE_allowUnprotectedRebuild) return;
-       const Hm = mm.doc.defaultView;
-       if (Hm && (!md.has(mm.doc) || ! function(mm) {
-           if (!mm || "IFRAME" !== mm.tagName) return !1;
-           if (!("sandbox" in mm)) return !1;
-           const Hm = Array.from(mm.sandbox);
-           return 1 === Hm.length && "allow-same-origin" === Hm[0]
-         }(Hm.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function Ud(mm, Hm, Um, dm) {
- ... (126 more removed lines; see GitHub link above)
+       intersectsPoint(mm) {
+         const xm = Xm.n.DistanceSquared(this.centerWorld, mm);
+         return !(this.radiusWorld * this.radiusWorld < xm)
+       }
+       static Intersects(mm, xm) {
+         const Qm = Xm.n.DistanceSquared(mm.centerWorld, xm.centerWorld),
+           am = mm.radiusWorld + xm.radiusWorld;
+         return !(am * am < Qm)
+       }
+       static CreateFromCenterAndRadius(mm, xm, Qm) {
+         this._TmpVector3[0].Dmm(mm), this._TmpVector3[1].copyFromFloats(0, 0, xm), this._TmpVector3[2].Dmm(mm), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].subtractInPlace(this._TmpVector3[1]);
+         const am = new gm(this._TmpVector3[0], this._TmpVector3[2]);
+         return am._worldMatrix = Qm || Xm.b.Identity(), am
```

#### 191. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3481-L3579` → after: `L2835-L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2835-L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2835-L2852) · [Before (L3481-L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3481-L3579)

```diff
- 
-     function xd(mm, Hm) {
-       const {
-         doc: Um,
-         mirror: dm,
-         skipChild: xm = !1,
-         hackCss: Am = !0,
-         afterAppend: Dm,
-         cache: Bm
-       } = Hm;
-       if (dm.has(mm.id)) {
-         const Hm = dm.getNode(mm.id),
-           Um = dm.getMeta(Hm);
-         if (Fm = mm, (Lm = Um) && Fm && Lm.type === Fm.type && (Lm.type === Pm.Document ? Lm.compatMode === Fm.compatMode : Lm.type === Pm.DocumentType ? Lm.name === Fm.name && Lm.publicId === Fm.publicId && Lm.systemId === Fm.systemId : Lm.type === Pm.Comment || Lm.type === Pm.T … [truncated]
-       }
-       var Lm, Fm;
- ... (83 more removed lines; see GitHub link above)
+     gm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
+     const Ym = {
+         min: 0,
+         max: 0
+       },
+       cm = {
+         min: 0,
+         max: 0
+       },
+       Km = (mm, xm, Qm) => {
+         const am = Xm.n.Dot(xm.centerWorld, mm),
+           Om = Math.abs(Xm.n.Dot(xm.directions[0], mm)) * xm.extendSize.x + Math.abs(Xm.n.Dot(xm.directions[1], mm)) * xm.extendSize.y + Math.abs(Xm.n.Dot(xm.directions[2], mm)) * xm.extendSize.z;
+         Qm.min = am - Om, Qm.max = am + Om
+       },
+       ym = (mm, xm, Qm) => (Km(mm, xm, Ym), Km(mm, Qm, cm), !(Ym.min > cm.max || cm.min > Ym.max));
+     class em {
+ ... (2 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3581-L3584` → after: `L2854-L2855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2854-L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2854-L2855) · [Before (L3581-L3584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3581-L3584)

```diff
-       getId(mm) {
-         var Hm;
-         if (!mm) return -1;
-         return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
+       reConstruct(mm, xm, Qm) {
+         this.boundingBox.reConstruct(mm, xm, Qm), this.boundingSphere.reConstruct(mm, xm, Qm)
```

#### 193. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3586-L3587` → after: `L2857-L2858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2857-L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2857-L2858) · [Before (L3586-L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3586-L3587)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       get minimum() {
+         return this.boundingBox.minimum
```

#### 194. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3589-L3590` → after: `L2860-L2861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2860-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2860-L2861) · [Before (L3589-L3590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3589-L3590)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get maximum() {
+         return this.boundingBox.maximum
```

#### 195. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3592-L3593` → after: `L2863-L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2863-L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2863-L2864) · [Before (L3592-L3593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3592-L3593)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       get isLocked() {
+         return this._isLocked
```

#### 196. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3595-L3597` → after: `L2866-L2867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2866-L2867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2866-L2867) · [Before (L3595-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3595-L3597)

```diff
-       removeNodeFromMap(mm) {
-         const Hm = this.getId(mm);
-         this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       set isLocked(mm) {
+         this._isLocked = mm
```

#### 197. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3599-L3600` → after: `L2869-L2870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2869-L2870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2869-L2870) · [Before (L3599-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3599-L3600)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       update(mm) {
+         this._isLocked || (this.boundingBox._update(mm), this.boundingSphere._update(mm))
```

#### 198. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3602-L3603` → after: `L2872-L2875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2872-L2875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2872-L2875) · [Before (L3602-L3603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3602-L3603)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       centerOn(mm, xm) {
+         const Qm = em._TmpVector3[0].Dmm(mm).subtractInPlace(xm),
+           am = em._TmpVector3[1].Dmm(mm).addInPlace(xm);
+         return this.boundingBox.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this
```

#### 199. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3605-L3607` → after: `L2877-L2880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2877-L2880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2877-L2880) · [Before (L3605-L3607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3605-L3607)

```diff
-       add(mm, Hm) {
-         const Um = Hm.id;
-         this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
+       encapsulate(mm) {
+         const xm = Xm.n.Minimize(this.minimum, mm),
+           Qm = Xm.n.Maximize(this.maximum, mm);
+         return this.reConstruct(xm, Qm, this.boundingBox.getWorldMatrix()), this
```

#### 200. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3609-L3615` → after: `L2882-L2886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2882-L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2882-L2886) · [Before (L3609-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3609-L3615)

```diff
-       replace(mm, Hm) {
-         const Um = this.getNode(mm);
-         if (Um) {
-           const mm = this.nodeMetaMap.get(Um);
-           mm && this.nodeMetaMap.set(Hm, mm)
-         }
-         this.idNodeMap.set(mm, Hm)
+       encapsulateBoundingInfo(mm) {
+         const xm = Xm.l.Matrix[0];
+         this.boundingBox.getWorldMatrix().invertToRef(xm);
+         const Qm = Xm.l.JG[0];
+         return Xm.n.TransformCoordinatesToRef(mm.boundingBox.minimumWorld, xm, Qm), this.encapsulate(Qm), Xm.n.TransformCoordinatesToRef(mm.boundingBox.maximumWorld, xm, Qm), this.encapsulate(Qm), this
```

#### 201. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3617-L3618` → after: `L2888-L2916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2888-L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2888-L2916) · [Before (L3617-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3617-L3618)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       scale(mm) {
+         return this.boundingBox.scale(mm), this.boundingSphere.scale(mm), this
+       }
+       isInFrustum(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if ((2 === xm || 3 === xm) && this.boundingSphere.isCenterInFrustum(mm)) return !0;
+         if (!this.boundingSphere.isInFrustum(mm)) return !1;
+         return !(1 !== xm && 3 !== xm) || this.boundingBox.isInFrustum(mm)
+       }
+       get diagonalLength() {
+         const mm = this.boundingBox;
+         return mm.maximumWorld.subtractToRef(mm.minimumWorld, em._TmpVector3[0]).length()
+       }
+       isCompletelyInFrustum(mm) {
+         return this.boundingBox.isCompletelyInFrustum(mm)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3647-L3649` → after: `L2919-L2926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2919-L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2919-L2926) · [Before (L3647-L3649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3647-L3649)

```diff
-     var kd, Rd = {
-       exports: {}
-     };
+     em._TmpVector3 = (0, am.e)(2, Xm.n.Zero)
+   },
+   43861: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Om
+     });
+     var am = Qm(43796);
+     let Xm = !1;
```

#### 203. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3652-L3682` → after: `L2929-L2945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2929-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2929-L2945) · [Before (L3652-L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3652-L3682)

```diff
-       if (kd) return Rd.exports;
-       kd = 1;
-       var mm = String,
-         Hm = function() {
-           return {
-             isColorSupported: !1,
-             reset: mm,
-             bold: mm,
-             dim: mm,
-             italic: mm,
-             underline: mm,
-             inverse: mm,
-             hidden: mm,
-             strikethrough: mm,
-             black: mm,
-             red: mm,
- ... (15 more removed lines; see GitHub link above)
+       Xm || (Xm = !0, am.d.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, am.d.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, am.d.prototype.createRenderPassId = function(mm) {
+         const xm = ++am.d._RenderPassIdCounter;
+         return this._renderPassNames[xm] = mm ?? "NONAME", xm
+       }, am.d.prototype.releaseRenderPassId = function(mm) {
+         this._renderPassNames[mm] = void 0;
+         for (let xm = 0; xm < this.scenes.length; ++xm) {
+           const Qm = this.scenes[xm];
+           for (let xm = 0; xm < Qm.meshes.length; ++xm) {
+             const am = Qm.meshes[xm];
+             if (am._releaseRenderPassId(mm), am.uxm)
+               for (let xm = 0; xm < am.uxm.length; ++xm) {
+                 am.uxm[xm]._removeDrawWrapper(mm)
+ ... (1 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3684-L3685` → after: `L2947-L2949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2947-L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2947-L2949) · [Before (L3684-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3684-L3685)

```diff
-         };
-       return Rd.exports = Hm(), Rd.exports.createColors = Hm, Rd.exports
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(mm)
+       })
```

#### 205. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3687-L3693` → after: `L2951-L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2951-L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2951-L2957) · [Before (L3687-L3693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3687-L3693)

```diff
-     const Id = bd(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var Nd, sd;
+   },
+   43863: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om
+     });
+     var am = Qm(43745);
+     let Xm = !1;
```
