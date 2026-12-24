# Changed — Bundle Modifications Report (Part 023 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `23 / 87` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (531 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 393. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9114-L9115` → after: `L8494-L8523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8494-L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8494-L8523) · [Before (L9114-L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9114-L9115)

```diff
-       constructor() {
-         this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
+       _handleSurveyResponse(ii, ui) {
+         if (this._disposed) return {
+           surveys: [],
+           context: {
+             isLoaded: !1,
+             error: TP
+           }
+         };
+         const Ui = ui.statusCode;
+         if (200 !== Ui || !ui.json) {
+           const ii = `Surveys API could not be loaded, status: ${Ui}`;
+           return 0 !== Ui ? PS.error(ii) : ui.error || PS.warn(ii), this._lastSurveyRefreshFailedAt = Date.now(), {
+             surveys: [],
+             context: {
+               isLoaded: !1,
+               error: ii
+ ... (14 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9117-L9124` → after: `L8525-L8533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8525-L8533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8525-L8533) · [Before (L9117-L9124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9117-L9124)

```diff
-       setParameters() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
-           lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return this._cachedWrapU = VV, this._cachedWrapV = GV, this._cachedWrapR = FV, this._cachedAnisotropicFilteringLevel = kV, this.samplingMode = iV, this._comparisonFunction = lV, this
+       _registerEventOrActionBasedSurveys(ii) {
+         var ui;
+         const Ui = ii.filter((ii => function(ii) {
+           return !(!ii.start_date || ii.end_date)
+         }(ii) && (uS(ii) || function(ii) {
+           var ui;
+           return !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.actions) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length)
+         }(ii))));
+         null === (ui = this._surveyEventReceiver) || void 0 === ui || ui.replace(Ui)
```

#### 395. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9126-L9127` → after: `L8535-L8536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8535-L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8535-L8536) · [Before (L9126-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9126-L9127)

```diff
-       compareSampler(VV) {
-         return this._cachedWrapU === VV._cachedWrapU && this._cachedWrapV === VV._cachedWrapV && this._cachedWrapR === VV._cachedWrapR && this._cachedAnisotropicFilteringLevel === VV._cachedAnisotropicFilteringLevel && this.samplingMode === VV.samplingMode && this._comparisonFunc … [truncated]
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
```

#### 396. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9129-L9134` → after: `L8538-L8541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8538-L8541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8538-L8541) · [Before (L9129-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9129-L9134)

```diff
-     }! function(VV) {
-       VV[VV.Unknown = 0] = "Unknown", VV[VV.Url = 1] = "Url", VV[VV.Temp = 2] = "Temp", VV[VV.Raw = 3] = "Raw", VV[VV.Dynamic = 4] = "Dynamic", VV[VV.RenderTarget = 5] = "RenderTarget", VV[VV.MultiRenderTarget = 6] = "MultiRenderTarget", VV[VV.Cube = 7] = "Cube", VV[VV.CubeRaw =  … [truncated]
-     }(kV || (kV = {}));
-     class fV extends lV {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       _isSurveyCacheStale() {
+         var ii, ui;
+         const Ui = null === (ii = null !== (ui = this._client) && void 0 !== ui ? ui : this._initialClientState) || void 0 === ii ? void 0 : ii.kv.get(Iu);
+         return nU(Ui) && Date.now() - Ui > 3e5
```

#### 397. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9136-L9137` → after: `L8543-L8544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8543-L8544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8543-L8544) · [Before (L9136-L9137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9136-L9137)

```diff
-       set useMipMaps(VV) {
-         this._useMipMaps = VV
+       _isSurveyRefreshBackingOff() {
+         return nU(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
```

#### 398. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9139-L9140` → after: `L8546-L8556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8546-L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8546-L8556) · [Before (L9139-L9140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9139-L9140)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       markSurveyAsSeen(ii, ui) {
+         var Ui;
+         const ei = {
+           id: ii,
+           current_iteration: null !== (Ui = null == ui ? void 0 : ui.iteration) && void 0 !== Ui ? Ui : null
+         };
+         DS(ei);
+         try {
+           localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
+         } catch (ii) {}
+         this._notifyActiveMatchingSurveyCallbacks()
```

#### 399. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9142-L9143` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8558-L8564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8558-L8564) · [Before (L9142-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9142-L9143)

```diff
-       _setUniqueId(VV) {
-         this._uniqueId = VV
+       _notifySurveyCallbacks(ii) {
+         for (const ui of this._surveyCallbacks) try {
+           if (!ii.isLoaded) return ui([], ii);
+           this.getSurveys(ui)
+         } catch (ii) {
+           PS.error("Error in survey callback", ii)
+         }
```

#### 400. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9145-L9146` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8566-L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8566-L8569) · [Before (L9145-L9146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9145-L9146)

```diff
-       JR() {
-         return this._engine
+       getActiveMatchingSurveys(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!jU(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ii, ui);
+         PS.warn("init was not called")
```

#### 401. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9148-L9149` → after: `L8571-L8586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8571-L8586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8571-L8586) · [Before (L9148-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9148-L9149)

```diff
-       get source() {
-         return this._source
+       onActiveMatchingSurveysChanged(ii) {
+         var ui, Ui;
+         if (this._disposed) return () => {};
+         const ei = {
+           callback: ii,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(ei), this._startActiveMatchingSurveyConditions();
+         const Ri = null === (ui = null !== (Ui = this._client) && void 0 !== Ui ? Ui : this._initialClientState) || void 0 === ui ? void 0 : ui.kv.get(Gu);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Ri && !jU(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(ei, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(ei), () => {
+           var ii;
+           ei.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ii => ii !== ei)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ii = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ii || ii.call(this), t … [truncated]
+         }
```

#### 402. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9151-L9153` → after: `L8588-L8590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8588-L8590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8588-L8590) · [Before (L9151-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9151-L9153)

```diff
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       _startActiveMatchingSurveyConditions() {
+         var ii, ui, Ui;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ii = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ii || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ui = (Ui = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 403. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9155-L9156` → after: `L8592-L8611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8592-L8611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8592-L8611) · [Before (L9155-L9156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9155-L9156)

```diff
-       incrementReferences() {
-         this._references++
+       _notifyActiveMatchingSurveyCallback(ii, ui) {
+         if (this._disposed || !ii.active) return;
+         const Ui = ++ii.revision,
+           ei = ei => {
+             if (!this._disposed && ii.active && Ui === ii.revision) try {
+               const Ui = null != ui ? ui : {
+                   isLoaded: !0
+                 },
+                 Ri = JSON.stringify([ei, Ui]);
+               if (Ri === ii.lastResult) return;
+               ii.lastResult = Ri, ii.callback(ei, Ui)
+             } catch (ii) {
+               PS.error("Error in active matching surveys callback", ii)
+             }
+           };
+         try {
+ ... (4 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9158-L9160` → after: `L8613-L8618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8613-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8613-L8618) · [Before (L9158-L9160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9158-L9160)

```diff
-       updateSize(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, VV, GV, FV), this.width = VV, this.height = GV, this.depth = FV, this.baseWidth = VV, this.baseHeight = GV, this.baseDepth = FV, this._size = VV * GV * FV
+       _getSurveyById(ii) {
+         let ui = null;
+         return this.getSurveys((Ui => {
+           var ei;
+           ui = null !== (ei = Ui.find((ui => ui.id === ii))) && void 0 !== ei ? ei : null
+         })), ui
```

#### 405. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9162-L9215` → after: `L8620-L8628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8620-L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8620-L8628) · [Before (L9162-L9215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9162-L9215)

```diff
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const VV = this.onRebuildCallback(this),
-             GV = GV => {
-               GV._swapAndDie(this, !1), this.isReady = VV.isReady
-             };
-           return void(VV.isAsync ? VV.proxy.then(GV) : GV(VV.proxy))
-         }
-         let VV;
-         switch (this.source) {
-           case 2:
-           case 12:
-           case 14:
-           case 15:
-             break;
-           case 1:
- ... (38 more removed lines; see GitHub link above)
+       _checkSurveyEligibility(ii) {
+         if (jU(this._surveyManager)) return {
+           eligible: !1,
+           reason: TP
+         };
+         const ui = "string" == typeof ii ? this._getSurveyById(ii) : ii;
+         return ui ? this._surveyManager.checkSurveyEligibility(ui) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 406. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9218-L9222` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8631-L8644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8631-L8644) · [Before (L9218-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9218-L9222)

```diff
-       _swapAndDie(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(VV._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), VV._hardwareTexture = this._hardwareTexture, VV._setUniqueId(fV._Counter++), GV && (VV._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const FV = this._engine.getLoadedTexturesCache();
-         let kV = FV.indexOf(this); - 1 !== kV && FV.splice(kV, 1), kV = FV.indexOf(VV), -1 === kV && FV.push(VV)
+       _checkSurveyRenderability(ii) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+         if (jU(this._surveyManager)) return {
+           eligible: !1,
+           reason: TP
+         };
+         const ui = "string" == typeof ii ? this._getSurveyById(ii) : ii;
+         return ui ? this._surveyManager.checkSurveyRenderability(ui) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
```

#### 407. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9224-L9225` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8646-L8655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8646-L8655) · [Before (L9224-L9225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9224-L9225)

```diff
-       dispose() {
-         this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
+       canRenderSurvey(ii) {
+         if (jU(this._surveyManager)) return PS.warn("init was not called"), {
+           visible: !1,
+           disabledReason: TP
+         };
+         const ui = this._checkSurveyRenderability(ii);
+         return {
+           visible: ui.eligible,
+           disabledReason: ui.reason
+         }
```

#### 408. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9227-L9323` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8657-L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8657-L8676) · [Before (L9227-L9323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9227-L9323)

```diff
-     }
-     fV._Counter = 0
-   },
-   43438: (VV, GV, FV) => {
-     function kV(VV) {
-       return 13 === VV || 14 === VV || 15 === VV || 16 === VV || 17 === VV || 18 === VV || 19 === VV
-     }
- 
-     function iV(VV) {
-       return 8 === VV || 9 === VV || 10 === VV || 11 === VV
-     }
- 
-     function lV(VV) {
-       return 0 === VV || 5 === VV || 7 === VV || 11 === VV
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+       canRenderSurveyAsync(ii, ui) {
+         return jU(this._surveyManager) ? (PS.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: TP
+         })) : new Promise((Ui => {
+           this.getSurveys((ui => {
+             var ei;
+             const Ri = null !== (ei = ui.find((ui => ui.id === ii))) && void 0 !== ei ? ei : null;
+             if (Ri) {
+               const ii = this._checkSurveyRenderability(Ri);
+               Ui({
+                 visible: ii.eligible,
+                 disabledReason: ii.reason
+               })
+             } else Ui({
+               visible: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 409. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9325-L9333` → after: `L8678-L8711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8678-L8711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8678-L8711) · [Before (L9325-L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9325-L9333)

```diff
-       dispose() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.effect) {
-           const GV = this.effect;
-           VV ? GV.dispose() : kV.e.SetImmediate((() => {
-             GV.JR().onEndFrameObservable.addOnce((() => {
-               GV.dispose()
-             }))
-           })), this.effect = null
+       renderSurvey(ii, ui, Ui) {
+         var ei;
+         if (!this._configSource.isCapturing()) return;
+         if (jU(this._surveyManager)) return void PS.warn("init was not called");
+         const Ri = "string" == typeof ii ? this._getSurveyById(ii) : ii;
+         if (!(null == Ri ? void 0 : Ri.id)) return void PS.warn("Survey not found");
+         if (!ZS.includes(Ri.type)) return void PS.warn(`Surveys of type ${Ri.type} cannot be rendered in the app`);
+         const Wi = null == uU ? void 0 : uU.querySelector(ui);
+         if (Wi) {
+           if (null === (ei = Ri.appearance) || void 0 === ei ? void 0 : ei.surveyPopupDelaySeconds) {
+             PS.info(`Rendering survey ${Ri.id} with delay of ${Ri.appearance.surveyPopupDelaySeconds} seconds`);
+             const ii = setTimeout((() => {
+               var ui, ei;
+               this._renderTimeouts.delete(ii), !this._disposed && this._configSource.isCapturing() && (PS.info(`Rendering survey ${Ri.id} with delay of ${null===(ui=Ri.appearance)||void 0===ui?void 0:ui.surveyPopupDelaySeconds} seconds`), null === (ei = this._surveyManager) || vo … [truncated]
+             }), 1e3 * Ri.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(ii)
+ ... (18 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9335` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8713) · [Before (L9335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9335)

```diff
-         this.drawContext?.dispose()
+         ui.displayType !== VI ? this._surveyManager.handlePopoverSurvey(Ri, ui) : this.renderSurvey(Ri, ui.selector, ui.properties)
```

#### 411. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9337-L9363` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8715-L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8715-L8716) · [Before (L9337-L9363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9337-L9363)

```diff
-     }
-   },
-   43351: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => XV,
-       h: () => LV,
-       i: () => IV,
-       k: () => dV
-     });
-     var kV = FV(43356),
-       iV = FV(43365),
-       lV = FV(43342),
-       fV = FV(43335),
-       KV = FV(43384),
-       yV = FV(43371);
- 
- ... (11 more removed lines; see GitHub link above)
+       cancelPendingSurvey(ii) {
+         jU(this._surveyManager) ? PS.warn("init was not called") : this._surveyManager.cancelSurvey(ii)
```

#### 412. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9365` → after: `L8718-L8722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8718-L8722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8718-L8722) · [Before (L9365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9365)

```diff
-     }
+       handlePageUnload() {
+         var ii, ui;
+         null === (ii = this._surveyManager) || void 0 === ii || null === (ui = ii.handlePageUnload) || void 0 === ui || ui.call(ii)
+       }
+     };
```

#### 413. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9367-L9394` → after: `L8724-L8737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8724-L8737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8724-L8737) · [Before (L9367-L9394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9367-L9394)

```diff
-     function XV(VV, GV, FV, iV, lV, fV, yV) {
-       let IV, dV;
-       const XV = (0, kV.g)() ? fV?.getHostDocument() : null;
-       IV = "string" === typeof GV ? GV : "string" === typeof GV.vertexSource ? "source:" + GV.vertexSource : "string" === typeof GV.vertexElement ? XV?.getElementById(GV.vertexElement) || GV.vertexElement : GV.vertex || GV, dV = "string" === typeof GV ? GV : "string" === typeof G … [truncated]
-       const LV = [void 0, void 0],
-         jV = () => {
-           if (LV[0] && LV[1]) {
-             const [kV, IV] = LV;
-             (0, KV.f)(VV), (0, KV.k)(kV, VV, ((kV, dV) => {
-               yV && (yV._vertexSourceCodeBeforeMigration = dV), FV && (kV = FV("vertex", kV)), VV.isFragment = !0, (0, KV.k)(IV, VV, ((fV, IV) => {
-                 yV && (yV._fragmentSourceCodeBeforeMigration = IV), FV && (fV = FV("fragment", fV));
-                 const dV = (0, KV.d)(kV, fV, VV);
-                 VV = null;
-                 const XV = function(VV, GV, FV, kV) {
-                   if (FV) {
-                     return {
- ... (12 more removed lines; see GitHub link above)
+     function gP(ii, ui, Ui) {
+       if (jU(ii)) return !1;
+       switch (Ui) {
+         case "exact":
+           return ii === ui;
+         case "contains": {
+           const Ui = ui.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(Ui, "i").test(ii)
+         }
+         case "regex":
+           try {
+             return new RegExp(ui).test(ii)
+           } catch (ii) {
+             return !1
```

#### 414. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9396-L9410` → after: `L8739-L8740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8739-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8739-L8740) · [Before (L9396-L9410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9396-L9410)

```diff
-         };
-       MV(IV, "Vertex", "", (VV => {
-         yV && (yV._rawVertexSourceCode = VV), LV[0] = VV, jV()
-       }), lV), MV(dV, "Fragment", "Pixel", (VV => {
-         yV && (yV._rawFragmentSourceCode = VV), LV[1] = VV, jV()
-       }), lV)
-     }
- 
-     function MV(VV, GV, FV, iV, fV, KV) {
-       if ("undefined" !== typeof HTMLElement && VV instanceof HTMLElement) {
-         return void iV((0, kV.c)(VV))
-       }
-       if ("source:" === VV.substring(0, 7)) return void iV(VV.substring(7));
-       if ("base64:" === VV.substring(0, 7)) {
-         return void iV(window.atob(VV.substring(7)))
+         default:
+           return !1
```

#### 415. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9419-L9426` → after: `L8743-L8779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8743-L8779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8743-L8779) · [Before (L9419-L9426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9419-L9426)

```diff
-     const LV = (VV, GV, FV, kV) => {
-       try {
-         const lV = VV.context ? (0, iV.E)(VV.context) : null;
-         lV && (lV.disableParallelShaderCompile = VV.disableParallelCompilation);
-         const fV = VV.existingPipelineContext || GV(VV.shaderProcessingContext);
-         return fV._name = VV.name, VV.name && lV && (lV.cachedPipelines[VV.name] = fV), FV(fV, VV.vertex, VV.fragment, !!VV.createAsRaw, "", "", VV.rebuildRebind, VV.defines, VV.transformFeedbackVaryings, "", (() => {
-           kV(fV, (() => {
-             VV.onRenderingStateCompiled?.(fV)
+     var rP = class {
+         constructor(ii) {
+           this._instance = ii, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Jv, this._checkStep = (ii, ui) => this._checkStepEvent(ii, ui) && this._checkStepUrl(ii, ui) && this._checkStepElement(ii, ui) && this._checkStepProperties(i … [truncated]
+         }
+         init() {
+           var ii, ui;
+           hU(null === (ii = this._instance) || void 0 === ii ? void 0 : ii._addCaptureHook) || (this._captureHookUnsubscribe = null === (ui = this._instance) || void 0 === ui ? void 0 : ui._addCaptureHook(((ii, ui) => {
+             this.on(ii, ui)
+           })))
+         }
+         dispose() {
+           var ii, ui;
+           null === (ii = this._captureHookUnsubscribe) || void 0 === ii || ii.call(this), this._captureHookUnsubscribe = void 0, null === (ui = this._instance) || void 0 === ui || null === (ui = ui.autocapture) || void 0 === ui || ui.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(ii) {
+           var ui, Ui;
+ ... (21 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9428-L9521` → after: `L8781-L8788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8781-L8788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8781-L8788) · [Before (L9428-L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9428-L9521)

```diff
-         })), fV
-       } catch (lV) {
-         throw fV.e.Error("Error compiling effect"), lV
-       }
-     }
-   },
-   43331: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => yV
-     });
-     var kV = FV(43319),
-       iV = FV(43335),
-       lV = FV(43342),
-       fV = FV(43351),
-       KV = FV(43386);
-     class yV {
- ... (78 more removed lines; see GitHub link above)
+         }
+         _addActionHook(ii) {
+           this.onAction("actionCaptured", (ui => ii(ui)))
+         }
+         _checkAction(ii, ui) {
+           if (null == (null == ui ? void 0 : ui.steps)) return !1;
+           for (const Ui of ui.steps)
+             if (this._checkStep(ii, Ui)) return !0;
```

#### 417. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9524-L9620` → after: `L8791-L8792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8791-L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8791-L8792) · [Before (L9524-L9620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9524-L9620)

```diff
-       }
-       _isReadyInternal() {
-         return !!this._engine.gFV || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
-       }
-       JR() {
-         return this._engine
-       }
-       getPipelineContext() {
-         return this._pipelineContext
-       }
-       getAttributesNames() {
-         return this._attributesNames
-       }
-       getAttributeLocation(VV) {
-         return this._attributes[VV]
-       }
- ... (81 more removed lines; see GitHub link above)
+         onAction(ii, ui) {
+           return this._debugEventEmitter.on(ii, ui)
```

#### 418. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9622-L9637` → after: `L8794-L8799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8794-L8799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8794-L8799) · [Before (L9622-L9637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9622-L9637)

```diff
-       }
-       _rebuildProgram(VV, GV, FV, kV) {
-         this._isReady = !1, this._vertexSourceCodeOverride = VV, this._fragmentSourceCodeOverride = GV, this.onError = (VV, GV) => {
-           kV && kV(GV)
-         }, this.onCompiled = () => {
-           const VV = this.JR().scenes;
-           if (VV)
-             for (let GV = 0; GV < VV.length; GV++) VV[GV].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(FV)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(VV) {
-         if (this._pipelineContext = VV, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let GV = 0; GV < this._attributesNames.length; GV++) {
-             const VV = this._attributesNames[GV];
-             this._attributeLocationByName[VV] = this._attributes[GV]
+         _checkStepUrl(ii, ui) {
+           if (null == ui ? void 0 : ui.url) {
+             var Ui;
+             const ei = null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$current_url;
+             if (!ei || "string" != typeof ei) return !1;
+             if (!gP(ei, ui.url, ui.url_matching || "contains")) return !1
```

#### 419. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9639-L9668` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8801) · [Before (L9639-L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9639-L9668)

```diff
-         this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), yV.AutomaticallyC … [truncated]
-       }
-       _prepareEffect() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const GV = this._pipelineContext;
-         this._isReady = !1;
-         try {
-           const FV = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
-             kV = FV ? null : this.defines,
-             iV = FV ? this._vertexSourceCodeOverride : this._vertexSourceCode,
-             lV = FV ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
-             KV = this._engine;
-           this._pipelineContext = (0, fV.h)({
-             existingPipelineContext: VV ? GV : null,
-             vertex: iV,
-             fragment: lV,
- ... (14 more removed lines; see GitHub link above)
+           return !0
```

#### 420. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9670-L9680` → after: `L8803-L8804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8803-L8804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8803-L8804) · [Before (L9670-L9680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9670-L9680)

```diff
-       }
-       _getShaderCodeAndErrorLine(VV, GV, FV) {
-         const kV = FV ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let iV = null;
-         if (GV && VV) {
-           const lV = GV.match(kV);
-           if (lV && 2 === lV.length) {
-             const GV = parseInt(lV[1]),
-               kV = VV.split("\n", -1);
-             kV.length >= GV && (iV = `Offending line [${GV}] in ${FV?"fragment":"vertex"} code: ${kV[GV-1]}`)
-           }
+         _checkStepElement(ii, ui) {
+           return !!this._checkStepHref(ii, ui) && !!this._checkStepText(ii, ui) && !!this._checkStepSelector(ii, ui)
```

#### 421. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9682-L9718` → after: `L8806-L8841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8806-L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8806-L8841) · [Before (L9682-L9718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9682-L9718)

```diff
-         return [VV, iV]
-       }
-       _processCompilationErrors(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof VV?.stack ? VV.stack : VV?.message ?? String(VV);
-         const FV = this._attributesNames,
-           kV = this._fallbacks;
-         if (iV.e.Error("Unable to compile effect:"), iV.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), iV.e.Error(`Attributes: ${FV.join(" ")}`), iV.e.Error("Defines:\n" + this.defines), yV.LogShaderCodeOnCompilationError) {
-           let VV, GV = null,
-             FV = null;
-           this._pipelineContext?._getVertexShaderCode() && ([VV, GV] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), VV && (iV.e.Error("Vertex code:"), iV.e.Error(VV))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
-         }
-         iV.e.Error("Error: " + this._compilationError);
-         const lV = () => {
-           this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
-             effect: this,
- ... (21 more removed lines; see GitHub link above)
+         _checkStepHref(ii, ui) {
+           var Ui;
+           if (!(null == ui ? void 0 : ui.href)) return !0;
+           const ei = this._getElementsList(ii);
+           if (ei.length > 0) return ei.some((ii => gP(ii.href, ui.href, ui.href_matching || "exact")));
+           const Ri = (null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$elements_chain) || "";
+           return !!Ri && gP(function(ii) {
+             const ui = ii.match(/(?::|")href="(.*?)"/);
+             return ui ? ui[1] : ""
+           }(Ri), ui.href, ui.href_matching || "exact")
+         }
+         _checkStepText(ii, ui) {
+           var Ui;
+           if (!(null == ui ? void 0 : ui.text)) return !0;
+           const ei = this._getElementsList(ii);
+           if (ei.length > 0) return ei.some((ii => gP(ii.text, ui.text, ui.text_matching || "exact") || gP(ii.$el_text, ui.text, ui.text_matching || "exact")));
+ ... (20 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9720-L9721` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8843) · [Before (L9720-L9721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9720-L9721)

```diff
-           let iV = 0;
-           for (const VV of this._samplerList) this._samplers[VV] = iV, iV += 1
+           return !1
```

#### 423. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9723-L9859` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8845-L8847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8845-L8847) · [Before (L9723-L9859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9723-L9859)

```diff
-         this._engine.setTextureArray(this._samplers[VV], this._uniforms[VV], GV, VV)
-       }
-       bindUniformBuffer(VV, GV) {
-         const FV = this._uniformBuffersNames[GV];
-         void 0 === FV || yV._BaseCache[FV] === VV && this._engine._features.useUBOBindingCache || (yV._BaseCache[FV] = VV, this._engine.bindUniformBufferBase(VV, FV, GV))
-       }
-       bindUniformBlock(VV, GV) {
-         this._engine.bindUniformBlock(this._pipelineContext, VV, GV)
-       }
-       setInt(VV, GV) {
-         return this._pipelineContext.setInt(VV, GV), this
-       }
-       setInt2(VV, GV, FV) {
-         return this._pipelineContext.setInt2(VV, GV, FV), this
-       }
-       setInt3(VV, GV, FV, kV) {
- ... (121 more removed lines; see GitHub link above)
+         _getElementsList(ii) {
+           var ui;
+           return null == (null == ii || null === (ui = ii.properties) || void 0 === ui ? void 0 : ui.$elements) ? [] : null == ii ? void 0 : ii.properties.$elements
```

#### 424. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9861-L9915` → after: `L8849-L8856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8849-L8856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8849-L8856) · [Before (L9861-L9915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9861-L9915)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, fV.k)(this._pipelineContext), this._engine._r … [truncated]
-       }
-       static RegisterShader(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         GV && (lV.c.GetShadersStore(kV)[`${VV}PixelShader`] = GV), FV && (lV.c.GetShadersStore(kV)[`${VV}VertexShader`] = FV)
-       }
-       static ResetCache() {
-         yV._BaseCache = {}
-       }
-     }
-     yV.LogShaderCodeOnCompilationError = !0, yV.PersistentMode = !1, yV.AutomaticallyClearCodeCache = !1, yV._UniqueIdSeed = 0, yV._BaseCache = {}, yV.ShadersStore = lV.c.ShadersStore, yV.IncludesShadersStore = lV.c.IncludesShadersStore
-   },
-   43775: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => kV
-     });
- ... (39 more removed lines; see GitHub link above)
+         _checkStepProperties(ii, ui) {
+           return !(null == ui ? void 0 : ui.properties) || 0 === ui.properties.length || WS(ui.properties.reduce(((ii, ui) => {
+             const Ui = OU(ui.value) ? ui.value.map(String) : null != ui.value ? [String(ui.value)] : [];
+             return ii[ui.key] = {
+               values: Ui,
+               operator: ui.operator || "exact"
+             }, ii
+           }), {}), null == ii ? void 0 : ii.properties)
```

#### 425. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9917-L9993` → after: `L8858-L8969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8858-L8969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8858-L8969) · [Before (L9917-L9993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9917-L9993)

```diff
-         return VV
-       }
-     }
-   },
-   43642: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       e: () => qV,
-       g: () => tV
-     });
-     var kV = FV(43331),
-       iV = FV(43467),
-       lV = FV(43493),
-       fV = FV(43623);
-     const KV = new iV.b,
-       yV = new iV.b,
- ... (61 more removed lines; see GitHub link above)
+       },
+       kP = class {
+         constructor(ii, ui) {
+           var Ui, ei;
+           this._pendingActivatedItems = [], this._instance = ii, this._onActivationChanged = ui, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Ui = this._instance) || void 0 === Ui || null = … [truncated]
+         }
+         _shouldPersistArmedActivation(ii) {
+           return !1
+         }
+         _getActivationTimestampsKey() {
+           return null
+         }
+         _writeActivationTimestamps(ii) {}
+         _clearActivationTimestampsStore() {}
+         _doesEventMatchFilter(ii, ui) {
+           return !!ii && WS(ii.propertyFilters, null == ui ? void 0 : ui.properties)
+ ... (96 more added lines; see GitHub link above)
```

#### 426. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9995-L10137` → after: `L8971-L8985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8971-L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8971-L8985) · [Before (L9995-L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9995-L10137)

```diff
-           return GV
-       }
-     }
-     const YV = fV.b,
-       wV = kV.e,
-       oV = YV.prototype._updateMatrixForUniform,
-       OV = kV.e.prototype.setMatrix;
- 
-     function tV() {
-       kV.e.prototype.setMatrix = OV, wV._setMatrixOverride = void 0, YV.prototype._updateMatrixForUniform = oV, YV.prototype._updateMatrixForUniformOverride = void 0
-     }
- 
-     function qV() {
-       wV.prototype._setMatrixOverride = OV, wV.prototype.setMatrix = function(VV, GV) {
-         return this._setMatrixOverride(VV, gV(VV, GV)), this
-       }, YV.prototype._updateMatrixForUniformOverride = oV, YV.prototype._updateMatrixForUniform = function(VV, GV) {
- ... (127 more removed lines; see GitHub link above)
+           if (this._cancelEventToItems.has(ii)) {
+             const Ui = this._getMatchingItems(ii, ui, sI);
+             Ui.length > 0 && (Ri.info("cancel event matched, cancelling items", {
+               event: ii,
+               itemsToCancel: Ui.map((ii => ii.id))
+             }), this._deactivateItems(Ui.map((ii => ii.id))), Ui.forEach((ii => this._cancelPendingItem(ii.id))))
+           }
+           if (!this._eventToItems.has(ii)) return;
+           Ri.info("event name matched", {
+             event: ii,
+             eventPayload: ui,
+             items: this._eventToItems.get(ii)
+           });
+           const mi = this._getMatchingItems(ii, ui, dI);
+           this._activateItems(mi.map((ii => ii.id)))
```

#### 427. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10139-L10140` → after: `L8987-L8988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8987-L8988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8987-L8988) · [Before (L10139-L10140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10139-L10140)

```diff
-         get globalHue() {
-           return this._globalHue
+         onAction(ii) {
+           this._actionToItems.has(ii) && this._activateItems(this._actionToItems.get(ii) || [])
```

#### 428. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10142-L10143` → after: `L8990-L9018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8990-L9018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8990-L9018) · [Before (L10142-L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10142-L10143)

```diff
-         set globalHue(VV) {
-           this._globalHue = VV, this._dirty = !0
+         _activateItems(ii) {
+           var ui, Ui;
+           if (0 === ii.length) return;
+           const ei = !!(null === (ui = this._instance) || void 0 === ui || null === (Ui = ui.get_session_id) || void 0 === Ui ? void 0 : Ui.call(ui)),
+             Ri = [];
+           for (const Wi of ii) ei && this._shouldPersistArmedActivation(Wi) ? this._persistActivation(Wi) && this._recordActivationTimestamp(Wi) : Ri.push(Wi);
+           Ri.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Ri])]), this._getLogger().info("updating activated items", {
+             activatedItems: this.getActivatedIds()
+           }), this._notifyActivationChanged()
+         }
+         _persistActivation(ii) {
+           this._pendingActivatedItems = this._pendingActivatedItems.filter((ui => ui !== ii));
+           const ui = this._getPersistedActivatedIds();
+           return !ui.includes(ii) && (this._setActivatedItems([...ui, ii]), this._stampActivationSession(), !0)
+         }
+         _deactivateItems(ii) {
+ ... (13 more added lines; see GitHub link above)
```

#### 429. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10145-L10146` → after: `L9020-L9032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9020-L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9020-L9032) · [Before (L10145-L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10145-L10146)

```diff
-         get globalDensity() {
-           return this._globalDensity
+         _getRawActivationTimestamps() {
+           var ii;
+           const ui = this._getActivationTimestampsKey();
+           if (!ui) return {};
+           const Ui = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[ui];
+           return Ui && "object" == typeof Ui ? Ui : {}
+         }
+         _recordActivationTimestamp(ii) {
+           if (!this._getActivationTimestampsKey()) return;
+           const ui = this._getRawActivationTimestamps();
+           this._writeActivationTimestamps(sR(sR({}, ui), {}, {
+             [ii]: Date.now()
+           }))
```

#### 430. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10148-L10149` → after: `L9034-L9040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9034-L9040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9034-L9040) · [Before (L10148-L10149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10148-L10149)

```diff
-         set globalDensity(VV) {
-           this._globalDensity = VV, this._dirty = !0
+         _clearActivationTimestamps(ii) {
+           if (!this._getActivationTimestampsKey()) return;
+           const ui = this._getRawActivationTimestamps(),
+             Ui = {};
+           let ei = !1;
+           for (const [Ri, Wi] of Object.entries(ui)) ii.includes(Ri) ? ei = !0 : Ui[Ri] = Wi;
+           ei && (qU(Ui) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Ui))
```

#### 431. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10151-L10152` → after: `L9042-L9043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9042-L9043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9042-L9043) · [Before (L10151-L10152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10151-L10152)

```diff
-         get globalSaturation() {
-           return this._globalSaturation
+         _clearAllActivationTimestamps() {
+           this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
```

#### 432. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10154-L10155` → after: `L9045-L9048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9045-L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9045-L9048) · [Before (L10154-L10155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10154-L10155)

```diff
-         set globalSaturation(VV) {
-           this._globalSaturation = VV, this._dirty = !0
+         getActivationTimestamp(ii) {
+           if (!this._getPersistedActivatedIds().includes(ii)) return;
+           const ui = this._getRawActivationTimestamps()[ii];
+           return nU(ui) ? ui : void 0
```

#### 433. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10157-L10158` → after: `L9050-L9078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9050-L9078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9050-L9078) · [Before (L10157-L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10157-L10158)

```diff
-         get globalExposure() {
-           return this._globalExposure
+         _getRawPersistedActivatedIds() {
+           var ii;
+           const ui = this._getActivatedKey();
+           return (null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[ui]) || []
+         }
+         _getPersistedActivatedIds() {
+           var ii, ui, Ui;
+           const ei = this._getRawPersistedActivatedIds();
+           if (0 === ei.length) return [];
+           const Ri = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[this._getActivatedSessionKey()],
+             Wi = null === (ui = this._instance) || void 0 === ui || null === (Ui = ui.get_session_id) || void 0 === Ui ? void 0 : Ui.call(ui);
+           return Wi && Ri === Wi ? ei : []
+         }
+         _stampActivationSession() {
+           var ii, ui;
+           const Ui = null === (ii = this._instance) || void 0 === ii || null === (ui = ii.get_session_id) || void 0 === ui ? void 0 : ui.call(ii);
+ ... (13 more added lines; see GitHub link above)
```

#### 434. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10160-L10161` → after: `L9080-L9081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9080-L9081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9080-L9081) · [Before (L10160-L10161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10160-L10161)

```diff
-         set globalExposure(VV) {
-           this._globalExposure = VV, this._dirty = !0
+         getActivatedIds() {
+           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ii => !this._isItemPermanentlyIneligible(ii)))
```

#### 435. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10163-L10164` → after: `L9083-L9085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9083-L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9083-L9085) · [Before (L10163-L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10163-L10164)

```diff
-         get highlightsHue() {
-           return this._highlightsHue
+         dispose() {
+           var ii, ui, Ui;
+           null === (ii = this._sessionIdUnsubscribe) || void 0 === ii || ii.call(this), this._sessionIdUnsubscribe = void 0, null === (ui = this._captureHookUnsubscribe) || void 0 === ui || ui.call(this), this._captureHookUnsubscribe = void 0, null === (Ui = this._actionMatcher)  … [truncated]
```

#### 436. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10166-L10167` → after: `L9087-L9088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9087-L9088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9087-L9088) · [Before (L10166-L10167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10166-L10167)

```diff
-         set highlightsHue(VV) {
-           this._highlightsHue = VV, this._dirty = !0
+         reset() {
+           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
```

#### 437. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10169-L10170` → after: `L9090-L9091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9090-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9090-L9091) · [Before (L10169-L10170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10169-L10170)

```diff
-         get highlightsDensity() {
-           return this._highlightsDensity
+         getEventToItemsMap() {
+           return this._eventToItems
```

#### 438. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10172-L10173` → after: `L9093-L9094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9093-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9093-L9094) · [Before (L10172-L10173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10172-L10173)

```diff
-         set highlightsDensity(VV) {
-           this._highlightsDensity = VV, this._dirty = !0
+         _getActionMatcher() {
+           return this._actionMatcher
```

#### 439. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10175-L10176` → after: `L9096-L9099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9096-L9099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9096-L9099) · [Before (L10175-L10176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10175-L10176)

```diff
-         get highlightsSaturation() {
-           return this._highlightsSaturation
+       },
+       jP = class extends kP {
+         constructor(ii, ui) {
+           super(ii, ui)
```

#### 440. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10178-L10179` → after: `L9101-L9102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9101-L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9101-L9102) · [Before (L10178-L10179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10178-L10179)

```diff
-         set highlightsSaturation(VV) {
-           this._highlightsSaturation = VV, this._dirty = !0
+         _getActivatedKey() {
+           return vu
```

#### 441. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10181-L10182` → after: `L9104-L9105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9104-L9105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9104-L9105) · [Before (L10181-L10182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10181-L10182)

```diff
-         get highlightsExposure() {
-           return this._highlightsExposure
+         _getActivatedSessionKey() {
+           return Su
```

#### 442. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10184-L10185` → after: `L9107-L9108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9107-L9108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9107-L9108) · [Before (L10184-L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10184-L10185)

```diff
-         set highlightsExposure(VV) {
-           this._highlightsExposure = VV, this._dirty = !0
+         _getActivationTimestampsKey() {
+           return Pu
```

#### 443. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10187-L10188` → after: `L9110-L9114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9110-L9114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9110-L9114) · [Before (L10187-L10188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10187-L10188)

```diff
-         get midtonesHue() {
-           return this._midtonesHue
+         _writeActivationTimestamps(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
+             $surveys_activated_timestamps: ii
+           })
```

#### 444. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10190-L10191` → after: `L9116-L9118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9116-L9118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9116-L9118) · [Before (L10190-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10190-L10191)

```diff
-         set midtonesHue(VV) {
-           this._midtonesHue = VV, this._dirty = !0
+         _clearActivationTimestampsStore() {
+           var ii;
+           null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii || ii.unregister("$surveys_activated_timestamps")
```

#### 445. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10193-L10194` → after: `L9120-L9127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9120-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9120-L9127) · [Before (L10193-L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10193-L10194)

```diff
-         get midtonesDensity() {
-           return this._midtonesDensity
+         _shouldPersistArmedActivation(ii) {
+           var ui;
+           let Ui;
+           this._getItems((ui => {
+             Ui = ui.find((ui => ui.id === ii))
+           }));
+           const ei = null == Ui || null === (ui = Ui.appearance) || void 0 === ui ? void 0 : ui.surveyPopupDelaySeconds;
+           return nU(ei) && ei > 0
```

#### 446. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10196-L10197` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9129-L9130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9129-L9130) · [Before (L10196-L10197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10196-L10197)

```diff
-         set midtonesDensity(VV) {
-           this._midtonesDensity = VV, this._dirty = !0
+         _getShownEventName() {
+           return qI
```

#### 447. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10199-L10200` → after: `L9132-L9134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9132-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9132-L9134) · [Before (L10199-L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10199-L10200)

```diff
-         get midtonesSaturation() {
-           return this._midtonesSaturation
+         _getItems(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || ui.getSurveys(ii)
```

#### 448. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10202-L10203` → after: `L9136-L9138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9136-L9138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9136-L9138) · [Before (L10202-L10203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10202-L10203)

```diff
-         set midtonesSaturation(VV) {
-           this._midtonesSaturation = VV, this._dirty = !0
+         _cancelPendingItem(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || ui.cancelPendingSurvey(ii)
```

#### 449. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10205-L10206` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9140-L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9140-L9141) · [Before (L10205-L10206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10205-L10206)

```diff
-         get midtonesExposure() {
-           return this._midtonesExposure
+         _getLogger() {
+           return PS
```

#### 450. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10208-L10209` → after: `L9143-L9147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9143-L9147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9143-L9147) · [Before (L10208-L10209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10208-L10209)

```diff
-         set midtonesExposure(VV) {
-           this._midtonesExposure = VV, this._dirty = !0
+         _setActivatedItems(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
+             $surveys_activated: ii
+           })
```

#### 451. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10211-L10212` → after: `L9149-L9153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9149-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9149-L9153) · [Before (L10211-L10212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10211-L10212)

```diff
-         get shadowsHue() {
-           return this._shadowsHue
+         _setActivatedSession(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
+             $surveys_activated_session: ii
+           })
```

#### 452. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10214-L10215` → after: `L9155-L9157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9155-L9157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9155-L9157) · [Before (L10214-L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10214-L10215)

```diff
-         set shadowsHue(VV) {
-           this._shadowsHue = VV, this._dirty = !0
+         _clearActivatedSession() {
+           var ii;
+           null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii || ii.unregister("$surveys_activated_session")
```

#### 453. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10217-L10218` → after: `L9159-L9160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9159-L9160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9159-L9160) · [Before (L10217-L10218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10217-L10218)

```diff
-         get shadowsDensity() {
-           return this._shadowsDensity
+         _isItemPermanentlyIneligible() {
+           return !1
```

#### 454. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10220-L10221` → after: `L9162-L9171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9162-L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9162-L9171) · [Before (L10220-L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10220-L10221)

```diff
-         set shadowsDensity(VV) {
-           this._shadowsDensity = VV, this._dirty = !0
+         _activationOutcome(ii, ui, Ui) {
+           var ei;
+           if (ii === gI && !1 === (null == Ui || null === (ei = Ui.properties) || void 0 === ei ? void 0 : ei.$survey_completed)) return "ignore";
+           let Ri;
+           return this._getItems((ii => {
+             Ri = ii.find((ii => ii.id === ui))
+           })), !Ri || function(ii) {
+             var ui;
+             return uS(ii) && !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.events) || void 0 === ui ? void 0 : ui.repeatedActivation) || "always" === ii.schedule
+           }(Ri) ? ii === qI ? "consume" : "ignore" : ii === qI ? "persist" : ii === hI || ii === gI ? "consume" : "ignore"
```

#### 455. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10223-L10224` → after: `L9173-L9174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9173-L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9173-L9174) · [Before (L10223-L10224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10223-L10224)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         getSurveys() {
+           return this.getActivatedIds()
```

#### 456. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10226-L10227` → after: `L9176-L9177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9176-L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9176-L9177) · [Before (L10226-L10227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10226-L10227)

```diff
-         set shadowsSaturation(VV) {
-           this._shadowsSaturation = VV, this._dirty = !0
+         getEventToSurveys() {
+           return this.getEventToItemsMap()
```

#### 457. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10229-L10230` → after: `L9179-L9182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9179-L9182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9179-L9182) · [Before (L10229-L10230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10229-L10230)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+       },
+       nP = class {
+         constructor(ii) {
+           this._instance = ii
```

#### 458. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10232-L10233` → after: `L9184-L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9184-L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9184-L9192) · [Before (L10232-L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10232-L10233)

```diff
-         set shadowsExposure(VV) {
-           this._shadowsExposure = VV, this._dirty = !0
+         initialize() {}
+         get(ii) {
+           if ("string" == typeof ii) return this._instance.get_property(ii);
+           const ui = {};
+           for (const Ui of ii) {
+             const ii = this._instance.get_property(Ui);
+             hU(ii) || (ui[Ui] = ii)
+           }
+           return ui
```

#### 459. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10235-L10236` → after: `L9194-L9197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9194-L9197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9194-L9197) · [Before (L10235-L10236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10235-L10236)

```diff
-         getClassName() {
-           return "ColorCurves"
+         set(ii, ui) {
+           this._instance.register("string" == typeof ii ? {
+             [ii]: ui
+           } : ii)
```

#### 460. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10238-L10239` → after: `L9199-L9200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9199-L9200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9199-L9200) · [Before (L10238-L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10238-L10239)

```diff
-         _getColorGradingDataToRef(GV, FV, kV, iV, lV) {
-           null != GV && (GV = VV._Clamp(GV, 0, 360), FV = VV._Clamp(FV, -100, 100), kV = VV._Clamp(kV, -100, 100), iV = VV._Clamp(iV, -100, 100), FV = VV._ApplyColorGradingSliderNonlinear(FV), FV *= .5, iV = VV._ApplyColorGradingSliderNonlinear(iV), FV < 0 && (FV *= -1, GV = (GV  … [truncated]
+         remove(ii) {
+           "string" != typeof ii ? ii.forEach((ii => this._instance.unregister(ii))) : this._instance.unregister(ii)
```

#### 461. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10241-L10244` → after: `L9202-L9205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9202-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9202-L9205) · [Before (L10241-L10244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10241-L10244)

```diff
-         static _ApplyColorGradingSliderNonlinear(VV) {
-           VV /= 100;
-           let GV = Math.abs(VV);
-           return GV = Math.pow(GV, 2), VV < 0 && (GV *= -1), GV *= 100, GV
+       },
+       VP = class {
+         constructor(ii) {
+           this._instance = ii
```

#### 462. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10246-L10276` → after: `L9207-L9213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9207-L9213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9207-L9213) · [Before (L10246-L10276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10246-L10276)

```diff
-         static _FromHSBToRef(GV, FV, kV, iV) {
-           let lV = VV._Clamp(GV, 0, 360);
-           const fV = VV._Clamp(FV / 100, 0, 1),
-             KV = VV._Clamp(kV / 100, 0, 1);
-           if (0 === fV) iV.r = KV, iV.g = KV, iV.b = KV;
-           else {
-             lV /= 60;
-             const VV = Math.floor(lV),
-               GV = lV - VV,
-               FV = KV * (1 - fV),
-               kV = KV * (1 - fV * GV),
-               yV = KV * (1 - fV * (1 - GV));
-             switch (VV) {
-               case 0:
-                 iV.r = KV, iV.g = yV, iV.b = FV;
-                 break;
- ... (15 more removed lines; see GitHub link above)
+         get() {
+           const ii = this._instance.config;
+           return {
+             disableSurveys: ii.disable_surveys,
+             cookielessMode: !!ii.cookieless_mode,
+             advancedEnableSurveys: ii.advanced_enable_surveys,
+             requestTimeoutMs: ii.surveys_request_timeout_ms
```

#### 463. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10280-L10281` → after: `L9216-L9217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9216-L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9216-L9217) · [Before (L10280-L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10280-L10281)

```diff
-         static _Clamp(VV, GV, FV) {
-           return Math.min(Math.max(VV, GV), FV)
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
```

#### 464. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10283-L10359` → after: `L9219-L9629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9219-L9629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9219-L9629) · [Before (L10283-L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10283-L10359)

```diff
-         clone() {
-           return OV.b.Clone((() => new VV), this)
-         }
-         serialize() {
-           return OV.b.Serialize(this)
-         }
-         _bind(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
-         }
-       }, (() => {
-         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         GV = [(0, iV.B)()], FV = [(0, iV.B)()], lV = [(0, iV.B)()], KV = [(0, iV.B)()], yV = [(0, iV.B)()], IV = [(0, iV.B)()], dV = [(0, iV.B)()], XV = [(0, iV.B)()], MV = [(0, iV.B)()], LV = [(0, iV.B)()], jV = [(0, iV.B)()], RV = [(0, iV.B)()], (0, kV.k)(null, null, GV, {
-           kind: "field",
- ... (61 more removed lines; see GitHub link above)
+         isCapturing() {
+           return this._instance.is_capturing()
+         }
+         getExtensions() {
+           const ii = null == IU ? void 0 : IU.__PosthogExtensions__;
+           if (!ii) return;
+           const {
+             generateSurveys: ui,
+             loadExternalDependency: Ui
+           } = ii;
+           return {
+             generateSurveys: ui ? ii => ui(this._instance, ii) : void 0,
+             loadExternalDependency: Ui ? ii => Ui(this._instance, "surveys", ii) : void 0
+           }
+         }
+         createEventReceiver(ii) {
+ ... (395 more added lines; see GitHub link above)
```

#### 465. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10361-L10372` → after: `L9631-L9645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9631-L9645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9631-L9645) · [Before (L10361-L10372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10361-L10372)

```diff
-           metadata: fV
-         }, cV, pV), (0, kV.k)(null, null, IV, {
-           kind: "field",
-           name: "_highlightsDensity",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_highlightsDensity" in VV,
-             get: VV => VV._highlightsDensity,
-             set: (VV, GV) => {
-               VV._highlightsDensity = GV
-             }
+           Pi = ii => {
+             var ui, Ui;
+             const Ri = null !== (ui = ii.json) && void 0 !== ui ? ui : {},
+               Wi = 200 !== ii.statusCode;
+             if (this._requestInFlight = !1, Gi !== this._requestGeneration) return void Si();
+             if (this._trackStatusZeroReachability(ii.statusCode), Wi || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), ei.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(vi, "skipped");
+             this._flagsLoadedFromRemote = !Wi;
+             const li = [];
+             ii.error ? li.push(ii.error instanceof Error && "AbortError" === ii.error.name ? "timeout" : ii.error instanceof Error ? FP : "unknown_error") : 200 !== ii.statusCode && li.push(`api_error_${ii.statusCode}`), Ri.errorsWhileComputingFlags && li.push("errors_while_compu … [truncated]
+             const Pi = !!(null === (Ui = Ri.quotaLimited) || void 0 === Ui ? void 0 : Ui.includes("feature_flags"));
+             Pi && li.push("quota_limited"), this._set({
+               [Ii]: li
+             }), Pi ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : ei.disable_flags || this._receivedFeatureFlags … [truncated]
+               partialResponse: mi
+             }), this._settleReloads(vi, ei.disable_flags ? "skipped" : li.length || !Ri.flags && !Ri.featureFlags ? "error" : "loaded"), Si()
```

#### 466. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10374-L10384` → after: `L9647-L9669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9647-L9669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9647-L9669) · [Before (L10374-L10384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10374-L10384)

```diff
-           metadata: fV
-         }, aV, BV), (0, kV.k)(null, null, dV, {
-           kind: "field",
-           name: "_highlightsSaturation",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_highlightsSaturation" in VV,
-             get: VV => VV._highlightsSaturation,
-             set: (VV, GV) => {
-               VV._highlightsSaturation = GV
+           Di = ii => {
+             this._requestInFlight = !1, Gi === this._requestGeneration ? (this._set({
+               [Ii]: [FP]
+             }), this._logger.error("Feature flag request failed", ii), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(vi, "error"), Si()) : Si()
+           };
+         let Xi = null !== (ui = this._config.requestMaxRetries) && void 0 !== ui ? ui : 1;
+         const Qi = () => Xi > 0 && Gi === this._requestGeneration,
+           zi = () => {
+             if (Gi !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(vi, "skipped"), void Si();
+             try {
+               Ui.sendRequest(li, {
+                 target: "flags",
+                 method: "POST",
+                 body: ei,
+                 compression: this._config.compression,
+                 sentAt: "body",
+ ... (7 more added lines; see GitHub link above)
```

#### 467. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10386-L10478` → after: `L9671-L9681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9671-L9681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9671-L9681) · [Before (L10386-L10478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10386-L10478)

```diff
-           },
-           metadata: fV
-         }, mV, DV), (0, kV.k)(null, null, XV, {
-           kind: "field",
-           name: "_highlightsExposure",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_highlightsExposure" in VV,
-             get: VV => VV._highlightsExposure,
-             set: (VV, GV) => {
-               VV._highlightsExposure = GV
-             }
-           },
-           metadata: fV
-         }, CV, UV), (0, kV.k)(null, null, MV, {
- ... (77 more removed lines; see GitHub link above)
+           };
+         zi()
+       }
+       _hasStatusZeroCircuitBreakerTripped() {
+         return yG(this._consecutiveStatusZeroFailures, 3)
+       }
+       _trackStatusZeroReachability(ii) {
+         this._consecutiveStatusZeroFailures = KG(ii, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
+       }
+       getFeatureFlag(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
```

#### 468. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10480-L10620` → after: `L9683-L9797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9683-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9683-L9797) · [Before (L10480-L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10480-L10620)

```diff
-         let GV, FV, IV, LV, jV, RV, gV, tV, aV, BV, mV, DV, CV, UV, JV, EV, uV, rV, ZV, WV, vV, SV, PV, HV, nV, xV, sV, NV, zV = [],
-           bV = [],
-           hV = [],
-           QV = [],
-           VG = [],
-           GG = [],
-           FG = [],
-           kG = [],
-           iG = [],
-           lG = [],
-           fG = [],
-           KG = [],
-           yG = [],
-           IG = [],
-           dG = [],
-           XG = [],
- ... (125 more removed lines; see GitHub link above)
+         if (ui.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ii + KP);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const ei = this.getFeatureFlagResult(ii, ui);
+         return null !== (Ui = null == ei ? void 0 : ei.variant) && void 0 !== Ui ? Ui : null == ei ? void 0 : ei.enabled
+       }
+       getFeatureFlagDetails(ii) {
+         return this.getFlagsWithDetails()[ii]
+       }
+       getFeatureFlagPayload(ii) {
+         const ui = this.getFeatureFlagResult(ii, {
+           send_event: !1
+         });
+         return null == ui ? void 0 : ui.payload
+       }
+       getFeatureFlagResult(ii) {
+ ... (99 more added lines; see GitHub link above)
```

#### 469. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10622-L10623` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9799-L9802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9799-L9802) · [Before (L10622-L10623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10622-L10623)

```diff
-           set vignetteCentreY(VV) {
-             this.vignetteCenterY = VV
+           try {
+             ui(li)
+           } catch (ii) {
+             Ui._logger.error("Remote config feature flag callback failed", ii)
```

#### 470. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10625-L10626` → after: `L9804-L9867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9804-L9867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9804-L9867) · [Before (L10625-L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10625-L10626)

```diff
-           get vignetteCentreX() {
-             return this.vignetteCenterX
+         }))()
+       }
+       isFeatureEnabled(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (ui.fresh && !this._flagsLoadedFromRemote) return ui.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ii + KP), ui.defaultValue;
+         const Ui = this.getFeatureFlag(ii, ui);
+         return hU(Ui) ? ui.defaultValue : !!Ui
+       }
+       addFeatureFlagsHandler(ii) {
+         this.featureFlagEventHandlers.push(ii)
+       }
+       removeFeatureFlagsHandler(ii) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ui => ui !== ii))
+       }
+       receivedFeatureFlags(ii, ui, Ui) {
+ ... (48 more added lines; see GitHub link above)
```

#### 471. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10628-L10629` → after: `L9869-L9948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9869-L9948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9869-L9948) · [Before (L10628-L10629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10628-L10629)

```diff
-           set vignetteCentreX(VV) {
-             this.vignetteCenterX = VV
+           let di = Zi,
+             si = Xi,
+             Oi = Ii;
+           if (null == Ri ? void 0 : Ri.partialResponse) {
+             const ii = Object.keys(di),
+               Ri = si || {};
+             di = sR(sR({}, ui), di), si = sR(sR({}, Ui), Ri), ii.forEach((ii => {
+               ii in Ri || null == si || delete si[ii]
+             })), Oi = sR(sR({}, ei), Oi)
+           } else if (ii.errorsWhileComputingFlags)
+             if (Ii) {
+               const ii = new Set(Object.keys(Ii).filter((ii => {
+                 var ui;
+                 return !(null === (ui = Ii[ii]) || void 0 === ui ? void 0 : ui.failed)
+               })));
+               di = sR(sR({}, ui), Object.fromEntries(Object.entries(di).filter((ui => {
+ ... (64 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10631-L10632` → after: `L9950-L9969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9950-L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9950-L9969) · [Before (L10631-L10632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10631-L10632)

```diff
-           get vignetteBlendMode() {
-             return this._vignetteBlendMode
+           if (ii && "object" == typeof ii) return this._set({
+             [di]: ii
+           }), this._fireFeatureFlagsCallbacks(), void yP.info("Flag overrides set", {
+             flags: ii
+           });
+           this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
+             overrideOptions: ii
+           })
+         } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
+       }
+       onFeatureFlags(ii) {
+         if (this.addFeatureFlagsHandler(ii), this._hasLoadedFlags) {
+           const {
+             flags: ui,
+             flagVariants: Ui
+           } = this._prepareFeatureFlagsForCallbacks();
+ ... (4 more added lines; see GitHub link above)
```

#### 473. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10634-L10635` → after: `L9971-L10029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9971-L10029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9971-L10029) · [Before (L10634-L10635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10634-L10635)

```diff
-           set vignetteBlendMode(VV) {
-             this._vignetteBlendMode !== VV && (this._vignetteBlendMode = VV, this._updateParameters())
+         }
+         return () => this.removeFeatureFlagsHandler(ii)
+       }
+       updateEarlyAccessFeatureEnrollment(ii, ui, Ui) {
+         var ei;
+         const Ri = (this._prop("$early_access_features") || []).find((ui => ui.flagKey === ii)),
+           Wi = {
+             [`$feature_enrollment/${ii}`]: ui
+           },
+           mi = {
+             $feature_flag: ii,
+             $feature_enrollment: ui,
+             $set: Wi
+           };
+         Ri && (mi.$early_access_feature_name = Ri.name), Ui && (mi.$feature_enrollment_stage = Ui);
+         const Gi = sR(sR({}, this.getFlagVariants()), {}, {
+ ... (43 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10637-L10638` → after: `L10031-L10034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10031-L10034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10031-L10034) · [Before (L10637-L10638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10637-L10638)

```diff
-           get vignetteEnabled() {
-             return this._vignetteEnabled
+           try {
+             ii(Wi)
+           } catch (ii) {
+             Ui._logger.error("Early access feature callback failed", ii)
```

#### 475. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10640-L10641` → after: `L10036-L10058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10036-L10058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10036-L10058) · [Before (L10640-L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10640-L10641)

```diff
-           set vignetteEnabled(VV) {
-             this._vignetteEnabled !== VV && (this._vignetteEnabled = VV, this._updateParameters())
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const ii = this.getFlags(),
+           ui = this.getFlagVariants();
+         return {
+           flags: ii.filter((ii => ui[ii])),
+           flagVariants: Object.keys(ui).filter((ii => ui[ii])).reduce(((ii, Ui) => (ii[Ui] = ui[Ui], ii)), {})
+         }
+       }
+       _fireFeatureFlagsCallbacks(ii) {
+         this._rebuildEventProperties();
+         const {
+           flags: ui,
+           flagVariants: Ui
+         } = this._prepareFeatureFlagsForCallbacks();
+ ... (7 more added lines; see GitHub link above)
```

#### 476. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10643-L10644` → after: `L10060-L10231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10060-L10231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10060-L10231) · [Before (L10643-L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10643-L10644)

```diff
-           get ditheringEnabled() {
-             return this._ditheringEnabled
+         }))
+       }
+       setPersonPropertiesForFlags(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._setPersonPropertiesForFlags(ii, ui)
+       }
+       _setPersonPropertiesForFlags(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const Ui = this._prop("$stored_person_properties") || {},
+           ei = (null == ii ? void 0 : ii.$set) || ((null == ii ? void 0 : ii.$set_once) ? {} : ii),
+           Ri = null == ii ? void 0 : ii.$set_once,
+           Wi = {};
+         if (Ri)
+           for (const mi in Ri)({}).hasOwnProperty.call(Ri, mi) && (mi in Ui || (Wi[mi] = Ri[mi]));
+         this._set({
+           [Xi]: sR(sR(sR({}, Ui), Wi), ei)
+ ... (156 more added lines; see GitHub link above)
```

#### 477. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10646-L10647` → after: `L10233-L10251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10233-L10251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10233-L10251) · [Before (L10646-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10646-L10647)

```diff
-           set ditheringEnabled(VV) {
-             this._ditheringEnabled !== VV && (this._ditheringEnabled = VV, this._updateParameters())
+         })
+       }
+       constructor(ii, ui) {
+         var Ui;
+         this._configSource = ii, this._getSdkContext = ui, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = om("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var ii, ui;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ii = this._core) || void 0 === ii || ii.onReconnect(), null === (ui = this._consoleCore) || void 0 === ui || ui.onReconnect())
+         }, this._isLogsEnabled = !!(null === (Ui = ii.get()) || void 0 === Ui ? void 0 : Ui.captureConsoleLogs)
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

#### 478. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10649-L10650` → after: `L10253-L10754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10253-L10754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10253-L10754) · [Before (L10649-L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10649-L10650)

```diff
-           get ditheringIntensity() {
-             return this._ditheringIntensity
+           this._window && (pm(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
+         }
+       }
+       _buildCore(ii, ui, Ui, ei) {
+         this._listenForReconnect();
+         const Ri = RD(this._configSource.get(), Ui);
+         return [new Hm(this._createHost(ii, ui), Ri, this._coreLogger, (() => this._getSdkContext()), (ii => ii()), void 0, ei), Ri]
+       }
+       _getCore() {
+         const ii = this._configSource.get();
+         var ui;
+         return this._core && this._resolvedFrom === ii || (null === (ui = this._core) || void 0 === ui || ui.reset(), this._resolvedFrom = ii, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ii => {
+           this._queue = ii
+         }))), this._core
+       }
+       _getConsoleCore() {
+ ... (486 more added lines; see GitHub link above)
```

#### 479. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10652-L10653` → after: `L10756-L10757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10756-L10757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10756-L10757) · [Before (L10652-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10652-L10653)

```diff
-           set ditheringIntensity(VV) {
-             this._ditheringIntensity !== VV && (this._ditheringIntensity = VV, this._updateParameters())
+           updateConfig(ii, ui) {
+             this._mutableConfigSource.update(ii, ui), this._onConfigUpdated()
```

#### 480. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10655-L10656` → after: `L10759-L10764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10759-L10764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10759-L10764) · [Before (L10655-L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10655-L10656)

```diff
-           get skipFinalColorClamp() {
-             return this._skipFinalColorClamp
+         }
+       },
+       nD = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 481. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10658-L10659` → after: `L10766-L10767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10766-L10767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10766-L10767) · [Before (L10658-L10659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10658-L10659)

```diff
-           set skipFinalColorClamp(VV) {
-             this._skipFinalColorClamp !== VV && (this._skipFinalColorClamp = VV, this._updateParameters())
+           get _persistence() {
+             return this._instance.persistence
```

#### 482. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10661-L10662` → after: `L10769-L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10769-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10769-L10791) · [Before (L10661-L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10661-L10662)

```diff
-           get applyByPostProcess() {
-             return this._applyByPostProcess
+           get started() {
+             var ii;
+             return !!(null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii ? void 0 : ii.isStarted)
+           }
+           get status() {
+             var ii, ui;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ii = null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui ? void 0 : ui.status) && void 0 !== ii ? ii : this._recordingSta … [truncated]
+           }
+           constructor(ii) {
+             if (this._instance = ii, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = SP, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
+                 var ii, ui;
+                 if (!(null == uU ? void 0 : uU.visibilityState) || "visible" === uU.visibilityState) return !0;
+                 const Ui = null == Lu || null === (ii = Lu.performance) || void 0 === ii || null === (ui = ii.getEntriesByType) || void 0 === ui ? void 0 : ui.call(ii, "visibility-state");
+                 return !(null == Ui ? void 0 : Ui.length) || Ui.some((ii => "visible" === ii.name))
+               })(), this._onVisibilityChange = () => {
+                 var ii, ui;
+ ... (7 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10664-L10665` → after: `L10793-L10798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10793-L10798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10793-L10798) · [Before (L10664-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10664-L10665)

```diff
-           set applyByPostProcess(VV) {
-             this._applyByPostProcess !== VV && (this._applyByPostProcess = VV, this._updateParameters())
+           dispose() {
+             let {
+               discardBufferedEvents: ii = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var ui;
+             this._sessionRecordingDisposed = !0, null == uU || null === (ui = uU.removeEventListener) || void 0 === ui || ui.call(uU, "visibilitychange", this._onVisibilityChange), ii ? this._discardRecording(!0) : this.stopRecording()
```

#### 484. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10667-L10707` → after: `L10800-L10826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10800-L10826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10800-L10826) · [Before (L10667-L10707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10667-L10707)

```diff
-           get isEnabled() {
-             return this._isEnabled
-           }
-           set isEnabled(VV) {
-             this._isEnabled !== VV && (this._isEnabled = VV, this._updateParameters())
-           }
-           _updateParameters() {
-             this.onUpdateParameters.notifyObservers(this)
-           }
-           getClassName() {
-             return "ImageProcessingConfiguration"
-           }
-           prepareDefines(GV) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return GV.WHITEBALANCE = !1, GV.VIGNETTE = !1, GV.TONEMAPPING = 0, GV.CONTRAST = !1, GV.EXPOSURE = !1, GV.COLORCURVES = !1, GV.COLORGRADING = !1, GV. … [truncated]
-             if (GV.WHITEBALANCE = this._whiteBalanceEnabled, GV.VIGNETTE = this.vignetteEnabled, GV.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === VV._VIGNETTEMODE_MULTIPLY, GV.VIGNETTEBLENDMODEOPAQUE = !GV.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case VV.TONEMAPPING_KHR_PBR_NEUTRAL:
- ... (25 more removed lines; see GitHub link above)
+           get _isRecordingEnabled() {
+             var ii;
+             const ui = !!(null === (ii = this._instance.get_property("$session_recording_remote_config")) || void 0 === ii ? void 0 : ii.enabled),
+               Ui = !this._config.disable_session_recording,
+               ei = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return Lu && ui && Ui && !ei
+           }
+           startIfEnabledOrStop(ii) {
+             var ui;
+             if (this._sessionRecordingDisposed) return;
+             if (this._isRecordingEnabled && (null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui ? void 0 : ui.isStarted)) return;
+             const Ui = !hU(Object.assign) && !hU(Array.from);
+             this._isRecordingEnabled && Ui ? (this._lazyLoadAndStart(ii), DP.info("starting")) : (this._recordingStatus = SP, this.stopRecording())
+           }
+           _lazyLoadAndStart(ii) {
+             var ui, Ui;
+ ... (11 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10710-L10713` → after: `L10888-L10958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10888-L10958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10888-L10958) · [Before (L10710-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10710-L10713)

```diff
-             if (VV.setFloat("exposureLinear", this.exposure), VV.setFloat("contrast", this.contrast), this.colorGradingTexture) {
-               VV.setTexture("txColorTransform", this.colorGradingTexture);
-               const GV = this.colorGradingTexture.getSize().height;
-               VV.setFloat4("colorTransformSettings", (GV - 1) / GV, .5 / GV, GV, this.colorGradingTexture.level)
+           }
+           onRemoteConfig(ii) {
+             const ui = ii.ok ? ii.config : void 0;
+             return ui && "sessionRecording" in ui ? !1 === ui.sessionRecording ? (this._persistRemoteConfig(ui), void this._discardRecording()) : (this._persistRemoteConfig(ui), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingSt … [truncated]
+               [Hu]: !0
+             }), DP.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
+           }
+           log(ii) {
+             let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
+             var Ui;
+             (null === (Ui = this._lazyLoadedSessionRecording) || void 0 === Ui ? void 0 : Ui.log) ? this._lazyLoadedSessionRecording.log(ii, ui): DP.warn("log called before recorder was ready")
+           }
+           get _scriptName() {
+             var ii, ui;
+             const Ui = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.get_property(Mi);
+             return (null == Ui || null === (ui = Ui.scriptConfig) || void 0 === ui ? void 0 : ui.script) || "lazy-recorder"
+ ... (55 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10716-L10934` → after: `L10964-L11044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10964-L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10964-L11044) · [Before (L10716-L10934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10716-L10934)

```diff
-           clone() {
-             return OV.b.Clone((() => new VV), this)
-           }
-           serialize() {
-             return OV.b.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const lV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           GV = [(0, iV.g)()], FV = [(0, iV.B)()], IV = [(0, iV.v)("colorGradingTexture")], LV = [(0, iV.B)()], jV = [(0, iV.B)()], RV = [(0, iV.B)()], gV = [(0, iV.B)()], tV = [(0, iV.B)()], aV = [(0, iV.B)()], BV = [(0, iV.B)()], mV = [(0, iV.B)()], DV = [(0, iV.B)()], CV = [(0, … [truncated]
-             kind: "field",
- ... (203 more removed lines; see GitHub link above)
+           tryAddCustomEvent(ii, ui) {
+             var Ui;
+             return !!(null === (Ui = this._lazyLoadedSessionRecording) || void 0 === Ui ? void 0 : Ui.tryAddCustomEvent(ii, ui))
+           }
+           flushBeforeIdentityReset() {
+             var ii, ui;
+             null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii || null === (ui = ii.flushBeforeIdentityReset) || void 0 === ui || ui.call(ii)
+           }
+         }
+       },
+       VD = {
+         autocapture: class extends CS {
+           constructor(ii) {
+             super(new iP(ii)), this.instance = ii
+           }
+         },
+ ... (65 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10936-L10947` → after: `L11046-L11064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11046-L11064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11046-L11064) · [Before (L10936-L10947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10936-L10947)

```diff
-             },
-             metadata: lV
-           }, cG, pG), (0, kV.k)(null, null, uV, {
-             kind: "field",
-             name: "vignetteWeight",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "vignetteWeight" in VV,
-               get: VV => VV.vignetteWeight,
-               set: (VV, GV) => {
-                 VV.vignetteWeight = GV
+               this._lastLocation = Ui
+             } catch (ui) {
+               cm.error(`Error capturing ${ii} pageview`, ui)
+             }
+           }
+           _isUrlChanging(ii) {
+             var ui, Ui;
+             return !(jU(ii) || !Lu) && (null === (ui = oG(String(ii))) || void 0 === ui ? void 0 : ui.href) !== (null === (Ui = Lu.location) || void 0 === Ui ? void 0 : Ui.href)
+           }
+           _flushPendingPageview() {
+             const ii = this._pendingPageview;
+             if (ii) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 ii()
+               } catch (ii) {
+ ... (3 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10949-L11518` → after: `L11066-L11067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11066-L11067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11066-L11067) · [Before (L10949-L11518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10949-L11518)

```diff
-             },
-             metadata: lV
-           }, aG, BG), (0, kV.k)(null, null, rV, {
-             kind: "field",
-             name: "vignetteColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "vignetteColor" in VV,
-               get: VV => VV.vignetteColor,
-               set: (VV, GV) => {
-                 VV.vignetteColor = GV
-               }
-             },
-             metadata: lV
-           }, mG, DG), (0, kV.k)(null, null, ZV, {
- ... (554 more removed lines; see GitHub link above)
+               this._lastLocation = this._getCurrentLocation()
+             }
```

#### 489. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11520-L11529` → after: `L11069-L11076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11069-L11076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11069-L11076) · [Before (L11520-L11529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11520-L11529)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(GV) {
-           this.fillMode = GV ? VV.WireFrameFillMode : VV.TriangleFillMode
-         }
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case VV.PointFillMode:
-             case VV.PointListDrawMode:
-               return !0
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const ii = () => {
+               this._capturePageview("popstate")
+             };
+             pm(Lu, "popstate", ii), this._popstateListener = () => {
+               Lu && Lu.removeEventListener("popstate", ii)
+             }
```

#### 490. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11531-L11678` → after: `L11078-L11085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11078-L11085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11078-L11085) · [Before (L11531-L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11531-L11678)

```diff
-           return this._scene.forcePointsCloud
-         }
-         set pointsCloud(GV) {
-           this.fillMode = GV ? VV.PointFillMode : VV.TriangleFillMode
-         }
-         get fillMode() {
-           return this._fillMode
-         }
-         set fillMode(GV) {
-           this._fillMode !== GV && (this._fillMode = GV, this.pFV(VV.MiscDirtyFlag))
-         }
-         get useLogarithmicDepth() {
-           return this._useLogarithmicDepth
-         }
-         set useLogarithmicDepth(VV) {
-           const GV = this.IFV().JR().getCaps().fragmentDepthSupported;
- ... (132 more removed lines; see GitHub link above)
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const ii = () => {
+               this._capturePageview("hashchange")
+             };
+             pm(Lu, "hashchange", ii), this._hashchangeListener = () => {
+               Lu && Lu.removeEventListener("hashchange", ii)
+             }
```

#### 491. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11680-L11682` → after: `L11087-L11090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11087-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11087-L11090) · [Before (L11680-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const VV = this._scene.JR();
-             this._cachedColorWriteState = VV.getColorWrite(), VV.setColorWrite(!1)
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
```

#### 492. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11684-L11686` → after: `L11092-L11094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11092-L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11092-L11094) · [Before (L11684-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const VV = this._scene.JR();
-             this._cachedDepthFunctionState = VV.getDepthFunction() || 0, VV.setDepthFunction(this.depthFunction)
+           constructor(ii) {
+             var ui;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ii, this._enabledServerSide = !!(null === (ui = this.instance.persistence) || void 0 === ui ? void 0 : ui.props[Ni]), this.rageclicks = new JS(ii.config.rageclick)
```

#### 493. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11688-L11691` → after: `L11096-L11097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11096-L11097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11096-L11097) · [Before (L11688-L11691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11688-L11691)

```diff
-         }
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.JR().setDepthFunction(this._cachedDepthFunctionState)
+           initialize() {
+             this.startIfEnabled()
```

#### 494. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11693-L11694` → after: `L11099-L11101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11099-L11101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11099-L11101) · [Before (L11693-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.JR().setDepthWrite(this._cachedDepthWriteState)
+           get flushIntervalMilliseconds() {
+             let ii = 5e3;
+             return TU(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ii = this._config.capture_heatmaps.flush_interval_milliseconds), ii
```

#### 495. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11696-L11697` → after: `L11103-L11104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11103-L11104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11103-L11104) · [Before (L11696-L11697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.JR().setColorWrite(this._cachedColorWriteState)
+           get isEnabled() {
+             return jU(this._config.capture_heatmaps) ? jU(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
```

#### 496. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11699-L11717` → after: `L11106-L11112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11106-L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11106-L11112) · [Before (L11699-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11699-L11717)

```diff
-         }
-         getAnimatables() {
-           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
-         }
-         getActiveTextures() {
-           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
-         }
-         hasTexture(VV) {
-           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = VV, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
-         }
-         clone(VV) {
-           return null
-         }
-         _clonePlugins(GV, FV) {
-           const kV = {};
-           if (this._serializePlugins(kV), VV._ParsePlugins(kV, GV, this._scene, FV), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           startIfEnabled() {
+             if (this.isEnabled) {
+               if (this._initialized) return;
+               XP.info("starting..."), this._setupListeners(), this._onVisibilityChange()
+             } else {
+               var ii;
+               clearInterval(null !== (ii = this._flushInterval) && void 0 !== ii ? ii : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 497. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11719-L11725` → after: `L11114-L11173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11114-L11173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11114-L11173) · [Before (L11719-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const VV = [];
-             for (const GV in this.meshMap) {
-               const FV = this.meshMap[GV];
-               FV && VV.push(FV)
+           }
+           onRemoteConfig(ii) {
+             if (!ii.ok) return;
+             const ui = ii.config;
+             if (!("heatmaps" in ui)) return;
+             const Ui = !!ui.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [Ni]: Ui
+             }), this._enabledServerSide = Ui, this.startIfEnabled()
+           }
+           getAndClearBuffer() {
+             const ii = this._buffer;
+             return this._buffer = void 0, ii
+           }
+           _onDeadClick(ii) {
+             QP(ii.originalEvent) && this._onClick(ii.originalEvent, "deadclick")
+ ... (44 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11729-L11827` → after: `L11176-L11332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11176-L11332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11176-L11332) · [Before (L11729-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11729-L11827)

```diff
-           return this._scene.meshes.filter((VV => VV.material === this))
-         }
-         forceCompilation(VV, GV, FV, kV) {
-           const iV = {
-               clipPlane: !1,
-               useInstances: !1,
-               ...FV
-             },
-             lV = this.IFV(),
-             fV = this.allowShaderHotSwapping;
-           this.allowShaderHotSwapping = !1;
-           const KV = () => {
-             if (!this._scene || !this._scene.JR()) return;
-             const FV = lV.clipPlane;
-             if (iV.clipPlane && (lV.clipPlane = new XV.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
-               let FV = !0,
- ... (83 more removed lines; see GitHub link above)
+           _onClick(ii) {
+             let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
+             var Ui;
+             if (jl(ii.target) || !QP(ii)) return;
+             const ei = this._getProperties(ii, ui);
+             (null === (Ui = this.rageclicks) || void 0 === Ui ? void 0 : Ui.isRageClick(ii.clientX, ii.clientY, (new Date).getTime())) && eG(ol(ii), this.instance.config.rageclick) && this._capture(sR(sR({}, ei), {}, {
+               type: "rageclick"
+             })), this._capture(ei)
+           }
+           _onMouseMove(ii) {
+             !jl(ii.target) && QP(ii) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
+               this._capture(this._getProperties(ii, "mousemove"))
+             }), 500))
+           }
+           _capture(ii) {
+             if (!Lu) return;
+ ... (141 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11831-L30366` → after: `L11344-L11382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11344-L11382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11344-L11382) · [Before (L11831-L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L11831-L30366)

```diff
-         setPrePassRenderer(VV) {
-           return !1
-         }
-         dispose(VV, GV, FV) {
-           const kV = this.IFV();
-           if (kV.stopAnimation(this), kV.freeProcessedMaterials(), kV.removeMaterial(this), this._eventInfo.forceDisposeTextures = GV, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const VV = this._parentContainer.materials.indexOf(this);
-             VV > -1 && this._parentContainer.materials.splice(VV, 1), this._parentContainer = null
-           }
-           if (!0 !== FV)
-             if (this.meshMap)
-               for (const iV in this.meshMap) {
-                 const VV = this.meshMap[iV];
-                 this._disposeMeshResources(VV)
-               } else {
-                 const VV = kV.meshes;
- ... (18520 more removed lines; see GitHub link above)
+       },
+       HD = {
+         exceptionObserver: class {
+           constructor(ii) {
+             var ui;
+             this._startCapturing = () => {
+               var ii;
+               if (!Lu || !this.isEnabled || !(null === (ii = IU.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.errorWrappingFunctions)) return;
+               const ui = IU.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 Ui = IU.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 ei = IU.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ui(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Ui(this.captureExceptio … [truncated]
+               } catch (ii) {
+                 uP.error("failed to start", ii), this._stopCapturing()
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30368-L30370` → after: `L11384-L11385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11384-L11385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11384-L11385) · [Before (L30368-L30370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30368-L30370)

```diff
-           const lV = kV.hasThinInstances || "InstancedMesh" === kV.getClassName() || "InstancedLinesMesh" === kV.getClassName() || FV.getCaps().instancedArrays && kV.instances.length > 0;
-           for (let VV = 0, GV = this._isReadyForMeshStage; VV < GV.length; VV++) {
-             GV[VV].action(kV, lV) || (iV = !1)
+           get isEnabled() {
+             return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
```

#### 501. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30372-L30383` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11387-L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11387-L11388) · [Before (L30372-L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30372-L30383)

```diff
-           if (!GV) continue;
-           const fV = kV.material || this.defaultMaterial;
-           if (fV)
-             if (fV._storeEffectOnSubMeshes)
-               for (const VV of kV.jFV) {
-                 const GV = VV.nFV();
-                 GV && GV.hasRenderTargetTextures && null != GV.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(GV) && (this._processedMaterials.push(GV), this._materialsRenderTargets.concatWithNoDuplicate(GV.getRenderTargetTextures()))
-               } else fV.hasRenderTargetTextures && null != fV.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(fV) && (this._processedMaterials.push(fV), this._materialsRenderTargets.concatWithNoDuplicate(fV.getRenderTargetTextures()))
-         }
-         if (GV) {
-           for (VV = 0; VV < this._materialsRenderTargets.length; ++VV) {
-             this._materialsRenderTargets.data[VV].isReadyForRendering() || (iV = !1)
+           startIfEnabledOrStop() {
+             this.isEnabled ? (uP.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
```

#### 502. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30385-L30386` → after: `L11390-L11395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11390-L11395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11390-L11395) · [Before (L30385-L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30385-L30386)

```diff
-           for (VV = 0; VV < this.customRenderTargets.length; ++VV) {
-             this.customRenderTargets[VV].isReadyForRendering() || (iV = !1)
+           _loadScript(ii) {
+             var ui, Ui, ei;
+             (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.errorWrappingFunctions) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "exception-a … [truncated]
+               if (ui) return uP.error("failed to load script", ui);
+               ii()
+             }))
```

#### 503. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30388-L30543` → after: `L11397-L11399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11397-L11399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11397-L11399) · [Before (L30388-L30543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30388-L30543)

```diff
-         }
-         for (VV = 0; VV < this.geometries.length; VV++) {
-           2 === this.geometries[VV].delayLoadState && (iV = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const lV of this.activeCameras) lV.isReady(!0) || (iV = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (iV = !1));
-         for (const lV of this.RFV) lV.isReady() || (iV = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const lV of this.proceduralTextures) lV.isReady() || (iV = !1);
-         if (this.layers)
-           for (const lV of this.layers) lV.isReady() || (iV = !1);
-         if (this.effectLayers)
-           for (const lV of this.effectLayers) lV.isLayerReady() || (iV = !1);
-         for (const lV of this._isReadyChecks) lV.isReady() || (iV = !1);
-         return FV.areAllEffectsReady() || (iV = !1), FV.currentRenderPassId = kV, iV
- ... (140 more removed lines; see GitHub link above)
+           _stopCapturing() {
+             var ii, ui, Ui;
+             null === (ii = this._unwrapOnError) || void 0 === ii || ii.call(this), this._unwrapOnError = void 0, null === (ui = this._unwrapUnhandledRejection) || void 0 === ui || ui.call(this), this._unwrapUnhandledRejection = void 0, null === (Ui = this._unwrapConsoleError) ||  … [truncated]
```

#### 504. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30545-L30594` → after: `L11401-L11406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11401-L11406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11401-L11406) · [Before (L30545-L30594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30545-L30594)

```diff
-           VV._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), VV.parent || VV._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(VV), GV
-       }
-       removeSkeleton(VV) {
-         const GV = this.skeletons.indexOf(VV);
-         return -1 !== GV && (this.skeletons.splice(GV, 1), this.onSkeletonRemovedObservable.notifyObservers(VV), this._executeActiveContainerCleanup(this._activeSkeletons)), GV
-       }
-       removeMorphTargetManager(VV) {
-         const GV = this.morphTargetManagers.indexOf(VV);
-         return -1 !== GV && this.morphTargetManagers.splice(GV, 1), GV
-       }
-       removeLight(VV) {
-         const GV = this.lights.indexOf(VV);
-         if (-1 !== GV) {
-           for (const GV of this.meshes) GV._removeLightSource(VV, !1);
- ... (34 more removed lines; see GitHub link above)
+           onRemoteConfig(ii) {
+             if (!ii.ok) return;
+             const ui = ii.config;
+             "autocaptureExceptions" in ui && (this._remoteEnabled = !!ui.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
+               [yi]: this._remoteEnabled
+             }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
```

#### 505. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30596-L30726` → after: `L11408-L11687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11408-L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11408-L11687) · [Before (L30596-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30596-L30726)

```diff
-           VV._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(VV), GV
-       }
-       removeActionManager(VV) {
-         const GV = this.actionManagers.indexOf(VV);
-         return -1 !== GV && this.actionManagers.splice(GV, 1), GV
-       }
-       removeTexture(VV) {
-         const GV = this.textures.indexOf(VV);
-         return -1 !== GV && this.textures.splice(GV, 1), this.onTextureRemovedObservable.notifyObservers(VV), GV
-       }
-       removeFrameGraph(VV) {
-         const GV = this.frameGraphs.indexOf(VV);
-         return -1 !== GV && this.frameGraphs.splice(GV, 1), this.onFrameGraphRemovedObservable.notifyObservers(VV), GV
-       }
- ... (115 more removed lines; see GitHub link above)
+           onConfigChange() {
+             this._config = this._requiredConfig()
+           }
+           captureException(ii) {
+             try {
+               var ui, Ui, ei;
+               const Ri = null !== (ui = null == ii || null === (Ui = ii.$exception_list) || void 0 === Ui || null === (Ui = Ui[0]) || void 0 === Ui ? void 0 : Ui.type) && void 0 !== ui ? ui : "Exception";
+               if (this._rateLimiter.consumeRateLimit(Ri)) return void uP.info("Skipping exception capture because of client rate limiting.", {
+                 exception: Ri
+               });
+               null === (ei = this._instance.exceptions) || void 0 === ei || ei.sendExceptionEvent(ii)
+             } catch (ii) {}
+           }
+         },
+         exceptions: class {
+           constructor(ii) {
+ ... (264 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30909-L30975` → after: `L11690-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11690-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11690-L11805) · [Before (L30909-L30975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(VV) {
-         const GV = this.getMeshById(VV);
-         if (GV) return GV;
-         const FV = this.getTransformNodeById(VV);
-         if (FV) return FV;
-         const kV = this.getLightById(VV);
-         if (kV) return kV;
-         const iV = this.getCameraById(VV);
-         if (iV) return iV;
-         const lV = this.getBoneById(VV);
-         return lV || null
-       }
-       getNodeByName(VV) {
-         const GV = this.getMeshByName(VV);
- ... (51 more removed lines; see GitHub link above)
+       },
+       ED = sR({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(ii) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = ii
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(ii) {
+             if (!ii.ok) return;
+             const ui = ii.config;
+             if ("productTours" in ui) {
+ ... (100 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30978-L30985` → after: `L11808-L12016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11808-L12016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11808-L12016) · [Before (L30978-L30985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(VV) {
-         for (let GV = 0; GV < this.morphTargetManagers.length; ++GV) {
-           const FV = this.morphTargetManagers[GV];
-           for (let GV = 0; GV < FV.numTargets; ++GV) {
-             const kV = FV.getTarget(GV);
-             if (kV.name === VV) return kV
+       }, jD),
+       fD = {
+         siteApps: class {
+           constructor(ii) {
+             this._instance = ii, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(ii, ui) {
+             if (!ui) return;
+             const Ui = this.globalsForEvent(ui);
+             this._bufferedInvocations.push(Ui), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var ii;
+ ... (193 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30988-L30993` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12019-L12053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12019-L12053) · [Before (L30988-L30993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(VV) {
-         for (let GV = 0; GV < this.postProcesses.length; ++GV) {
-           const FV = this.postProcesses[GV];
-           if (FV.name === VV) return FV
+       },
+       ND = {
+         tracingHeaders: class {
+           constructor(ii) {
+             this._instance = ii, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const ii = this._syncHostnamesForPatch();
+               var ui, Ui;
+               ii ? (hU(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ui = IU.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.tracingHeadersPatchFns) || void 0 === ui ? void 0 : ui._patchXHR(ii, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(ii) {
+             var ui, Ui, ei;
+             (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.tracingHeadersPatchFns) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 509. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30995-L31018` → after: `L12055-L12083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12055-L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12055-L12083) · [Before (L30995-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(VV) {
-         return -1 !== this._activeMeshes.indexOf(VV)
-       }
-       get uid() {
-         return this._uid || (this._uid = kV.f.RandomId()), this._uid
-       }
-       addExternalData(VV, GV) {
-         return this._externalData || (this._externalData = new yV), this._externalData.add(VV, GV)
-       }
-       getExternalData(VV) {
-         return this._externalData ? this._externalData.get(VV) : null
-       }
-       getOrAddExternalDataWithFactory(VV, GV) {
-         return this._externalData || (this._externalData = new yV), this._externalData.getOrAddWithFactory(VV, GV)
- ... (8 more removed lines; see GitHub link above)
+       },
+       yD = sR({
+         surveys: class extends hP {
+           constructor(ii) {
+             var ui;
+             super(new VP(ii), (ui = ii, {
+               get projectToken() {
+                 return ui.config.token
+               },
+               kv: new nP(ui)
+             })), this._instance = ii
+           }
+           _sendSurveysRequest(ii, ui) {
+             const Ui = ui.query ? hv(ii, ui.query) : ii;
+             return new Promise((ii => {
+               var ei;
+ ... (13 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31023-L31037` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12086-L12090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12086-L12090) · [Before (L31023-L31037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31023-L31037)

```diff
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(VV) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== VV && (VV && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = VV)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let VV = 0; VV < this.activeCameras.length; VV++) {
-             const GV = this.activeCameras[VV];
-             GV && GV._activeMeshes && GV._activeMeshes.dispose()
+       }, jD),
+       KD = {
+         toolbar: class {
+           constructor(ii) {
+             this.instance = ii
```

#### 511. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31039-L31044` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12092-L12093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12092-L12093) · [Before (L31039-L31044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let VV = 0; VV < this.textures.length; VV++) {
-             const GV = this.textures[VV];
-             GV && GV.renderList && GV.freeRenderingGroups()
+           _setToolbarState(ii) {
+             IU.ph_toolbar_state = ii
```

#### 512. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31046-L31078` → after: `L12095-L12152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12095-L12152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12095-L12152) · [Before (L31046-L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31046-L31078)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           GV = arguments.length > 1 ? arguments[1] : void 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0,
-           kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const fV = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (17 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var ii;
+             return null !== (ii = IU.ph_toolbar_state) && void 0 !== ii ? ii : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var ei, Ri;
+             if (Lm(this.instance.config)) return !1;
+             if (!Lu || !uU) return !1;
+             ii = null !== (ei = ii) && void 0 !== ei ? ei : Lu.location, Ui = null !== (Ri = Ui) && void 0 !== Ri ? Ri : Lu.history;
+             try {
+ ... (42 more added lines; see GitHub link above)
```

#### 513. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31080-L31093` → after: `L12154-L12164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12154-L12164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12154-L12164) · [Before (L31080-L31093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = lV, this._skipEvaluateActiveMeshesCompletely = VV, kV)
-               for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._freeze();
-             GV && GV()
-           } else FV && FV("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let VV = 0; VV < this.meshes.length; VV++) {
-           const GV = this.meshes[VV];
-           GV._internalAbstractMeshDataInfo && (GV._internalAbstractMeshDataInfo._isActive = !1)
+             return !0
+           }
+           _loadEditor(ii) {
+             return this.loadToolbar(ii)
+           }
+           maybeLoadEditor() {
+             let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(ii, ui, Ui)
+           }
```

#### 514. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31095-L31111` → after: `L12166-L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12166-L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12166-L12207) · [Before (L31095-L31111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const VV = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const GV of VV) GV.objectRenderer._unfreezeActiveMeshes()
-         } else
-           for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._unFreeze();
-         return this._activeMeshesFrozen = !1, this
-       }
-       _executeActiveContainerCleanup(VV) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => VV.dispose()))
-       }
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const VV = this._activeMeshes.length;
-             for (let GV = 0; GV < VV; GV++) {
- ... (1 more removed lines; see GitHub link above)
+       },
+       cD = sR({
+         experiments: class ii {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(ui) {
+             var Ui = this;
+             this._instance = ui, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+               let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+               Ui.getWebExperiments((ui => {
+                 ii._logInfo("retrieved web experiments from the server"), Ui._flagToExperiments = new Map, ui.forEach((ui => {
+                   if (ui.feature_flag_key) {
+                     var ei;
+                     Ui._flagToExperiments && (ii._logInfo("setting flag key ", ui.feature_flag_key, " to web experiment ", ui), null === (ei = Ui._flagToExperiments) || void 0 === ei || ei.set(ui.feature_flag_key, ui));
+                     const Ri = Ui._instance.getFeatureFlag(ui.feature_flag_key);
+ ... (26 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31114-L31141` → after: `L12210-L12248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12210-L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12210-L12248) · [Before (L31114-L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const VV = this._activeParticleSystems.length;
-             for (let GV = 0; GV < VV; GV++) this._activeParticleSystems.data[GV].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let iV = 0, lV = this._beforeEvaluateActiveMeshStage; iV < lV.length; iV++) {
-           lV[iV].action()
-         }
-         const VV = this.getActiveMeshCandidates(),
-           GV = VV.length,
-           FV = HV.b.Enabled,
-           kV = this.customLODSelector;
-         for (let iV = 0; iV < GV; iV++) {
- ... (12 more removed lines; see GitHub link above)
+           previewWebExperiment() {
+             const ui = ii.getWindowLocation();
+             if (null == ui ? void 0 : ui.search) {
+               const Ui = FG(null == ui ? void 0 : ui.search, "__experiment_id"),
+                 ei = FG(null == ui ? void 0 : ui.search, "__experiment_variant");
+               Ui && ei && (ii._logInfo(`previewing web experiments ${Ui} && ${ei}`), this.getWebExperiments((ii => {
+                 this._showPreviewWebExperiment(parseInt(Ui), ei, ii)
+               }), !1, !0))
+             }
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(ii, ui, Ui) {
+             if (this._config.disable_web_experiments && !Ui) return ii([]);
+             const ei = this._instance.get_property("$web_experiments");
+ ... (23 more added lines; see GitHub link above)
```

#### 516. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31144-L31151` → after: `L12252-L12287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12252-L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12252-L12287) · [Before (L31144-L31151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let VV = 0; VV < this.RFV.length; VV++) {
-             const GV = this.RFV[VV];
-             if (!GV.isStarted() || !GV.emitter) continue;
-             const FV = GV.emitter;
-             FV.position && !FV.isEnabled() || (this._activeParticleSystems.push(GV), GV.animate(), this._renderingManager.dispatchParticles(GV))
+           static getWindowLocation() {
+             return null == Lu ? void 0 : Lu.location
+           }
+           static _matchUTMConditions(ii) {
+             var ui;
+             if (jU(ii.conditions) || jU(null === (ui = ii.conditions) || void 0 === ui ? void 0 : ui.utm)) return !0;
+             const Ui = wG();
+             if (Ui.utm_source) {
+               var ei, Ri, Wi, mi, li, Gi, Ii, vi;
+               const ui = !(null === (ei = ii.conditions) || void 0 === ei || null === (ei = ei.utm) || void 0 === ei ? void 0 : ei.utm_campaign) || (null === (Ri = ii.conditions) || void 0 === Ri || null === (Ri = Ri.utm) || void 0 === Ri ? void 0 : Ri.utm_campaign) == Ui.utm_cam … [truncated]
+                 Si = !(null === (Wi = ii.conditions) || void 0 === Wi || null === (Wi = Wi.utm) || void 0 === Wi ? void 0 : Wi.utm_source) || (null === (mi = ii.conditions) || void 0 === mi || null === (mi = mi.utm) || void 0 === mi ? void 0 : mi.utm_source) == Ui.utm_source,
+                 Pi = !(null === (li = ii.conditions) || void 0 === li || null === (li = li.utm) || void 0 === li ? void 0 : li.utm_medium) || (null === (Gi = ii.conditions) || void 0 === Gi || null === (Gi = Gi.utm) || void 0 === Gi ? void 0 : Gi.utm_medium) == Ui.utm_medium,
+                 Di = !(null === (Ii = ii.conditions) || void 0 === Ii || null === (Ii = Ii.utm) || void 0 === Ii ? void 0 : Ii.utm_term) || (null === (vi = ii.conditions) || void 0 === vi || null === (vi = vi.utm) || void 0 === vi ? void 0 : vi.utm_term) == Ui.utm_term;
+               return ui && Pi && Di && Si
+             }
+             return !1
+ ... (20 more added lines; see GitHub link above)
```

#### 517. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31155-L31168` → after: `L12290-L12392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12290-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12290-L12392) · [Before (L31155-L31168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(VV) {
-         this._skeletonsEnabled && VV.skeleton && (this._activeSkeletons.pushNoDuplicate(VV.skeleton) && (VV.skeleton.prepare(), this._activeBones.addCount(VV.skeleton.bones.length, !1)), VV.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(VV) && this.frameG … [truncated]
-       }
-       _activeMesh(VV, GV) {
-         this._prepareSkeleton(GV);
-         let FV = VV.hasInstances || VV.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || GV.yE;
-         if (GV && GV.jFV && GV.jFV.length > 0) {
-           const kV = this.getActiveSubMeshCandidates(GV),
-             iV = kV.length;
-           FV = FV || 1 === iV;
-           for (let lV = 0; lV < iV; lV++) {
-             const iV = kV.data[lV];
-             this._evaluateSubMesh(iV, GV, VV, FV)
+       }, jD),
+       oD = {
+         conversations: class {
+           constructor(ii) {
+             this._instance = ii, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(ii) {
+             if (this._instance.config.disable_conversations) return;
+             if (this._remoteConfigSuccessful = ii.ok, !ii.ok) return;
+             const ui = ii.config.conversations;
+             jU(ui) || (HU(ui) ? this._isConversationsEnabled = ui : (this._isConversationsEnabled = ui.enabled, this._remoteConfig = ui), this.loadIfEnabled())
+           }
+           reset() {
+ ... (87 more added lines; see GitHub link above)
```

#### 518. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31170-L31224` → after: `L12394-L12398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12394-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12394-L12398) · [Before (L31170-L31224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(VV) {
-         const GV = this.activeCamera;
-         if (GV)
-           if (GV._renderingMultiview) {
-             const FV = GV._rigCameras[0],
-               kV = GV._rigCameras[1];
-             this.setTransformMatrix(FV.getViewMatrix(), FV.getProjectionMatrix(VV), kV.getViewMatrix(), kV.getProjectionMatrix(VV))
-           } else this.setTransformMatrix(GV.getViewMatrix(), GV.getProjectionMatrix(VV))
-       }
-       _bindFrameBuffer(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (VV && VV._multiviewTexture ? VV._multiviewTexture._bindFrameBuffer() : VV && VV.outputRenderTarget ? VV.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(VV) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var ii = this;
+             return MU((function*() {
+               return ii._conversationsManager ? ii._conversationsManager.restoreFromUrlToken() : (UD.warn(eD), null)
+             }))()
```

#### 519. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31226-L31232` → after: `L12400-L12402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12400-L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12400-L12402) · [Before (L31226-L31232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const GV = this.getBoundingBoxRenderer?.();
-             GV && !VV && (VV = GV.renderList.length > 0 ? GV.renderList.data.slice() : [], VV.length = GV.renderList.length);
-             for (let VV = 0, FV = this._cameraDrawRenderTargetStage; VV < FV.length; VV++) {
-               lV = FV[VV].action(this.activeCamera) || lV
-             }
-             GV && VV && (GV.renderList.data = VV, GV.renderList.length = VV.length)
+           getCurrentTicketId() {
+             var ii, ui;
+             return null !== (ii = null === (ui = this._conversationsManager) || void 0 === ui ? void 0 : ui.getCurrentTicketId()) && void 0 !== ii ? ii : null
```

#### 520. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31234-L31308` → after: `L12404-L12406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12404-L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12404-L12406) · [Before (L31234-L31308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         lV && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || VV._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let kV = 0, KV = this._beforeCameraDrawStage; kV < KV.length; kV++) {
-           KV[kV].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const fV = iV.snapshotRendering && 1 === iV.snapshotRenderingMode;
-         fV && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !fV), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let kV = 0, KV = this._afterCameraDrawStage; kV < KV.length; kV++) {
-           KV[kV].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !VV._multiviewTexture) {
-           const GV = VV.outputRenderTarget ? VV.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(VV.isIntermediate, GV)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var ii, ui;
+             return null !== (ii = null === (ui = this._conversationsManager) || void 0 === ui ? void 0 : ui.getWidgetSessionId()) && void 0 !== ii ? ii : null
```

#### 521. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31310-L31337` → after: `L12408-L12414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12408-L12414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12408-L12414) · [Before (L31310-L31337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(VV) {
-         if (this.meshes)
-           for (const GV of this.meshes) GV.resetDrawCache(VV)
-       }
-       _renderWithFrameGraph() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           GV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, VV)
-           for (const FV of this.cameras)
-             if (FV.update(), 0 !== FV.cameraRigMode)
-               for (let VV = 0; VV < FV._rigCameras.length; VV++) FV._rigCameras[VV].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(GV)
-         } finally {
- ... (12 more removed lines; see GitHub link above)
+           _onIdentityChanged() {
+             var ii;
+             null === (ii = this._conversationsManager) || void 0 === ii || ii.setIdentity()
+           }
+           _onIdentityCleared() {
+             var ii;
+             null === (ii = this._conversationsManager) || void 0 === ii || ii.clearIdentity()
```

#### 522. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31345-L31353` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12417-L12429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12417-L12429) · [Before (L31345-L31353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const GV = this.getActiveMeshCandidates(),
-             FV = GV.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let VV = 0; VV < FV; VV++) {
-                 const FV = GV.data[VV];
-                 FV._internalAbstractMeshDataInfo._wasActiveLastFrame && FV.computeWorldMatrix()
+       },
+       FD = {
+         logs: class extends SD {
+           constructor(ii) {
+             super({
+               get() {
+                 var ui;
+                 return null == ii || null === (ui = ii.config) || void 0 === ui ? void 0 : ui.logs
+               },
+               captureHintKey: ai,
+               get remoteConfigWillArrive() {
+                 var ui, Ui;
+                 return !(null === (ui = ii._shouldDisableFlags) || void 0 === ui ? void 0 : ui.call(ii)) || !!(null === (Ui = IU._POSTHOG_REMOTE_CONFIG) || void 0 === Ui || null === (Ui = Ui[ii.config.token]) || void 0 === Ui ? void 0 : Ui.config)
```

#### 523. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31355-L31370` → after: `L12431-L12445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12431-L12445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12431-L12445) · [Before (L31355-L31370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const VV = this._activeParticleSystems.length;
-               for (let GV = 0; GV < VV; GV++) this._activeParticleSystems.data[GV].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let kV = 0; kV < FV; kV++) {
-               const FV = GV.data[kV];
-               FV._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, FV.isBlocked || (this._totalVertices.addCount(FV.getTotalVertices(), !1), FV.isReady() && FV.isEnabled() && !FV.ZX.hasAZeroComponent && (FV.computeWorldMatrix(VV), FV.actionManager && FV.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let VV = 0; VV < this.RFV.length; VV++) {
-                 const GV = this.RFV[VV];
-                 if (!GV.isStarted() || !GV.emitter) continue;
-                 const FV = GV.emitter;
-                 FV.position && !FV.isEnabled() || (this._activeParticleSystems.push(GV), GV.animate())
+             }, (() => function(ii) {
+               var ui;
+               const Ui = {};
+               if (Ui.distinctId = ii.get_distinct_id(), ii.sessionManager) {
+                 const {
+                   sessionId: ui,
+                   windowId: ei,
+                   sessionStartTimestamp: Ri,
+                   lastActivityTimestamp: Wi
+                 } = ii.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 Ui.sessionId = ui, Ui.windowId = ei, jU(Ri) || (Ui.sessionStartTimestamp = Ri), jU(Wi) || (Ui.lastActivityTimestamp = Wi)
+               }
+               if ((null == IU || null === (ui = IU.location) || void 0 === ui ? void 0 : ui.href) && (Ui.currentUrl = ii.config.disable_capture_url_hashes ? PR(IU.location.href) : IU.location.href), ii.featureFlags) {
+                 const ui = ii.featureFlags.getFlags();
+                 ui && ui.length > 0 && (Ui.activeFeatureFlags = ui)
```

#### 524. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31374-L31420` → after: `L12473-L12533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12473-L12533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12473-L12533) · [Before (L31374-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, VV._shouldRender()) {
-           if (this._renderId++, this.activeCamera = GV, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), VV.render(FV, kV)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.gFV) return;
-         const FV = this._renderingMeshEvaluationDepth;
- ... (31 more removed lines; see GitHub link above)
+       },
+       xD = {
+         metrics: class {
+           constructor(ii) {
+             this._instance = ii, this._logger = om("[metrics]"), this._disposed = !1
+           }
+           initialize() {
+             this.onConfigChange()
+           }
+           onConfigChange() {
+             var ii;
+             if (this._disposed) return;
+             const ui = !!(null === (ii = this._instance.config.metrics) || void 0 === ii ? void 0 : ii.network);
+             ui && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ii => {
+               let ui = !0;
+               const Ui = () => ui ? (ii => {
+ ... (45 more added lines; see GitHub link above)
```

#### 525. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31422` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12535) · [Before (L31422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31422)

```diff
-             kV.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((ii => this._logger.error("PostHog metrics flush failed:", ii)))
```

#### 526. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31424-L31426` → after: `L12537-L12539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12537-L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12537-L12539) · [Before (L31424-L31426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = VV?.renderPassId ?? 0, this.activeCamera = VV, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let GV = 0, FV = this._beforeClearStage; GV < FV.length; GV++) {
-             FV[GV].action()
+           reset() {
+             var ii;
+             null === (ii = this._core) || void 0 === ii || ii.reset()
```

#### 527. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31428-L31430` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12541-L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12541-L12543) · [Before (L31428-L31430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let GV = 0, FV = this._gatherRenderTargetsStage; GV < FV.length; GV++) {
-             FV[GV].action(this._renderTargets)
+           dispose() {
+             var ii, ui;
+             this._disposed = !0, null === (ii = this._stopNetworkMetrics) || void 0 === ii || ii.call(this), this._stopNetworkMetrics = void 0, null === (ui = this._core) || void 0 === ui || ui.reset()
```

#### 528. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31432-L31436` → after: `L12545-L12558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12545-L12558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12545-L12558) · [Before (L31432-L31436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let GV = 0; GV < this.activeCameras.length; GV++) this._processSubCameras(this.activeCameras[GV], GV > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           _createHost() {
+             const ii = this._instance,
+               ui = this;
+             return {
+               get isDisabled() {
+                 return !1
+               },
+               get optedOut() {
+                 return !ii.is_capturing()
+               },
+               _sendMetricsBatch: ii => ui._sendMetricsBatch(ii),
+               getLibraryId: () => Wi.LIB_NAME,
+               getLibraryVersion: () => Wi.LIB_VERSION
+             }
```

#### 529. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31438-L31446` → after: `L12560-L12604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12560-L12604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12560-L12604) · [Before (L31438-L31446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let FV = 0, kV = this._afterRenderStage; FV < kV.length; FV++) {
-           kV[FV].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let VV = 0; VV < this._toBeDisposed.length; VV++) {
-             const GV = this._toBeDisposed[VV];
-             GV && GV.dispose()
+           _sendMetricsBatch(ii, ui) {
+             return new Promise((Ui => {
+               let ei = !1;
+               const Ri = ii => {
+                   ei || (ei = !0, clearTimeout(Wi), Ui(ii))
+                 },
+                 Wi = setTimeout((() => Ri({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(sR(sR({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: ii,
+                 compression: "best-available",
+                 batchKey: "metrics"
+ ... (29 more added lines; see GitHub link above)
```

#### 530. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31473-L31488` → after: `L12607-L12765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12607-L12765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12607-L12765) · [Before (L31473-L31488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31473-L31488)

```diff
-         this.detachControl();
-         const GV = this._engine.getInputElement?.();
-         if (GV)
-           for (let lV = 0; lV < this.cameras.length; lV++) this.cameras[lV].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (VV => VV.dispose(!0))), this._disp … [truncated]
-         const FV = this.cameras;
-         this._disposeList(FV), this._disposeList(this.RFV), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiv … [truncated]
-         let kV = this._engine.scenes.indexOf(this);
-         if (kV > -1 && this._engine.scenes.splice(kV, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, eV.g)(), oV.e._LastCreatedScene === this) {
-           oV.e._LastCreatedScene = null;
-           let VV = oV.e.Instances.length - 1;
-           for (; VV >= 0;) {
-             const GV = oV.e.Instances[VV];
-             if (GV.scenes.length > 0) {
-               oV.e._LastCreatedScene = GV.scenes[this._engine.scenes.length - 1];
-               break
+       },
+       aD = {
+         webMCP: class {
+           constructor(ii) {
+             this._instance = ii, this._isPatched = !1
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           startIfEnabled() {
+             if (!this._instance.config.capture_webmcp || this._isPatched) return;
+             const ii = null == uU ? void 0 : uU.modelContext;
+             if (!ii || !tU(ii.registerTool)) return;
+             const ui = OD.get(ii);
+             if (ui) return ui.instances.add(this._instance), void(this._isPatched = !0);
+             const Ui = {
+ ... (143 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31493-L31852` → after: `L12769-L12783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12769-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12769-L12783) · [Before (L31493-L31852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L31493-L31852)

```diff
-         kV = this._engine._virtualScenes.indexOf(this), kV > -1 && this._engine._virtualScenes.splice(kV, 1), this._engine.wipeCaches(!0), this.MFV.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(VV, GV) {
-         const FV = VV.slice(0);
-         GV = GV ?? (VV => VV.dispose());
-         for (const kV of FV) GV(kV);
-         VV.length = 0
-       }
-       get gFV() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let VV = 0; VV < this.meshes.length; VV++) {
-           const GV = this.meshes[VV].geometry;
-           GV && GV.clearCachedData()
-         }
- ... (344 more removed lines; see GitHub link above)
+       };
+     bS.__defaultExtensionClasses = sR({}, sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR({}, jD), nD), VD), HD), ED), fD), yD), ND), KD), cD), oD), FD), xD), aD));
+     const AD = function() {
+       Wi.SDK_DIST_CHANNEL = "npm";
+       const ii = hS[oS] = new bS;
+       return function() {
+         function ii() {
+           ii.done || (ii.done = !0, cv = !1, xm(hS, (function(ii) {
+             ii._dom_loaded()
+           })))
+         }(null == uU ? void 0 : uU.addEventListener) ? "complete" === uU.readyState ? ii() : pm(uU, "DOMContentLoaded", ii, {
+           capture: !1
+         }): Lu && cm.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), ii
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43845: (VV, GV, FV) => {
+   42961: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L6)

```diff
-       default: () => rF
+       playDocsSound: () => Gi
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L8-L36) · [Before (L8-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L8-L281)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV);
-     const fV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       KV = 3e3;
- 
-     function yV(VV) {
-       return VV.down && VV.inPlay && !VV.bound
-     }
- 
-     function IV(VV, GV) {
-       let FV = 0,
-         kV = VV.length;
-       for (; FV < kV;) {
-         const iV = FV + kV >> 1;
-         VV[iV].atMs <= GV ? FV = iV + 1 : kV = iV
- ... (258 more removed lines; see GitHub link above)
+     var ei = Ui(8195),
+       Ri = Ui(13801),
+       Wi = Ui(1478),
+       mi = Ui(13794);
+     const li = new Map;
+ 
+     function Gi(ii, ui, Ui, Gi, Ii) {
+       let vi, Si = 0;
+       if (ui) vi = new ei.Howl({
+         src: [`${Wi.clientSideServerUrls.staticUrl}/sounds/music/${ii}.mp3`],
+         html5: !0,
+         volume: Ui
+       });
+       else {
+         const ui = (0, Ri.n)(ii);
+         Si = ui.ms / 1e3, vi = li.get(ii), vi || (vi = new ei.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L38-L39) · [Before (L283-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L283-L284)

```diff
-         onPointerUp: VV => {
-           null !== pV.current && (GV.seekToPosition(uV(VV.clientX).positionMs), pV.current = null)
+         Qi = () => {
+           Ii.onPlay(Di())
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L41-L42) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           pV.current = null, cV(null)
+         zi = () => {
+           Xi(!1)
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L44-L45) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           cV(null)
+         Yi = (ui, Ui) => {
+           console.error(`Could not play docs sound ${ii}`, Ui), Xi(!0)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L48) · [Before (L573-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L573-L577)

```diff
-           const FV = iV[VV];
-           void 0 !== FV && (kV.push({
-             startMs: FV.sinceMs,
-             endMs: Math.min(GV, FV.sinceMs + 6e4)
-           }), delete iV[VV])
+           ui || li.get(ii) !== vi || (li.delete(ii), vi.unload()), Yi(Ui, ei)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L50-L52) · [Before (L579-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L579-L1154)

```diff
-       let fV = 0;
-       const KV = VV => {
-         for (; fV < FV.length && FV[fV].startMs <= VV; fV++) lV("mouse", FV[fV].startMs), lV("touch", FV[fV].startMs)
-       };
-       for (const yV of VV) {
-         const VV = GV.toEpoch(yV.timestamp);
-         KV(VV);
-         for (const GV of ["mouse", "touch"]) void 0 !== iV[GV] && VV - iV[GV].sinceMs > 6e4 && lV(GV, VV);
-         if (QV(yV)) lV("touch", VV);
-         else {
-           const GV = hV(yV),
-             FV = null === GV ? void 0 : iV[GV.kind];
-           1 === (null === GV || void 0 === GV ? void 0 : GV.change) && void 0 === FV ? iV[GV.kind] = {
-             count: 1,
-             sinceMs: VV
-           } : null !== GV && void 0 !== FV && (FV.count += GV.change, 0 === FV.count && lV(GV.kind, VV))
- ... (560 more removed lines; see GitHub link above)
+       return vi.on("play", Qi, Pi), vi.once("end", zi, Pi), vi.once("loaderror", di), vi.once("playerror", Yi, Pi), {
+         pause: () => {
+           vi.pause(Pi)
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L54-L55) · [Before (L1156-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       EG = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       uG = "(min-width: 0px)",
-       rG = "(not (min-width: 0px))",
-       ZG = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           vi.play(Pi)
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L57-L60) · [Before (L1437-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L1437-L2253)

```diff
-         lV = VV => iV(VV) * 2 ** 24 + 65536 * iV(VV + 1) + 256 * iV(VV + 2) + iV(VV + 3);
-       let fV = 0,
-         KV = !1,
-         yV = !1,
-         IV = 0;
-       for (; fV + 8 <= FV;) {
-         const VV = String.fromCharCode(iV(fV + 4), iV(fV + 5), iV(fV + 6), iV(fV + 7));
-         let GV = lV(fV);
-         if (1 === GV) {
-           if (fV + 16 > FV) break;
-           GV = lV(fV + 8) * 2 ** 32 + lV(fV + 12)
-         } else 0 === GV && (GV = FV - fV);
-         if (GV < 8 || fV + GV > FV) break;
-         fV += GV, "moov" === VV ? KV = !0 : "moof" === VV ? yV = !0 : "mdat" === VV && yV ? (yV = !1, IV = fV) : !yV && IV > 0 && (IV = fV)
-       }
-       return KV && IV > 0 ? IV : null
- ... (801 more removed lines; see GitHub link above)
+         seek: ii => {
+           const ui = Di(),
+             Ui = Math.max(ii, 0);
+           vi.seek(ui > 0 ? Math.min(Ui, ui) : Ui, Pi)
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2255-L2394` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L62-L64) · [Before (L2255-L2394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L2255-L2394)

```diff
-         children: [(0, eV.jsxs)("div", {
-           ref: yV,
-           className: "brv-viewport",
-           onClick: () => {
-             null === LV || void 0 === LV || LV.togglePlay()
-           },
-           children: [null !== RV && null !== RV.notice && (0, eV.jsx)("div", {
-             className: "brv-overlay",
-             children: fV[RV.notice]
-           }), null !== LV && wV && qV && (0, eV.jsx)(wF, {
-             controller: LV,
-             labels: fV
-           })]
-         }), null !== LV && null !== RV && (0, eV.jsxs)(eV.Fragment, {
-           children: [(0, eV.jsx)(tV, {
-             controller: LV,
- ... (124 more removed lines; see GitHub link above)
+         bY: () => {
+           const ii = vi.seek(Pi);
+           return "number" === typeof ii ? Math.max(0, ii) : 0
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2396-L2433` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L66-L71) · [Before (L2396-L2433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/334.js#L2396-L2433)

```diff
-         telemetryUrls: {
-           load: async VV => (await cF.b.getReplaySegmentUrls(iV, GV, FV, [], VV)).telemetrySegments,
-           maxSequences: DV.j
-         }
-       })), [GV, FV]);
-       return (0, kV.useEffect)((() => {
-         let VV = !1;
-         return yV({
-           status: "loading"
-         }), (0, BV.z)({
-           getReplay: () => cF.b.getReplay(iV, GV, FV),
-           loadDomEvents: BV.u,
-           onPreparing: () => {
-             yV({
-               status: "preparing"
-             })
- ... (22 more removed lines; see GitHub link above)
+         getDuration: Di,
+         setVolume: ii => {
+           (0, mi.c)(vi, ii, Pi)
+         },
+         stop: () => {
+           Zi || (vi.stop(Pi), Xi(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (593 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5)

```diff
-   43854: (VV, GV, FV) => {
+   43592: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7-L10` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6-L8) · [Before (L7-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7-L10)

```diff
-       e: () => Cf,
-       g: () => Uf,
-       i: () => Jf,
-       m: () => My
+       b: () => li,
+       f: () => Ii,
+       g: () => Gi
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L10-L16) · [Before (L12-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L12-L67)

```diff
-     var kV, iV = Object.defineProperty,
-       lV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? iV(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
-       fV = Object.defineProperty,
-       KV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? fV(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
-       yV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(yV || {});
-     const IV = {
- ... (40 more removed lines; see GitHub link above)
+     var ei = Ui(43373),
+       Ri = Ui(43288),
+       Wi = Ui(43521),
+       mi = Ui(43401);
+     class li {
+       get Jui() {
+         return this._isDisposed
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L18-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L18-L55) · [Before (L69-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L69-L157)

```diff
-     }
-     const jV = {};
- 
-     function RV(VV, GV, FV) {
-       var kV, iV;
-       const lV = null == (kV = jV[VV]) ? void 0 : kV[FV];
-       if (lV) return lV.call(GV);
-       const fV = LV(VV),
-         KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
-       return KV ? ((jV[VV] || (jV[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
-     }
-     const eV = {};
- 
-     function gV(VV, GV, FV) {
-       const kV = `${VV}.${String(FV)}`;
-       if (eV[kV]) return eV[kV].bind(GV);
- ... (73 more removed lines; see GitHub link above)
+       constructor(ii, ui, Ui) {
+         let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Wi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           li = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Gi = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           Ii = arguments.length > 7 ? arguments[7] : void 0,
+           vi = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, mi.c)(), ii && ii.aui ? this._engine = ii.aui().FX() : this._engine = ii, this._updatable = Ui, this._instanced = li, this._divisor = Ii || 1, this._label = vi, ui instanceof ei.b ? (this._data = null, this._buffer = u … [truncated]
+       }
+       createVertexBuffer(ii, ui, Ui, ei, Ri) {
+         let Wi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           mi = arguments.length > 6 ? arguments[6] : void 0;
+         const li = Wi ? ui : ui * Float32Array.BYTES_PER_ELEMENT,
+           Ii = ei ? Wi ? ei : ei * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new Gi(this._engine, this, ii, this._updatable, !0, Ii, void 0 === Ri ? this._instanced : Ri, li, Ui, void 0, void 0, !0, this._divisor || mi)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L58-L59) · [Before (L160-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L160-L184)

```diff
-     };
- 
-     function oV(VV) {
-       return VV.nodeType === VV.ELEMENT_NODE
-     }
- 
-     function OV(VV) {
-       const GV = VV && "host" in VV && "mode" in VV && wV.host(VV) || null;
-       return Boolean(GV && "shadowRoot" in GV && wV.shadowRoot(GV) === VV)
-     }
- 
-     function tV(VV) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
-     }
- 
-     function qV(VV) {
- ... (9 more removed lines; see GitHub link above)
+       update(ii) {
+         this.create(ii)
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L61-L69) · [Before (L186-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L186-L214)

```diff
-       var GV
-     }
- 
-     function AV(VV, GV) {
-       if (function(VV) {
-           return "styleSheet" in VV
-         }(VV)) {
-         let GV;
-         try {
-           GV = qV(VV.styleSheet) || function(VV) {
-             const {
-               cssText: GV
-             } = VV;
-             if (GV.split('"').length < 3) return GV;
-             const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
-             return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       updateDirectly(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ii, ei ? ui : ui * Float32Array.BYTES_PER_ELEMENT, Ui ? Ui * this.byteStride : void 0), this._data = 0 === ui && void 0 === Ui ? ii : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L73-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L73-L119) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L218-L219)

```diff
-       constructor() {
-         KV(this, "idNodeMap", new Map), KV(this, "nodeMetaMap", new WeakMap)
+       get Jui() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(ii) {
+         const ui = 0 != ii;
+         this._instanceDivisor = ii, ui !== this._instanced && (this._instanced = ui, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const ii = this.getData();
+         return ii ? Array.isArray(ii) ? ii.length / (this.byteStride / 4) - this.byteOffset / 4 : (ii.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(ii, ui, Ui, ei, Ri, mi, Si, Pi, Di, Zi) {
+         let Xi, Qi = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L121-L122) · [Before (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L221-L224)

```diff
-       getId(VV) {
-         var GV;
-         if (!VV) return -1;
-         return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (Gi._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L124-L125) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L226-L227)

```diff
-       QJ(VV) {
-         return this.idNodeMap.get(VV) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L127-L128) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L130-L131) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L232-L233)

```diff
-       getMeta(VV) {
-         return this.nodeMetaMap.get(VV) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L133-L134) · [Before (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L235-L237)

```diff
-       removeNodeFromMap(VV) {
-         const GV = this.getId(VV);
-         this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
+       getData() {
+         return this._buffer.getData()
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L136-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L136-L138) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L239-L240)

```diff
-       has(VV) {
-         return this.idNodeMap.has(VV)
+       getFloatData(ii, ui) {
+         const Ui = this.getData();
+         return Ui ? (0, Wi.m)(Ui, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ii, ui) : null
```

#### 14. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L140-L141) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L242-L243)

```diff
-       hasNode(VV) {
-         return this.nodeMetaMap.has(VV)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 15. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L143-L144) · [Before (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L245-L247)

```diff
-       add(VV, GV) {
-         const FV = GV.id;
-         this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 16. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L146-L147) · [Before (L249-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L249-L255)

```diff
-       replace(VV, GV) {
-         const FV = this.QJ(VV);
-         if (FV) {
-           const VV = this.nodeMetaMap.get(FV);
-           VV && this.nodeMetaMap.set(GV, VV)
-         }
-         this.idNodeMap.set(VV, GV)
+       getStrideSize() {
+         return this.byteStride / (0, Wi.p)(this.type)
```

#### 17. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L149-L150) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       eUi() {
+         return this.byteOffset / (0, Wi.p)(this.type)
```

#### 18. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L260-L276` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L152-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L152-L179) · [Before (L260-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L260-L276)

```diff
-     }
- 
-     function cV() {
-       return new TV
-     }
- 
-     function pV(VV) {
-       let {
-         element: GV,
-         maskInputOptions: FV,
-         tagName: kV,
-         type: iV,
-         value: lV,
-         maskInputFn: fV
-       } = VV, KV = lV || "";
-       const yV = iV && aV(iV);
- ... (1 more removed lines; see GitHub link above)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Wi.p)(this.type) : this._size
+       }
+       getIsInstanced() {
+         return this._instanced
+       }
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(ii) {
+         this._buffer.create(ii), this._alignBuffer()
+       }
+       update(ii) {
+         this._buffer.update(ii), this._alignBuffer()
+       }
+       updateDirectly(ii, ui) {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L280` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L183-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L183-L204) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L280)

```diff
-       return VV.toLowerCase()
+       switch (ii) {
+         case Gi.UVKind:
+         case Gi.UV2Kind:
+         case Gi.UV3Kind:
+         case Gi.UV4Kind:
+         case Gi.UV5Kind:
+         case Gi.UV6Kind:
+           return 2;
+         case Gi.NormalKind:
+         case Gi.PositionKind:
+           return 3;
+         case Gi.ColorKind:
+         case Gi.ColorInstanceKind:
+         case Gi.MatricesIndicesKind:
+         case Gi.MatricesIndicesExtraKind:
+         case Gi.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L285-L286` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L208) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L285-L286)

```diff
-       const GV = VV.type;
-       return VV.hasAttribute("data-rr-is-password") ? "password" : GV ? aV(GV) : null
+       return ii instanceof Int8Array ? Gi.BYTE : ii instanceof Uint8Array ? Gi.UNSIGNED_BYTE : ii instanceof Int16Array ? Gi.SHORT : ii instanceof Uint16Array ? Gi.UNSIGNED_SHORT : ii instanceof Int32Array ? Gi.INT : ii instanceof Uint32Array ? Gi.UNSIGNED_INT : Gi.FLOAT
```

#### 21. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L289-L294` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L224-L251) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L289-L294)

```diff
-     function DV(VV, GV) {
-       let FV;
-       try {
-         FV = new URL(VV, GV ?? window.location.href)
-       } catch (iV) {
-         return null
+     function Wi(ii, ui, Ui, ei) {
+       switch (ui) {
+         case 5120: {
+           let ui = ii.getInt8(Ui);
+           return ei && (ui = Math.max(ui / 127, -1)), ui
+         }
+         case 5121: {
+           let ui = ii.getUint8(Ui);
+           return ei && (ui /= 255), ui
+         }
+         case 5122: {
+           let ui = ii.getInt16(Ui, !0);
+           return ei && (ui = Math.max(ui / 32767, -1)), ui
+         }
+         case 5123: {
+           let ui = ii.getUint16(Ui, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L304-L319` → after: `L255-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L255-L283) · [Before (L304-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L304-L319)

```diff
-     function uV(VV, GV) {
-       return (VV || "").replace(CV, ((VV, FV, kV, iV, lV, fV) => {
-         const KV = kV || lV || fV,
-           yV = FV || iV || "";
-         if (!KV) return VV;
-         if (UV.test(KV) || JV.test(KV)) return `url(${yV}${KV}${yV})`;
-         if (EV.test(KV)) return `url(${yV}${KV}${yV})`;
-         if ("/" === KV[0]) return `url(${yV}${function(VV){let GV="";return GV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],GV=GV.split("?")[0],GV}(GV)+KV}${yV})`;
-         const IV = KV.split("#")[0],
-           dV = KV.substring(IV.length),
-           XV = GV.split("#")[0].split("/"),
-           MV = IV.split("/");
-         XV.pop();
-         for (const GV of MV) "." !== GV && (".." === GV ? XV.pop() : XV.push(GV));
-         return `url(${yV}${XV.join("/")}${dV}${yV})`
-       }))
+     function mi(ii, ui, Ui, ei, Wi) {
+       switch (ui) {
+         case 5120:
+           ei && (Wi = Math.round(127 * Wi)), ii.setInt8(Ui, Wi);
+           break;
+         case 5121:
+           ei && (Wi = Math.round(255 * Wi)), ii.setUint8(Ui, Wi);
+           break;
+         case 5122:
+           ei && (Wi = Math.round(32767 * Wi)), ii.setInt16(Ui, Wi, !0);
+           break;
+         case 5123:
+           ei && (Wi = Math.round(65535 * Wi)), ii.setUint16(Ui, Wi, !0);
+           break;
+         case 5131:
+           ii.setUint16(Ui, (0, Ri.f)(Wi), !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L326` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L287-L301) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.replace(WV, "") : VV.replace(ZV, "$1")
+       switch (ii) {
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
+           throw new Error(`Invalid type '${ii}'`)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L329-L375` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L304-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L304-L314) · [Before (L329-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L329-L375)

```diff
-     function SV(VV, GV) {
-       return function(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kV = Array.from(GV.childNodes),
-           iV = [];
-         let lV = 0;
-         if (kV.length > 1 && VV && "string" === typeof VV) {
-           let GV = vV(VV, FV);
-           const fV = GV.length / VV.length;
-           for (let KV = 1; KV < kV.length; KV++)
-             if (kV[KV].textContent && "string" === typeof kV[KV].textContent) {
-               const yV = vV(kV[KV].textContent, FV),
-                 IV = 100;
-               let dV = 3;
-               for (; dV < yV.length && (yV[dV].match(/[a-zA-Z0-9]/) || -1 !== yV.indexOf(yV.substring(0, dV), 1)); dV++);
-               for (; dV < yV.length; dV++) {
- ... (31 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui, ei, Ri, Gi, Ii, vi) {
+       const Si = new Array(ei),
+         Pi = new Array(ei);
+       if (ii instanceof Array) {
+         let Ri = ui / 4;
+         const Wi = Ui / 4;
+         for (let ui = 0; ui < Gi; ui += ei) {
+           for (let ui = 0; ui < ei; ui++) Si[ui] = Pi[ui] = ii[Ri + ui];
+           vi(Pi, ui);
+           for (let ui = 0; ui < ei; ui++) Si[ui] !== Pi[ui] && (ii[Ri + ui] = Pi[ui]);
+           Ri += Wi
```

#### 25. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L377-L404` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L316-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L316-L325) · [Before (L377-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L377-L404)

```diff
-         return iV.push(VV), iV
-       }(VV, GV).join("/* rr_split */")
-     }
-     let PV = 1;
-     const HV = new RegExp("[^a-z0-9-_:]");
- 
-     function nV() {
-       return PV++
-     }
-     let xV, sV;
-     const NV = /^[^ \t\n\r\u000c]+/,
-       zV = /^[, \t\n\r\u000c]+/;
-     const bV = new WeakMap;
- 
-     function hV(VV, GV) {
-       return GV && "" !== GV.trim() ? VG(VV, GV) : GV
- ... (12 more removed lines; see GitHub link above)
+       } else {
+         const Di = ArrayBuffer.isView(ii) ? new DataView(ii.buffer, ii.byteOffset, ii.byteLength) : new DataView(ii),
+           Zi = li(Ri);
+         for (let ii = 0; ii < Gi; ii += ei) {
+           for (let ii = 0, Ui = ui; ii < ei; ii++, Ui += Zi) Si[ii] = Pi[ii] = Wi(Di, Ri, Ui, Ii);
+           vi(Pi, ii);
+           for (let ii = 0, Ui = ui; ii < ei; ii++, Ui += Zi) Si[ii] !== Pi[ii] && mi(Di, Ri, Ui, Ii, Pi[ii]);
+           ui += Ui
+         }
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L407-L415` → after: `L328-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L328-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L328-L340) · [Before (L407-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L407-L415)

```diff
-     function GG(VV, GV, FV, kV) {
-       return kV ? "src" === FV || "href" === FV && ("use" !== GV || "#" !== kV[0]) || "xlink:href" === FV && "#" !== kV[0] || "background" === FV && ["table", "td", "th"].includes(GV) ? hV(VV, kV) : "srcset" === FV ? function(VV, GV) {
-         if ("" === GV.trim()) return GV;
-         let FV = 0;
- 
-         function kV(VV) {
-           let kV;
-           const iV = VV.exec(GV.substring(FV));
-           return iV ? (kV = iV[0], FV += kV.length, kV) : ""
+     function Ii(ii, ui, Ui, Ri, Wi, mi, Ii, vi) {
+       const Si = ui * li(Ui),
+         Pi = Ii * ui;
+       if (5126 !== Ui || Wi !== Si) {
+         const ei = new Float32Array(Pi);
+         return Gi(ii, Ri, Wi, ui, Ui, Pi, mi, ((ii, Ui) => {
+           for (let Ri = 0; Ri < ui; Ri++) ei[Ui + Ri] = ii[Ri]
+         })), ei
+       }
+       if (!(ii instanceof Array || ii instanceof Float32Array) || 0 !== Ri || ii.length !== Pi) {
+         if (ii instanceof Array) {
+           const ui = Ri / 4;
+           return ii.slice(ui, ui + Pi)
```

#### 27. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L417-L441` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L342-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L342-L344) · [Before (L417-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L417-L441)

```diff
-         const iV = [];
-         for (; kV(zV), !(FV >= GV.length);) {
-           let lV = kV(NV);
-           if ("," === lV.slice(-1)) lV = hV(VV, lV.substring(0, lV.length - 1)), iV.push(lV);
-           else {
-             let kV = "";
-             lV = hV(VV, lV);
-             let fV = !1;
-             for (;;) {
-               const VV = GV.charAt(FV);
-               if ("" === VV) {
-                 iV.push((lV + kV).trim());
-                 break
-               }
-               if (fV) ")" === VV && (fV = !1);
-               else {
- ... (9 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(ii)) {
+           const ui = ii.byteOffset + Ri;
+           return 0 !== (3 & ui) && (ei.d.Warn("Float array must be aligned to 4-bytes border"), vi = !0), vi ? new Float32Array(ii.buffer.slice(ui, ui + Pi * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ii.buffer, ui, Pi)
```

#### 28. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L443-L456` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L346) · [Before (L443-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L443-L456)

```diff
-         return iV.join(", ")
-       }(VV, kV) : "style" === FV ? uV(kV, VG(VV)) : "object" === GV && "data" === FV ? hV(VV, kV) : kV : kV
-     }
- 
-     function FG(VV, GV, FV) {
-       return ["video", "audio"].includes(VV) && "autoplay" === aV(GV)
-     }
- 
-     function kG(VV, GV, FV) {
-       if (!VV) return !1;
-       if (VV.nodeType !== VV.ELEMENT_NODE) return !!FV && kG(wV.parentNode(VV), GV, FV);
-       for (let kV = VV.classList.length; kV--;) {
-         const FV = VV.classList[kV];
-         if (GV.test(FV)) return !0
+         return new Float32Array(ii, Ri, Pi)
```

#### 29. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L458` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L348) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L458)

```diff
-       return !!FV && kG(wV.parentNode(VV), GV, FV)
+       return vi ? ii.slice() : ii
```

#### 30. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L461-L467` → after: `L351-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L351-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L351-L387) · [Before (L461-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L461-L467)

```diff
-     function iG(VV, GV, FV, kV) {
-       let iV;
-       if (oV(VV)) {
-         if (iV = VV, !wV.childNodes(iV).length) return !1
-       } else {
-         if (null === wV.parentElement(VV)) return !1;
-         iV = wV.parentElement(VV)
+     function vi(ii, ui, Ui, Ri, Wi, mi, Ii) {
+       const vi = li(Ui),
+         Si = function(ii) {
+           switch (ii) {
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

#### 31. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L469-L694` → after: `L389-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L389-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L389-L400) · [Before (L469-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L469-L694)

```diff
-       try {
-         if ("string" === typeof GV) {
-           if (kV) {
-             if (iV.closest(`.${GV}`)) return !0
-           } else if (iV.classList.contains(GV)) return !0
-         } else if (kG(iV, GV, kV)) return !0;
-         if (FV)
-           if (kV) {
-             if (iV.closest(FV)) return !0
-           } else if (iV.matches(FV)) return !0
-       } catch (lV) {}
-       return !1
-     }
- 
-     function lG(VV, GV) {
-       const {
- ... (210 more removed lines; see GitHub link above)
+       let Di, Zi = Ri;
+       ArrayBuffer.isView(ii) ? (Di = ii.buffer, Zi += ii.byteOffset) : Di = ii;
+       if (Zi + (mi - 1) * Wi + ui * vi > Di.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const Xi = ui * vi;
+       if (Wi < Xi) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (Wi !== Xi) {
+         const ii = new Si(Pi),
+           Ui = new Uint8Array(Di, Zi),
+           ei = new Uint8Array(ii.buffer),
+           Ri = ui * vi;
+         for (let ui = 0, li = 0, Gi = 0; ui < mi; ui++, li += Wi, Gi += Ri) ei.set(Ui.subarray(li, li + Ri), Gi);
+         return ii
```

#### 32. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L698-L699` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L405-L423) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L698-L699)

```diff
-     function fG(VV) {
-       return void 0 === VV || null === VV ? "" : VV.toLowerCase()
+     function Si(ii, ui, Ui, Ri, Wi, mi, Ii, vi) {
+       const Si = ui * li(Ui),
+         Pi = Ii * ui;
+       if (vi.length !== Pi) throw new Error("Output length is not valid");
+       if (5126 === Ui && Wi === Si)
+         if (ii instanceof Array) {
+           const ui = Ri / 4;
+           vi.set(ii, ui)
+         } else if (ArrayBuffer.isView(ii)) {
+         const ui = ii.byteOffset + Ri;
+         if (0 !== (3 & ui)) return ei.d.Warn("Float array must be aligned to 4-bytes border"), void vi.set(new Float32Array(ii.buffer.slice(ui, ui + Pi * Float32Array.BYTES_PER_ELEMENT)));
+         const Ui = new Float32Array(ii.buffer, ui, Pi);
+         vi.set(Ui)
+       } else {
+         const ui = new Float32Array(ii, Ri, Pi);
+         vi.set(ui)
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L703-L715` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L427-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L427-L430) · [Before (L703-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L703-L715)

```diff
-       return !0 === VV || "all" === VV ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === VV,
-         headMetaDescKeywords: "all" === VV,
-         headTitleMutations: "all" === VV
-       } : VV || {}
+       const ui = ii.buffer;
+       if (ui instanceof ArrayBuffer) return ii;
+       const Ui = new ArrayBuffer(ii.byteLength);
+       return new Uint8Array(Ui).set(new Uint8Array(ui, ii.byteOffset, ii.byteLength)), Ui
```

#### 34. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L717-L839` → after: `L432-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L432-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L432-L442) · [Before (L717-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L717-L839)

```diff
- 
-     function yG(VV, GV) {
-       const {
-         doc: FV,
-         mirror: kV,
-         blockClass: iV,
-         blockSelector: lV,
-         maskTextClass: fV,
-         maskTextSelector: KV,
-         skipChild: IV = !1,
-         inlineStylesheet: dV = !0,
-         maskInputOptions: XV = {},
-         maskTextFn: MV,
-         maskInputFn: LV,
-         slimDOMOptions: jV,
-         dataURLOptions: RV = {},
- ... (107 more removed lines; see GitHub link above)
+   },
+   43373: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => ei
+     });
+     class ei {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = ei._Counter++
```

#### 35. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L937-L957` → after: `L445-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L445-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L445-L493) · [Before (L937-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L937-L957)

```diff
-     const IG = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       dG = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(VV) {
-             VV.params.match(IG) && (VV.params = VV.params.replace(IG, "$1-$2"))
-           }
-         })
-       },
-       XG = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const VV = [];
-           return {
-             Rule: function(GV) {
- ... (5 more removed lines; see GitHub link above)
+     ei._Counter = 0
+   },
+   43665: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Xi
+     });
+     var ei = Ui(43458),
+       Ri = Ui(43462),
+       Wi = Ui(43575),
+       mi = Ui(43262),
+       li = Ui(43414),
+       Gi = Ui(43672),
+       Ii = Ui(43288),
+       vi = Ui(43322),
+       Si = Ui(43675),
+       Pi = Ui(43640),
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L959-L1070` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L495-L496) · [Before (L959-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L959-L1070)

```diff
-       };
- 
-     function MG(VV) {
-       return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
-     }
- 
-     function LG(VV) {
-       if (VV.__esModule) return VV;
-       var GV = VV.default;
-       if ("function" == typeof GV) {
-         var FV = function VV() {
-           return this instanceof VV ? Reflect.construct(GV, arguments, this.constructor) : GV.apply(this, arguments)
-         };
-         FV.prototype = GV.prototype
-       } else FV = {};
-       return Object.defineProperty(FV, "__esModule", {
- ... (96 more removed lines; see GitHub link above)
+         set position(ii) {
+           this._position = ii
```

#### 37. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1072-L1074` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L498-L499) · [Before (L1072-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1072-L1074)

```diff
-         toString() {
-           let VV = this.showSourceCode();
-           return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
+         set upVector(ii) {
+           this._upVector = ii
```

#### 38. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1076-L1104` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L501-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L501-L502) · [Before (L1076-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1076-L1104)

```diff
-       }
-       return YG = FV, FV.default = FV, YG
-     }
-     var OG, tG, qG, AG, TG, cG, pG, aG, BG, mG, DG, CG, UG, JG, EG, uG, rG, ZG, WG, vG, SG, PG, HG, nG, xG, sG, NG, zG, bG, hG, QG, VF, GF, FF, kF, iF, lF, fF, KF, yF, IF, dF, XF, MF, LF, jF, RF, eF, gF, YF, wF, oF, OF, tF = {};
- 
-     function qF() {
-       return OG || (OG = 1, tF.isClean = Symbol("isClean"), tF.my = Symbol("my")), tF
-     }
- 
-     function AF() {
-       if (qG) return tG;
-       qG = 1;
-       const VV = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get upVector() {
+           return this._upVector
```

#### 39. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1106-L1109` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L504-L506) · [Before (L1106-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1106-L1109)

```diff
-         atrule(VV, GV) {
-           let FV = "@" + VV.name,
-             kV = VV.params ? this.rawValue(VV, "params") : "";
-           if ("undefined" !== typeof VV.raws.afterName ? FV += VV.raws.afterName : kV && (FV += " "), VV.nodes) this.block(VV, FV + kV);
+         get screenArea() {
+           let ui, Ui;
+           if (this.mode === ii.PERSPECTIVE_CAMERA) this.fovMode === ii.FOVMODE_VERTICAL_FIXED ? (Ui = 2 * this.minZ * Math.tan(this.fov / 2), ui = this.FX().getAspectRatio(this) * Ui) : (ui = 2 * this.minZ * Math.tan(this.fov / 2), Ui = ui / this.FX().getAspectRatio(this));
```

#### 40. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1111-L1124` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L508-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L508-L510) · [Before (L1111-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1111-L1124)

```diff
-             let iV = (VV.raws.between || "") + (GV ? ";" : "");
-             this.builder(FV + kV + iV, VV)
-           }
-         }
-         beforeAfter(VV, GV) {
-           let FV;
-           FV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === GV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
-           let kV = VV.parent,
-             iV = 0;
-           for (; kV && "root" !== kV.type;) iV += 1, kV = kV.parent;
-           if (FV.includes("\n")) {
-             let GV = this.raw(VV, null, "indent");
-             if (GV.length)
-               for (let VV = 0; VV < iV; VV++) FV += GV
+             const ii = this.FX().getRenderWidth() / 2,
+               ei = this.FX().getRenderHeight() / 2;
+             ui = (this.orthoRight ?? ii) - (this.orthoLeft ?? -ii), Ui = (this.orthoTop ?? ei) - (this.orthoBottom ?? -ei)
```

#### 41. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1126` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L512) · [Before (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1126)

```diff
-           return FV
+           return ui * Ui
```

#### 42. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1128-L1130` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L514-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L514-L516) · [Before (L1128-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1128-L1130)

```diff
-         block(VV, GV) {
-           let FV, kV = this.raw(VV, "between", "beforeOpen");
-           this.builder(GV + kV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), FV = this.raw(VV, "after")) : FV = this.raw(VV, "after", "emptyBody"), FV && this.builder(FV), this.builder("}", VV, "end")
+         set orthoLeft(ii) {
+           this._orthoLeft = ii;
+           for (const ui of this._rigCameras) ui.orthoLeft = ii
```

#### 43. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1132-L1140` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L518-L519) · [Before (L1132-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1132-L1140)

```diff
-         body(VV) {
-           let GV = VV.nodes.length - 1;
-           for (; GV > 0 && "comment" === VV.nodes[GV].type;) GV -= 1;
-           let FV = this.raw(VV, "semicolon");
-           for (let kV = 0; kV < VV.nodes.length; kV++) {
-             let iV = VV.nodes[kV],
-               lV = this.raw(iV, "before");
-             lV && this.builder(lV), this.stringify(iV, GV !== kV || FV)
-           }
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 44. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1142-L1145` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L521-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L521-L523) · [Before (L1142-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1142-L1145)

```diff
-         comment(VV) {
-           let GV = this.raw(VV, "left", "commentLeft"),
-             FV = this.raw(VV, "right", "commentRight");
-           this.builder("/*" + GV + VV.text + FV + "*/", VV)
+         set orthoRight(ii) {
+           this._orthoRight = ii;
+           for (const ui of this._rigCameras) ui.orthoRight = ii
```

#### 45. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1147-L1150` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L525-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L525-L526) · [Before (L1147-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1147-L1150)

```diff
-         decl(VV, GV) {
-           let FV = this.raw(VV, "between", "colon"),
-             kV = VV.prop + FV + this.rawValue(VV, "value");
-           VV.important && (kV += VV.raws.important || " !important"), GV && (kV += ";"), this.builder(kV, VV)
+         get orthoRight() {
+           return this._orthoRight
```

#### 46. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1152-L1153` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L528-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L528-L530) · [Before (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1152-L1153)

```diff
-         document(VV) {
-           this.body(VV)
+         set orthoBottom(ii) {
+           this._orthoBottom = ii;
+           for (const ui of this._rigCameras) ui.orthoBottom = ii
```

#### 47. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1155-L1174` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L532-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L532-L533) · [Before (L1155-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1155-L1174)

```diff
-         raw(GV, FV, kV) {
-           let iV;
-           if (kV || (kV = FV), FV && (iV = GV.raws[FV], "undefined" !== typeof iV)) return iV;
-           let lV = GV.parent;
-           if ("before" === kV) {
-             if (!lV || "root" === lV.type && lV.first === GV) return "";
-             if (lV && "document" === lV.type) return ""
-           }
-           if (!lV) return VV[kV];
-           let fV = GV.root();
-           if (fV.rawCache || (fV.rawCache = {}), "undefined" !== typeof fV.rawCache[kV]) return fV.rawCache[kV];
-           if ("before" === kV || "after" === kV) return this.beforeAfter(GV, kV);
-           {
-             let VV = "raw" + ((KV = kV)[0].toUpperCase() + KV.slice(1));
-             this[VV] ? iV = this[VV](fV, GV) : fV.walk((VV => {
-               if (iV = VV.raws[FV], "undefined" !== typeof iV) return !1
- ... (4 more removed lines; see GitHub link above)
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 48. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1176-L1180` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L535-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L535-L537) · [Before (L1176-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1176-L1180)

```diff
-         rawBeforeClose(VV) {
-           let GV;
-           return VV.walk((VV => {
-             if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return GV = VV.raws.after, GV.includes("\n") && (GV = GV.replace(/[^\n]+$/, "")), !1
-           })), GV && (GV = GV.replace(/\S/g, "")), GV
+         set orthoTop(ii) {
+           this._orthoTop = ii;
+           for (const ui of this._rigCameras) ui.orthoTop = ii
```

#### 49. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1182-L1186` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L539-L540) · [Before (L1182-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1182-L1186)

```diff
-         rawBeforeComment(VV, GV) {
-           let FV;
-           return VV.walkComments((VV => {
-             if ("undefined" !== typeof VV.raws.before) return FV = VV.raws.before, FV.includes("\n") && (FV = FV.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof FV ? FV = this.raw(GV, null, "beforeDecl") : FV && (FV = FV.replace(/\S/g, "")), FV
+         get orthoTop() {
+           return this._orthoTop
```

#### 50. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1188-L1192` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L542-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L542-L544) · [Before (L1188-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1188-L1192)

```diff
-         rawBeforeDecl(VV, GV) {
-           let FV;
-           return VV.walkDecls((VV => {
-             if ("undefined" !== typeof VV.raws.before) return FV = VV.raws.before, FV.includes("\n") && (FV = FV.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof FV ? FV = this.raw(GV, null, "beforeRule") : FV && (FV = FV.replace(/\S/g, "")), FV
+         setFocalLength(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(ui / (2 * ii))
```

#### 51. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1194-L1198` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L546-L547) · [Before (L1194-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1194-L1198)

```diff
-         rawBeforeOpen(VV) {
-           let GV;
-           return VV.walk((VV => {
-             if ("decl" !== VV.type && (GV = VV.raws.between, "undefined" !== typeof GV)) return !1
-           })), GV
+         get inertia() {
+           return this._baseInertia
```

#### 52. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1200-L1204` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L549-L550) · [Before (L1200-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1200-L1204)

```diff
-         rawBeforeRule(VV) {
-           let GV;
-           return VV.walk((FV => {
-             if (FV.nodes && (FV.parent !== VV || VV.first !== FV) && "undefined" !== typeof FV.raws.before) return GV = FV.raws.before, GV.includes("\n") && (GV = GV.replace(/[^\n]+$/, "")), !1
-           })), GV && (GV = GV.replace(/\S/g, "")), GV
+         set inertia(ii) {
+           this._baseInertia = ii
```

#### 53. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1206-L1210` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L552-L554) · [Before (L1206-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1206-L1210)

```diff
-         rawColon(VV) {
-           let GV;
-           return VV.walkDecls((VV => {
-             if ("undefined" !== typeof VV.raws.between) return GV = VV.raws.between.replace(/[^\s:]/g, ""), !1
-           })), GV
+         set mode(ii) {
+           this._mode = ii;
+           for (const ui of this._rigCameras) ui.mode = ii
```

#### 54. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1212-L1216` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L556-L557) · [Before (L1212-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1212-L1216)

```diff
-         rawEmptyBody(VV) {
-           let GV;
-           return VV.walk((VV => {
-             if (VV.nodes && 0 === VV.nodes.length && (GV = VV.raws.after, "undefined" !== typeof GV)) return !1
-           })), GV
+         get mode() {
+           return this._mode
```

#### 55. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1218-L1227` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L559-L560) · [Before (L1218-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1218-L1227)

```diff
-         rawIndent(VV) {
-           if (VV.raws.indent) return VV.raws.indent;
-           let GV;
-           return VV.walk((FV => {
-             let kV = FV.parent;
-             if (kV && kV !== VV && kV.parent && kV.parent === VV && "undefined" !== typeof FV.raws.before) {
-               let VV = FV.raws.before.split("\n");
-               return GV = VV[VV.length - 1], GV = GV.replace(/\S/g, ""), !1
-             }
-           })), GV
+         get hasMoved() {
+           return this._hasMoved
```

#### 56. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1229-L1233` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L562-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L562-L564) · [Before (L1229-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1229-L1233)

```diff
-         rawSemicolon(VV) {
-           let GV;
-           return VV.walk((VV => {
-             if (VV.nodes && VV.nodes.length && "decl" === VV.last.type && (GV = VV.raws.semicolon, "undefined" !== typeof GV)) return !1
-           })), GV
+         constructor(ui, Ui, Ri) {
+           let Gi = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, Di.d)(), super(ui, Ri, !1), this.inputs = (0, ei.h)(this, Ei), this._position = (0, ei.h)(this, fi, li.p.Zero()), this._upVector = ((0, ei.h)(this, Ni), (0, ei.h)(this, yi, li.p.Up())), this.oblique = ((0, ei.h)(this, Ki), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1235-L1238` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L566-L567) · [Before (L1235-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1235-L1238)

```diff
-         rawValue(VV, GV) {
-           let FV = VV[GV],
-             kV = VV.raws[GV];
-           return kV && kV.value === FV ? kV.raw : FV
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 58. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1240-L1241` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L569-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L569-L570) · [Before (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1240-L1241)

```diff
-         root(VV) {
-           this.body(VV), VV.raws.after && this.builder(VV.raws.after)
+         hasStateStored() {
+           return !!this._stateStored
```

#### 59. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1243-L1244` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L572-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L572-L573) · [Before (L1243-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1243-L1244)

```diff
-         rule(VV) {
-           this.block(VV, this.rawValue(VV, "selector")), VV.raws.ownSemicolon && this.builder(VV.raws.ownSemicolon, VV, "end")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 60. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1246-L1248` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L575-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L575-L576) · [Before (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1246-L1248)

```diff
-         stringify(VV, GV) {
-           if (!this[VV.type]) throw new Error("Unknown AST node type " + VV.type + ". Maybe you need to change PostCSS stringifier.");
-           this[VV.type](VV, GV)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 61. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1250-L1280` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L578-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L578-L579) · [Before (L1250-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1250-L1280)

```diff
-       }
-       return tG = GV, GV.default = GV, tG
-     }
- 
-     function TF() {
-       if (TG) return AG;
-       TG = 1;
-       let VV = AF();
- 
-       function GV(GV, FV) {
-         new VV(FV).stringify(GV)
-       }
-       return AG = GV, GV.default = GV, AG
-     }
- 
-     function cF() {
- ... (15 more removed lines; see GitHub link above)
+         getClassName() {
+           return "HD"
```

#### 62. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1282-L1298` → after: `L581-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L581-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L581-L584) · [Before (L1282-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1282-L1298)

```diff
-         return FV
-       }
-       class fV {
-         constructor() {
-           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[VV] = !1, this[GV] = !0;
-           for (let VV in FV)
-             if ("nodes" === VV) {
-               this.nodes = [];
-               for (let GV of FV[VV]) "function" === typeof GV.clone ? this.append(GV.clone()) : this.append(GV)
-             } else this[VV] = FV[VV]
-         }
-         addToError(VV) {
-           if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
-             let GV = this.source;
-             VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${GV.input.from}:${GV.start.line}:${GV.start.column}$&`)
- ... (1 more removed lines; see GitHub link above)
+         toString(ii) {
+           let ui = "Name: " + this.name;
+           if (ui += ", type: " + this.getClassName(), this.animations)
+             for (let Ui = 0; Ui < this.animations.length; Ui++) ui += ", animation[0]: " + this.animations[Ui].toString(ii);
```

#### 63. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1301-L1302` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L587-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L587-L589) · [Before (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1301-L1302)

```diff
-         after(VV) {
-           return this.parent.insertAfter(this, VV), this
+         applyVerticalCorrection() {
+           const ii = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -ii.x : ii.x
```

#### 64. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1304-L1307` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L591-L592) · [Before (L1304-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1304-L1307)

```diff
-         assign() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let GV in VV) this[GV] = VV[GV];
-           return this
+         get globalPosition() {
+           return this._globalPosition
```

#### 65. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1309-L1310` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L594-L595) · [Before (L1309-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1309-L1310)

```diff
-         before(VV) {
-           return this.parent.insertBefore(this, VV), this
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 66. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1312-L1313` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L597-L598) · [Before (L1312-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1312-L1313)

```diff
-         cleanRaws(VV) {
-           delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
+         isActiveMesh(ii) {
+           return -1 !== this._activeMeshes.indexOf(ii)
```

#### 67. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1315-L1319` → after: `L600-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L600-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L600-L605) · [Before (L1315-L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1315-L1319)

```diff
-         clone() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             GV = lV(this);
-           for (let FV in VV) GV[FV] = VV[FV];
-           return GV
+         isReady() {
+           let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (ii)
+             for (const ui of this._postProcesses)
+               if (ui && !ui.isReady()) return !1;
+           return super.isReady(ii)
```

#### 68. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1321-L1346` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L607-L608) · [Before (L1321-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1321-L1346)

```diff
-         cloneAfter() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             GV = this.clone(VV);
-           return this.parent.insertAfter(this, GV), GV
-         }
-         cloneBefore() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             GV = this.clone(VV);
-           return this.parent.insertBefore(this, GV), GV
-         }
-         error(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: FV,
-               start: kV
- ... (10 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = new li.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new li.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 69. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1348-L1352` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L610-L611) · [Before (L1348-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (VV, GV) => "proxyOf" === GV ? VV : "root" === GV ? () => VV.root().toProxy() : VV[GV],
-             set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "prop" !== GV && "value" !== GV && "name" !== GV && "params" !== GV && "important" !== GV && "text" !== GV || VV.markDirty()), !0)
-           }
+         _updateCache(ii) {
+           ii || super._updateCache(), this._cache.position.aii(this.position), this._cache.upVector.aii(this.upVector)
```

#### 70. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1354-L1359` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L613-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L613-L614) · [Before (L1354-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1354-L1359)

```diff
-         markDirty() {
-           if (this[VV]) {
-             this[VV] = !1;
-             let GV = this;
-             for (; GV = GV.parent;) GV[VV] = !1
-           }
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 71. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1361-L1364` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L616-L617) · [Before (L1361-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let VV = this.parent.index(this);
-           return this.parent.nodes[VV + 1]
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 72. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1366-L1372` → after: `L619-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L619-L624) · [Before (L1366-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1366-L1372)

```diff
-         positionBy(VV, GV) {
-           let FV = this.source.start;
-           if (VV.index) FV = this.positionInside(VV.index, GV);
-           else if (VV.word) {
-             let kV = (GV = this.toString()).indexOf(VV.word); - 1 !== kV && (FV = this.positionInside(kV, GV))
-           }
-           return FV
+         _isSynchronizedProjectionMatrix() {
+           const ui = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let Ui = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === ui;
+           if (!Ui) return !1;
+           const ei = this.FX();
+           return this.mode === ii.PERSPECTIVE_CAMERA ? Ui = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === ei.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Ui = this._cache.orthoLeft == … [truncated]
```

#### 73. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1374-L1417` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L626-L629) · [Before (L1374-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1374-L1417)

```diff
-         positionInside(VV, GV) {
-           let FV = GV || this.toString(),
-             kV = this.source.start.column,
-             iV = this.source.start.line;
-           for (let lV = 0; lV < VV; lV++) "\n" === FV[lV] ? (kV = 1, iV += 1) : kV += 1;
-           return {
-             column: kV,
-             line: iV
-           }
-         }
-         prev() {
-           if (!this.parent) return;
-           let VV = this.parent.index(this);
-           return this.parent.nodes[VV - 1]
-         }
-         rangeBy(VV) {
- ... (28 more removed lines; see GitHub link above)
+         attachControl(ii, ui) {}
+         detachControl(ii) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== ii.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
```

#### 74. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1419-L1420` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L631-L632) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1419-L1420)

```diff
-         raw(VV, GV) {
-           return (new kV).raw(this, VV, GV)
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
```

#### 75. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1422-L1423` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L634-L635) · [Before (L1422-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         get rigCameras() {
+           return this._rigCameras
```

#### 76. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1425-L1433` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L637-L638) · [Before (L1425-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1425-L1433)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let kV = this,
-               iV = !1;
-             for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
-             for (let VV of GV) VV === this ? iV = !0 : iV ? (this.parent.insertAfter(kV, VV), kV = VV) : this.parent.insertBefore(kV, VV);
-             iV || this.remove()
-           }
-           return this
+         get rigPostProcess() {
+           return this._rigPostProcess
```

#### 77. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1435-L1438` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L640-L643) · [Before (L1435-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1435-L1438)

```diff
-         root() {
-           let VV = this;
-           for (; VV.parent && "document" !== VV.parent.type;) VV = VV.parent;
-           return VV
+         _getFirstPostProcess() {
+           for (let ii = 0; ii < this._postProcesses.length; ii++)
+             if (null !== this._postProcesses[ii]) return this._postProcesses[ii];
+           return null
```

#### 78. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1440-L1463` → after: `L645-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L645-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L645-L654) · [Before (L1440-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1440-L1463)

```diff
-         toJSON(VV, GV) {
-           let FV = {},
-             kV = null == GV;
-           GV = GV || new Map;
-           let iV = 0;
-           for (let lV in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, lV)) continue;
-             if ("parent" === lV || "proxyCache" === lV) continue;
-             let VV = this[lV];
-             if (Array.isArray(VV)) FV[lV] = VV.map((VV => "object" === typeof VV && VV.toJSON ? VV.toJSON(null, GV) : VV));
-             else if ("object" === typeof VV && VV.toJSON) FV[lV] = VV.toJSON(null, GV);
-             else if ("source" === lV) {
-               let kV = GV.get(VV.input);
-               null == kV && (kV = iV, GV.set(VV.input, iV), iV++), FV[lV] = {
-                 end: VV.end,
-                 inputId: kV,
- ... (8 more removed lines; see GitHub link above)
+         _cascadePostProcessesToRigCams() {
+           const ii = this._getFirstPostProcess();
+           ii && ii.markTextureDirty();
+           for (let ui = 0, Ui = this._rigCameras.length; ui < Ui; ui++) {
+             const ii = this._rigCameras[ui],
+               Ui = ii._rigPostProcess;
+             if (Ui) {
+               "pass" === Ui.getEffectName() && (ii.isIntermediate = 0 === this._postProcesses.length), ii._postProcesses = this._postProcesses.slice(0).concat(Ui), Ui.markTextureDirty()
+             } else ii._postProcesses = this._postProcesses.slice(0)
+           }
```

#### 79. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1465-L1471` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L656-L658) · [Before (L1465-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1465-L1471)

```diff
-         toString() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV;
-           VV.stringify && (VV = VV.stringify);
-           let GV = "";
-           return VV(this, (VV => {
-             GV += VV
-           })), GV
+         attachPostProcess(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !ii.isReusable() && this._postProcesses.indexOf(ii) > -1 ? (Ii.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == ui || ui < 0 ? this._postProcesses.push(ii) : null === this._postProcesses[ui] ? this._postProcesses[ui] = ii : … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1473-L1478` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L660-L661) · [Before (L1473-L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1473-L1478)

```diff
-         warn(VV, GV, FV) {
-           let kV = {
-             node: this
-           };
-           for (let iV in FV) kV[iV] = FV[iV];
-           return VV.warn(GV, kV)
+         detachPostProcess(ii) {
+           const ui = this._postProcesses.indexOf(ii); - 1 !== ui && (this._postProcesses[ui] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
```

#### 81. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1480-L1481` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L663-L664) · [Before (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 82. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1483-L1496` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L666-L667) · [Before (L1483-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1483-L1496)

```diff
-       }
-       return cG = fV, fV.default = fV, cG
-     }
- 
-     function pF() {
-       if (BG) return aG;
-       BG = 1;
-       let VV = cF();
-       class GV extends VV {
-         constructor(VV) {
-           VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
-             ...VV,
-             value: String(VV.value)
-           }), super(VV), this.type = "decl"
+         _getViewMatrix() {
+           return li.d.Identity()
```

#### 83. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1498-L1499` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L669-L670) · [Before (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         getViewMatrix(ii) {
+           return !ii && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.aui().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1501-L1522` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L672-L673) · [Before (L1501-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1501-L1522)

```diff
-       }
-       return aG = GV, GV.default = GV, aG
-     }
- 
-     function aF() {
-       if (DG) return mG;
-       DG = 1;
-       return mG = {
-         nanoid: function() {
-           let VV = "",
-             GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; GV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return VV
-         },
-         customAlphabet: function(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (6 more removed lines; see GitHub link above)
+         freezeProjectionMatrix(ii) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== ii && (this._projectionMatrix = ii)
```

#### 85. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1524-L1556` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L675-L676) · [Before (L1524-L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1524-L1556)

```diff
-       }, mG
-     }
- 
-     function BF() {
-       if (UG) return CG;
-       UG = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: GV
-       } = gG, {
-         existsSync: FV,
-         readFileSync: kV
-       } = gG, {
-         dirname: iV,
-         join: lV
-       } = gG;
- ... (17 more removed lines; see GitHub link above)
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 86. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1558-L1559` → after: `L678-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L678-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L678-L693) · [Before (L1558-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1558-L1559)

```diff
-         getAnnotationURL(VV) {
-           return VV.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
+         getProjectionMatrix(ui) {
+           if (this._doNotComputeProjectionMatrix || !ui && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const Ui = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Ui, this._refreshFrustumPlanes = !0;
+           const ei = this.FX(),
+             Ri = this.aui(),
+             Wi = ei.useReverseDepthBuffer;
+           if (this.mode === ii.PERSPECTIVE_CAMERA) {
+             let ui;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = ei.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), ui = Ri.useRightHandedSystem ? li.d.PerspectiveFovRHToRef … [truncated]
+           } else {
+             const ii = ei.getRenderWidth() / 2,
+               ui = ei.getRenderHeight() / 2;
+             Ri.useRightHandedSystem ? this.oblique ? li.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ii, this.orthoRight ?? ii, this.orthoBottom ?? -ui, this.orthoTop ?? ui, Wi ? Ui : this.minZ, Wi ? this.minZ : Ui, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+           }
+           return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
```

#### 87. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1561-L1562` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L695-L696) · [Before (L1561-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1561-L1562)

```diff
-         isMap(VV) {
-           return "object" === typeof VV && ("string" === typeof VV.mappings || "string" === typeof VV._mappings || Array.isArray(VV.sections))
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 88. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1564-L1569` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L698-L699) · [Before (L1564-L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1564-L1569)

```diff
-         loadAnnotation(VV) {
-           let GV = VV.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!GV) return;
-           let FV = VV.lastIndexOf(GV.pop()),
-             kV = VV.indexOf("*/", FV);
-           FV > -1 && kV > -1 && (this.annotation = this.getAnnotationURL(VV.substring(FV, kV)))
+         _computeObliqueDistance(ii) {
+           return (this.radius || (this.target ? li.p.Distance(this.position, this.target) : this.position.length())) + ii
```

#### 89. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1571-L1572` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L701-L702) · [Before (L1571-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1571-L1572)

```diff
-         loadFile(VV) {
-           if (this.root = iV(VV), FV(VV)) return this.mapFile = VV, kV(VV, "utf-8").toString().trim()
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Pi.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Pi.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 90. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1574-L1596` → after: `L704-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L704-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L704-L709) · [Before (L1574-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1574-L1596)

```diff
-         loadMap(FV, kV) {
-           if (!1 === kV) return !1;
-           if (kV) {
-             if ("string" === typeof kV) return kV;
-             if ("function" !== typeof kV) {
-               if (kV instanceof VV) return GV.fromSourceMap(kV).toString();
-               if (kV instanceof GV) return kV.toString();
-               if (this.isMap(kV)) return JSON.stringify(kV);
-               throw new Error("Unsupported previous source map format: " + kV.toString())
-             } {
-               let VV = kV(FV);
-               if (VV) {
-                 let GV = this.loadFile(VV);
-                 if (!GV) throw new Error("Unable to load previous source map: " + VV.toString());
-                 return GV
-               }
- ... (7 more removed lines; see GitHub link above)
+         isInFrustum(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), ui && this.rigCameras.length > 0) {
+             let ui = !1;
+             for (const Ui of this.rigCameras) Ui._updateFrustumPlanes(), ui = ui || ii.isInFrustum(Ui._frustumPlanes);
+             return ui
```

#### 91. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1599-L1600` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L713-L714) · [Before (L1599-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1599-L1600)

```diff
-         startWith(VV, GV) {
-           return !!VV && VV.substr(0, GV.length) === GV
+         isCompletelyInFrustum(ii) {
+           return this._updateFrustumPlanes(), ii.isCompletelyInFrustum(this._frustumPlanes)
```

#### 92. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1602-L1603` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L716-L717) · [Before (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         getForwardRay() {
+           throw (0, vi.j)("Ray")
```

#### 93. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1605-L1636` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L719-L720) · [Before (L1605-L1636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1605-L1636)

```diff
-       }
-       return CG = fV, fV.default = fV, CG
-     }
- 
-     function mF() {
-       if (EG) return JG;
-       EG = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: GV
-       } = gG, {
-         fileURLToPath: FV,
-         pathToFileURL: kV
-       } = gG, {
-         isAbsolute: iV,
-         resolve: lV
- ... (16 more removed lines; see GitHub link above)
+         getForwardRayToRef(ii) {
+           throw (0, vi.j)("Ray")
```

#### 94. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1638-L1684` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L722-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L722-L726) · [Before (L1638-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1638-L1684)

```diff
-         error(VV, GV, FV) {
-           let iV, lV, fV, KV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (GV && "object" === typeof GV) {
-             let VV = GV,
-               kV = FV;
-             if ("number" === typeof VV.offset) {
-               let kV = this.fromOffset(VV.offset);
-               GV = kV.line, FV = kV.col
-             } else GV = VV.line, FV = VV.column;
-             if ("number" === typeof kV.offset) {
-               let VV = this.fromOffset(kV.offset);
-               lV = VV.line, fV = VV.col
-             } else lV = kV.line, fV = kV.column
-           } else if (!FV) {
-             let VV = this.fromOffset(GV);
-             GV = VV.line, FV = VV.col
- ... (31 more removed lines; see GitHub link above)
+         dispose(ui) {
+           let Ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.aui().stopAnimation(this), this.aui().removeCame … [truncated]
+             const ii = this._rigCameras.pop();
+             ii && ii.dispose()
```

#### 95. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1686-L1699` → after: `L728-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L728-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L728-L730) · [Before (L1686-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1686-L1699)

```diff
-           GV = FV[FV.length - 1];
-           let kV = 0;
-           if (VV >= GV) kV = FV.length - 1;
-           else {
-             let GV, iV = FV.length - 2;
-             for (; kV < iV;)
-               if (GV = kV + (iV - kV >> 1), VV < FV[GV]) iV = GV - 1;
-               else {
-                 if (!(VV >= FV[GV + 1])) {
-                   kV = GV;
-                   break
-                 }
-                 kV = GV + 1
-               }
+           if (this._parentContainer) {
+             const ii = this._parentContainer.cameras.indexOf(this);
+             ii > -1 && this._parentContainer.cameras.splice(ii, 1), this._parentContainer = null
```

#### 96. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1701-L1703` → after: `L732-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L732-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L732-L739) · [Before (L1701-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1701-L1703)

```diff
-           return {
-             col: VV - FV[kV] + 1,
-             line: kV + 1
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== ii.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let ii = this._postProcesses.length;
+             for (; --ii >= 0;) {
+               const ui = this._postProcesses[ii];
+               ui && ui.dispose(this)
+             }
```

#### 97. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1706-L1707` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L745-L746) · [Before (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1706-L1707)

```diff
-         mapResolve(VV) {
-           return /^\w+:\/\//.test(VV) ? VV : lV(this.map.consumer().sourceRoot || this.map.root || ".", VV)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 98. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1709-L1733` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L748-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L748-L749) · [Before (L1709-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1709-L1733)

```diff
-         origin(VV, GV, lV, fV) {
-           if (!this.map) return !1;
-           let KV, yV, IV = this.map.consumer(),
-             dV = IV.originalPositionFor({
-               column: GV,
-               line: VV
-             });
-           if (!dV.source) return !1;
-           "number" === typeof lV && (KV = IV.originalPositionFor({
-             column: fV,
-             line: lV
-           })), yV = iV(dV.source) ? kV(dV.source) : new URL(dV.source, this.map.consumer().sourceRoot || kV(this.map.mapFile));
-           let XV = {
-             column: dV.column,
-             endColumn: KV && KV.column,
-             endLine: KV && KV.line,
- ... (9 more removed lines; see GitHub link above)
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 99. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1735-L1740` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L751-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L751-L752) · [Before (L1735-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1735-L1740)

```diff
-         toJSON() {
-           let VV = {};
-           for (let GV of ["hasBOM", "css", "file", "id"]) null != this[GV] && (VV[GV] = this[GV]);
-           return this.map && (VV.map = {
-             ...this.map
-           }, VV.map.consumerCache && (VV.map.consumerCache = void 0)), VV
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 100. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1742-L1743` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L754-L755) · [Before (L1742-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 101. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1745-L1765` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L757-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L757-L758) · [Before (L1745-L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1745-L1765)

```diff
-       }
-       return JG = LV, LV.default = LV, KV && KV.registerInput && KV.registerInput(LV), JG
-     }
- 
-     function DF() {
-       if (rG) return uG;
-       rG = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: GV
-       } = gG, {
-         dirname: FV,
-         relative: kV,
-         resolve: iV,
-         sep: lV
-       } = gG, {
- ... (5 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 102. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1767-L1771` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L760-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L760-L761) · [Before (L1767-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1767-L1771)

```diff
-         addAnnotation() {
-           let VV;
-           VV = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let GV = "\n";
-           this.css.includes("\r\n") && (GV = "\r\n"), this.css += GV + "/*# sourceMappingURL=" + VV + " */"
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 103. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1773-L1777` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L763-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L763-L775) · [Before (L1773-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1773-L1777)

```diff
-         applyPrevMaps() {
-           for (let GV of this.previous()) {
-             let kV, iV = this.toUrl(this.path(GV.file)),
-               lV = GV.root || FV(GV.file);
-             !1 === this.mapOpts.sourcesContent ? (kV = new VV(GV.text), kV.sourcesContent && (kV.sourcesContent = null)) : kV = GV.consumer(), this.map.applySourceMap(kV, iV, this.toUrl(this.path(lV)))
+         setCameraRigMode(ui, Ui) {
+           if (this.cameraRigMode !== ui) {
+             for (; this._rigCameras.length > 0;) {
+               const ii = this._rigCameras.pop();
+               ii && ii.dispose()
+             }
+             if (this.cameraRigMode = ui, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Ui.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ii.RI … [truncated]
+               const ii = this.createRigCamera(this.name + "_L", 0);
+               ii && (ii._isLeftCamera = !0);
+               const ui = this.createRigCamera(this.name + "_R", 1);
+               ui && (ui._isRightCamera = !0), ii && ui && (this._rigCameras.push(ii), this._rigCameras.push(ui))
+             }
+             this._setRigMode(Ui), this._cascadePostProcessesToRigCams(), this.update()
```

#### 104. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1780-L1794` → after: `L778-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L778-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L778-L780) · [Before (L1780-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let VV;
-               for (let GV = this.root.nodes.length - 1; GV >= 0; GV--) VV = this.root.nodes[GV], "comment" === VV.type && 0 === VV.text.indexOf("# sourceMappingURL=") && this.root.removeChild(GV)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), IV && yV && this.isMap()) return this.generateMap();
-           {
-             let VV = "";
-             return this.stringify(this.root, (GV => {
-               VV += GV
-             })), [VV]
-           }
+         _setRigMode(ii) {}
+         _getVRProjectionMatrix() {
+           return li.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.FX().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1796-L1817` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L782-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L782-L783) · [Before (L1796-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1796-L1817)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let VV = this.previous()[0].consumer();
-             VV.file = this.outputFile(), this.map = GV.fromSourceMap(VV, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new GV({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
- ... (6 more removed lines; see GitHub link above)
+         setCameraRigParameter(ii, ui) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ii] = ui, "interaxialDistance" === ii && (this._cameraRigParams.stereoHalfAngle = ui / .0637 * (Math.PI / 180))
```

#### 106. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1819-L1845` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L785-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L785-L786) · [Before (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1819-L1845)

```diff
-         generateString() {
-           this.css = "", this.map = new GV({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           });
-           let VV, FV, kV = 1,
-             iV = 1,
-             lV = "<no source>",
-             fV = {
-               generated: {
-                 column: 0,
-                 line: 0
-               },
-               original: {
-                 column: 0,
-                 line: 0
- ... (11 more removed lines; see GitHub link above)
+         createRigCamera(ii, ui) {
+           return null
```

#### 107. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1847-L1886` → after: `L788-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L788-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L788-L790) · [Before (L1847-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1847-L1886)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((VV => VV.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let VV = this.mapOpts.annotation;
-           return ("undefined" === typeof VV || !0 === VV) && (!this.previous().length || this.previous().some((VV => VV.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((VV => VV.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (24 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let ii = 0; ii < this._rigCameras.length; ii++) this._rigCameras[ii].minZ = this.minZ, this._rigCameras[ii].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ii].fov = this.fov, this._rigCameras[ii].upVector.aii(this.upVector);
+           this.cameraRigMode === ii.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 108. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1888-L1903` → after: `L792-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L792-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L792-L795) · [Before (L1888-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1888-L1903)

```diff
-         setSourcesContent() {
-           let VV = {};
-           if (this.root) this.root.walk((GV => {
-             if (GV.source) {
-               let FV = GV.source.input.from;
-               if (FV && !VV[FV]) {
-                 VV[FV] = !0;
-                 let kV = this.usesFileUrls ? this.toFileUrl(FV) : this.toUrl(this.path(FV));
-                 this.map.setSourceContent(kV, GV.source.input.css)
-               }
-             }
-           }));
-           else if (this.css) {
-             let VV = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(VV, this.css)
-           }
+         _setupInputs() {}
+         serialize() {
+           const ii = Zi.c.Serialize(this);
+           return ii.uniqueId = this.uniqueId, ii.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ii), this.inputs && this.inputs.serialize(ii), Zi.c.AppendSerializedAnimations(this, ii), ii.IP = this.serializeAnimationRanges(), ii.isEnabled = this.isEnab … [truncated]
```

#### 109. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1905-L1906` → after: `L797-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L797-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L797-L800) · [Before (L1905-L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1905-L1906)

```diff
-         sourcePath(VV) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(VV.source.input.from) : this.toUrl(this.path(VV.source.input.from))
+         clone(ui) {
+           let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const ei = Zi.c.Clone(ii.GetConstructorFromName(this.getClassName(), ui, this.aui(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return ei.name = ui, ei.parent = Ui, this.onClonedObservable.notifyObservers(ei), ei
```

#### 110. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1908-L1909` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L802-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L802-L804) · [Before (L1908-L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1908-L1909)

```diff
-         toBase64(VV) {
-           return Buffer ? Buffer.from(VV).toString("base64") : window.btoa(unescape(encodeURIComponent(VV)))
+         getDirection(ii) {
+           const ui = li.p.Zero();
+           return this.getDirectionToRef(ii, ui), ui
```

#### 111. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1911-L1918` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L806-L807) · [Before (L1911-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1911-L1918)

```diff
-         toFileUrl(VV) {
-           let GV = this.memoizedFileURLs.get(VV);
-           if (GV) return GV;
-           if (fV) {
-             let GV = fV(VV).toString();
-             return this.memoizedFileURLs.set(VV, GV), GV
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 112. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1920-L1936` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L809-L810) · [Before (L1920-L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1920-L1936)

```diff
-         toUrl(VV) {
-           let GV = this.memoizedURLs.get(VV);
-           if (GV) return GV;
-           "\\" === lV && (VV = VV.replace(/\\/g, "/"));
-           let FV = encodeURI(VV).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(VV, FV), FV
-         }
-       }
-     }
- 
-     function CF() {
-       if (WG) return ZG;
-       WG = 1;
-       let VV = cF();
-       class GV extends VV {
-         constructor(VV) {
- ... (1 more removed lines; see GitHub link above)
+         getDirectionToRef(ii, ui) {
+           li.p.TransformNormalToRef(ii, this.getWorldMatrix(), ui)
```

#### 113. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1941-L1954` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1117-L1119) · [Before (L1941-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1941-L1954)

```diff
- 
-     function UF() {
-       if (SG) return vG;
-       SG = 1;
-       let VV, GV, FV, kV, {
-           isClean: iV,
-           my: lV
-         } = qF(),
-         fV = pF(),
-         KV = CF(),
-         yV = cF();
- 
-       function IV(VV) {
-         return VV.map((VV => (VV.nodes && (VV.nodes = IV(VV.nodes)), delete VV.source, VV)))
+     class vi {
+       constructor(ii, ui) {
+         this.inputMap = [], this.handlers = ii, this._createDefaultEntries = ui, this.resetInputMap()
```

#### 114. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1956-L1959` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1121-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1121-L1124) · [Before (L1956-L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1956-L1959)

```diff
- 
-       function dV(VV) {
-         if (VV[iV] = !1, VV.proxyOf.nodes)
-           for (let GV of VV.proxyOf.nodes) dV(GV)
+       resolveInteraction(ii, ui) {
+         for (const Ui of this.inputMap)
+           if (Ui.source === ii && this._entryMatches(Ui, ui)) return Ui;
+         return null
```

#### 115. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1961-L2056` → after: `L1126-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1126-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1126-L1133) · [Before (L1961-L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L1961-L2056)

```diff
-       class XV extends yV {
-         append() {
-           for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
-           for (let kV of GV) {
-             let VV = this.normalize(kV, this.last);
-             for (let GV of VV) this.proxyOf.nodes.push(GV)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(VV) {
-           if (super.cleanRaws(VV), this.nodes)
-             for (let GV of this.nodes) GV.cleanRaws(VV)
-         }
-         each(VV) {
-           if (!this.proxyOf.nodes) return;
-           let GV, FV, kV = this.getIterator();
- ... (80 more removed lines; see GitHub link above)
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(ii, ui, Ui) {
+         const ei = this.inputMap;
+         for (let Ri = 0; Ri < ei.length; Ri++) {
+           const Wi = ei[Ri];
+           if (Wi.source === ii && Wi.interaction === ui && this._entryConditionsMatch(Wi, Ui)) return Wi
```

#### 116. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2058-L2062` → after: `L1135-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1135-L1141) · [Before (L2058-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2058-L2062)

```diff
-         removeChild(VV) {
-           let GV;
-           VV = this.index(VV), this.proxyOf.nodes[VV].parent = void 0, this.proxyOf.nodes.splice(VV, 1);
-           for (let FV in this.indexes) GV = this.indexes[FV], GV >= VV && (this.indexes[FV] = GV - 1);
-           return this.markDirty(), this
+       }
+       getEntries(ii, ui, Ui) {
+         const ei = [],
+           Ri = this.inputMap;
+         for (let Wi = 0; Wi < Ri.length; Wi++) {
+           const mi = Ri[Wi];
+           mi.source === ii && mi.interaction === ui && this._entryConditionsMatch(mi, Ui) && ei.push(mi)
```

#### 117. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2064-L2067` → after: `L1143-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1143-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1143-L1172) · [Before (L2064-L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2064-L2067)

```diff
-         replaceValues(VV, GV, FV) {
-           return FV || (FV = GV, GV = {}), this.walkDecls((kV => {
-             GV.props && !GV.props.includes(kV.prop) || GV.fast && !kV.value.includes(GV.fast) || (kV.value = kV.value.replace(VV, FV))
-           })), this.markDirty(), this
+         return ei
+       }
+       addEntry(ii) {
+         const ui = this._entrySpecificity(ii);
+         let Ui = this.inputMap.length;
+         for (let ei = 0; ei < this.inputMap.length; ei++)
+           if (this._entrySpecificity(this.inputMap[ei]) < ui) {
+             Ui = ei;
+             break
+           } this.inputMap.splice(Ui, 0, ii)
+       }
+       setInteraction(ii, ui, Ui) {
+         const ei = this.resolveInteraction(ii, ui);
+         return ei && this._entryCoversAllConditionsOf(ei, ui) ? (ei.interaction = Ui, !0) : (this.addEntry({
+           source: ii,
+           ...ui ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2069-L2070` → after: `L1174-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1174-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1174-L1181) · [Before (L2069-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2069-L2070)

```diff
-         some(VV) {
-           return this.nodes.some(VV)
+         return !0
+       }
+       setInteractions(ii, ui, Ui) {
+         let ei = 0;
+         const Ri = this.inputMap;
+         for (let Wi = 0; Wi < Ri.length; Wi++) {
+           const mi = Ri[Wi];
+           mi.source === ii && this._entryMatches(mi, ui) && (mi.interaction = Ui, ei++)
```

#### 119. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2072-L2078` → after: `L1183-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1183-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1183-L1209) · [Before (L2072-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2072-L2078)

```diff
-         walk(VV) {
-           return this.each(((GV, FV) => {
-             let kV;
-             try {
-               kV = VV(GV, FV)
-             } catch (iV) {
-               throw GV.addToError(iV)
+         return ei
+       }
+       _entryMatches(ii, ui) {
+         switch (ii.source) {
+           case "pointer":
+             return (void 0 === ii.button || ii.button === ui?.button) && this._matchModifiers(ii.modifiers, ui?.modifiers);
+           case "wheel":
+             return this._matchModifiers(ii.modifiers, ui?.modifiers);
+           case "touch":
+             return void 0 === ii.touchCount || ii.touchCount === ui?.touchCount;
+           case "keyboard":
+             return (void 0 === ii.key || (Array.isArray(ii.key) ? -1 !== ii.key.indexOf(ui?.key ?? -1) : ii.key === ui?.key)) && this._matchModifiers(ii.modifiers, ui?.modifiers)
+         }
+       }
+       _entryConditionsMatch(ii, ui) {
+         if (!ui) return !0;
+ ... (11 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2080-L2119` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1211) · [Before (L2080-L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2080-L2119)

```diff
-             return !1 !== kV && GV.walk && (kV = GV.walk(VV)), kV
-           }))
-         }
-         walkAtRules(VV, GV) {
-           return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
-             if ("atrule" === FV.type && VV.test(FV.name)) return GV(FV, kV)
-           })) : this.walk(((FV, kV) => {
-             if ("atrule" === FV.type && FV.name === VV) return GV(FV, kV)
-           })) : (GV = VV, this.walk(((VV, FV) => {
-             if ("atrule" === VV.type) return GV(VV, FV)
-           })))
-         }
-         walkComments(VV) {
-           return this.walk(((GV, FV) => {
-             if ("comment" === GV.type) return VV(GV, FV)
-           }))
- ... (24 more removed lines; see GitHub link above)
+             return !("modifiers" in ui) || this._entryModifiersMatch(ii.modifiers, ui.modifiers)
```

#### 121. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2122-L2151` → after: `L1214-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1214-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1214-L1216) · [Before (L2122-L2151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2122-L2151)

```diff
-       return XV.registerParse = GV => {
-         VV = GV
-       }, XV.registerRule = VV => {
-         GV = VV
-       }, XV.registerAtRule = VV => {
-         FV = VV
-       }, XV.registerRoot = VV => {
-         kV = VV
-       }, vG = XV, XV.default = XV, XV.rebuild = VV => {
-         "atrule" === VV.type ? Object.setPrototypeOf(VV, FV.prototype) : "rule" === VV.type ? Object.setPrototypeOf(VV, GV.prototype) : "decl" === VV.type ? Object.setPrototypeOf(VV, fV.prototype) : "comment" === VV.type ? Object.setPrototypeOf(VV, KV.prototype) : "root" === VV.t … [truncated]
-           XV.rebuild(VV)
-         }))
-       }, vG
-     }
- 
-     function JF() {
- ... (14 more removed lines; see GitHub link above)
+       _entrySpecificity(ii) {
+         let ui = 0;
+         return "button" in ii && void 0 !== ii.button && ui++, "key" in ii && void 0 !== ii.key && ui++, "touchCount" in ii && void 0 !== ii.touchCount && ui++, "modifiers" in ii && ii.modifiers && ui++, ui
```

#### 122. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2153-L2165` → after: `L1218-L1223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1218-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1218-L1223) · [Before (L2153-L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2153-L2165)

```diff
-       return kV.registerLazyResult = GV => {
-         VV = GV
-       }, kV.registerProcessor = VV => {
-         GV = VV
-       }, PG = kV, kV.default = kV, PG
-     }
- 
-     function EF() {
-       if (xG) return nG;
-       xG = 1;
-       let VV = {};
-       return nG = function(GV) {
-         VV[GV] || (VV[GV] = !0, "undefined" !== typeof console && console.warn && console.warn(GV))
+       _matchModifiers(ii, ui) {
+         return !ii || (void 0 === ii.ctrl || ii.ctrl === (ui?.ctrl ?? !1)) && ((void 0 === ii.shift || ii.shift === (ui?.shift ?? !1)) && (void 0 === ii.alt || ii.alt === (ui?.alt ?? !1)))
+       }
+       _entryModifiersMatch(ii, ui) {
+         if (!ui) return !ii;
+         return void 0 !== ui.ctrl || void 0 !== ui.shift || void 0 !== ui.alt ? (void 0 === ui.ctrl || ii?.ctrl === ui.ctrl) && ((void 0 === ui.shift || ii?.shift === ui.shift) && (void 0 === ui.alt || ii?.alt === ui.alt)) : !ii || void 0 === ii.ctrl && void 0 === ii.shift && voi … [truncated]
```

#### 123. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2168-L2177` → after: `L1226-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1226-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1226-L1233) · [Before (L2168-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2168-L2177)

```diff
- 
-     function uF() {
-       if (NG) return sG;
-       NG = 1;
-       class VV {
-         constructor(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = VV, GV.node && GV.node.source) {
-             let VV = GV.node.rangeBy(GV);
-             this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
+     class Si extends Ii {
+       constructor(ii, ui, Ui) {
+         super(ii, ui, Ui), this.input = new vi({
+           translate: (ii, ui, Ui) => {
+             this.panAccumulatedPixels.x += ii, this.panAccumulatedPixels.y += ui, this.panAccumulatedPixels.z += Ui
+           },
+           rotate: (ii, ui) => {
+             this.rotationAccumulatedPixels.x += ii, this.rotationAccumulatedPixels.y += ui
```

#### 124. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2179-L2187` → after: `L1235-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1235-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1235-L1253) · [Before (L2179-L2187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2179-L2187)

```diff
-           for (let FV in GV) this[FV] = GV[FV]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
-           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
-         }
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
+ ... (3 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2191-L2198` → after: `L1256-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1256-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1256-L1271) · [Before (L2191-L2198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2191-L2198)

```diff
- 
-     function rF() {
-       if (bG) return zG;
-       bG = 1;
-       let VV = uF();
-       class GV {
-         constructor(VV, GV, FV) {
-           this.processor = VV, this.messages = [], this.root = GV, this.opts = FV, this.css = void 0, this.map = void 0
+     const Pi = Wi.d.Zero(),
+       Di = Wi.f.Identity();
+     let Zi = (() => {
+       var ii;
+       let ui, Ui, Ii, vi, Zi = mi.b,
+         Xi = [],
+         Qi = [],
+         zi = [],
+         Yi = [],
+         di = [],
+         si = [],
+         Oi = [],
+         ti = [];
+       return ii = class extends Zi {
+         get inertia() {
+           return this._targetInertia
```

#### 126. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2200-L2201` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1273-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1273-L1274) · [Before (L2200-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         set inertia(ii) {
+           this._targetInertia = ii, this.movement && (this.movement.panInertia = ii, this.movement.rotationInertia = ii)
```
