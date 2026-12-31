# Changed — Bundle Modifications Report (Part 039 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `39 / 210` (**268** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (547 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 472. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10246-L10276` → after: `L9276-L9287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9276-L9287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9276-L9287) · [Before (L10246-L10276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10246-L10276)

```diff
-         static _FromHSBToRef(ED, aD, cD, mD) {
-           let kD = DD._Clamp(ED, 0, 360);
-           const TD = DD._Clamp(aD / 100, 0, 1),
-             vD = DD._Clamp(cD / 100, 0, 1);
-           if (0 === TD) mD.r = vD, mD.g = vD, mD.b = vD;
-           else {
-             kD /= 60;
-             const DD = Math.floor(kD),
-               ED = kD - DD,
-               aD = vD * (1 - TD),
-               cD = vD * (1 - TD * ED),
-               nD = vD * (1 - TD * (1 - ED));
-             switch (DD) {
-               case 0:
-                 mD.r = vD, mD.g = nD, mD.b = aD;
-                 break;
- ... (15 more removed lines; see GitHub link above)
+         onMatchingConditionsChanged(UU) {
+           const pU = this._instance._addCaptureHook((pU => {
+               "$pageview" !== pU && pU !== Ih && pU !== Zh && pU !== xh || UU()
+             })),
+             aU = () => UU();
+           wd(mp, "PHSurveyShown", aU);
+           let EU = !1;
+           const cU = this._instance.onFeatureFlags((() => {
+             EU && UU()
+           }));
+           return EU = !0, () => {
+             EU = !1, pU(), cU(), null == mp || mp.removeEventListener("PHSurveyShown", aU)
```

#### 473. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10280-L10281` → after: `L9290-L9337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9290-L9337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9290-L9337) · [Before (L10280-L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10280-L10281)

```diff
-         static _Clamp(DD, ED, aD) {
-           return Math.min(Math.max(DD, ED), aD)
+       };
+     const SA = (null == mp ? void 0 : mp.location) ? ks(mp.location.hash, "__posthog") || ks(location.hash, "state") : null,
+       iA = "_postHogToolbarParams",
+       jA = jd("[Toolbar]"),
+       eA = jd("[FeatureFlags]"),
+       QA = jd("[FeatureFlags]", {
+         debugEnabled: !0
+       }),
+       tA = "\" failed. Feature flags didn't load in time.",
+       JA = [502, 504],
+       yA = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
+       kA = "connection_error",
+       oA = UU => {
+         const pU = {};
+         for (let aU = 0; UU.length > aU; aU++) pU[UU[aU]] = !0;
+         return pU
+ ... (32 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10283-L10478` → after: `L9339-L9343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9339-L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9339-L9343) · [Before (L10283-L10478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10283-L10478)

```diff
-         clone() {
-           return wD.c.Clone((() => new DD), this)
-         }
-         serialize() {
-           return wD.c.Serialize(this)
-         }
-         _bind(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
-         }
-       }, (() => {
-         const TD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ED = [(0, mD.u)()], aD = [(0, mD.u)()], kD = [(0, mD.u)()], vD = [(0, mD.u)()], nD = [(0, mD.u)()], sD = [(0, mD.u)()], ID = [(0, mD.u)()], uD = [(0, mD.u)()], yD = [(0, mD.u)()], SD = [(0, mD.u)()], CD = [(0, mD.u)()], FD = [(0, mD.u)()], (0, cD.g)(null, null, ED, {
-           kind: "field",
- ... (180 more removed lines; see GitHub link above)
+         return this._initializingClient = UU, this._logger = UU.logger.createLogger("[FeatureFlags]"), IA(UU.kv.initialize(), (() => {
+           this._initializingClient === UU && (this._initializingClient = void 0, this._client = UU, this._finishSetup(UU))
+         }))
+       }
+       _finishSetup(UU) {
```

#### 475. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10480-L10638` → after: `L9345-L9515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9345-L9515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9345-L9515) · [Before (L10480-L10638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10480-L10638)

```diff
-         let ED, aD, sD, SD, CD, FD, VD, MD, KD, HD, QD, rD, qD, BD, JD, RD, XD, oD, LD, xD, iD, zD, fD, lD, hD, YD, UD, pD, gD = [],
-           ZD = [],
-           OD = [],
-           dD = [],
-           DE = [],
-           EE = [],
-           aE = [],
-           cE = [],
-           mE = [],
-           kE = [],
-           TE = [],
-           vE = [],
-           nE = [],
-           sE = [],
-           IE = [],
-           uE = [],
- ... (143 more removed lines; see GitHub link above)
+         if (this._client === UU) return this._window && wd(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = UU.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagVal … [truncated]
+           this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
+         })), this._rebuildEventProperties(), this.initialize()
+       }
+       _resumeConfiguredInterval() {
+         this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
+       }
+       _syncAutomaticRefresh() {
+         var UU;
+         const pU = this._config.refreshIntervalMs,
+           aU = !this._config.remoteRequestsDisabled && this._document && !la(pU) && pU > 0 ? pU : void 0;
+         this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = aU), aU !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), la(aU) || (this._refreshIntervalMs = aU, this._dueRefreshIntervalMs = aU, this._scheduleNextRefresh(), (null === (UU = this._document) || … [truncated]
+           wd(this._document, UU, this._onUserInteraction, {
+             capture: !0
+           })
+         })))))
+ ... (155 more added lines; see GitHub link above)
```

#### 476. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10640-L10641` → after: `L9517-L9566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9517-L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9517-L9566) · [Before (L10640-L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10640-L10641)

```diff
-           set vignetteEnabled(DD) {
-             this._vignetteEnabled !== DD && (this._vignetteEnabled = DD, this._updateParameters())
+         };
+         this._receivedFeatureFlags({
+           flags: hU
+         })
+       }
+       get hasLoadedFlags() {
+         return this._hasLoadedFlags
+       }
+       getFlags() {
+         return Object.keys(this.getFlagVariants())
+       }
+       getFlagsWithDetails() {
+         const UU = this._prop(sU),
+           pU = this._prop(rU),
+           aU = this._prop(TU);
+         if (!aU && !pU) return UU || {};
+ ... (34 more added lines; see GitHub link above)
```

#### 477. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10643-L10644` → after: `L9568-L9601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9568-L9601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9568-L9601) · [Before (L10643-L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10643-L10644)

```diff
-           get ditheringEnabled() {
-             return this._ditheringEnabled
+         }))
+       }
+       getFlagVariants() {
+         const UU = this._prop(nU),
+           pU = this._prop(rU);
+         if (!pU) return UU || {};
+         const aU = td({}, UU || {}),
+           EU = Object.keys(pU);
+         for (let cU = 0; EU.length > cU; cU++) aU[EU[cU]] = pU[EU[cU]];
+         return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
+           enabledFlags: UU,
+           overriddenFlags: pU,
+           finalFlags: aU
+         }), this._override_warning = !0), aU
+       }
+       getFlagPayloads() {
+ ... (18 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10646-L10647` → after: `L9603-L9836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9603-L9836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9603-L9836) · [Before (L10646-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10646-L10647)

```diff
-           set ditheringEnabled(DD) {
-             this._ditheringEnabled !== DD && (this._ditheringEnabled = DD, this._updateParameters())
+         })), this._reloadDebouncer = setTimeout((() => {
+           this._callFlagsEndpoint()
+         }), 5)))
+       }
+       reloadFeatureFlagsAsync() {
+         return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
+           status: "skipped"
+         }) : new Promise((UU => {
+           this._pendingReloads.add(UU), this.reloadFeatureFlags()
+         }))
+       }
+       _settleReloads(UU, pU) {
+         UU.forEach((UU => UU({
+           status: pU
+         }))), UU.clear()
+       }
+ ... (218 more added lines; see GitHub link above)
```

#### 479. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10649-L10650` → after: `L9838-L9841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9838-L9841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9838-L9841) · [Before (L10649-L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10649-L10650)

```diff
-           get ditheringIntensity() {
-             return this._ditheringIntensity
+           try {
+             pU(HU)
+           } catch (UU) {
+             aU._logger.error("Remote config feature flag callback failed", UU)
```

#### 480. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10652-L10653` → after: `L9843-L9906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9843-L9906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9843-L9906) · [Before (L10652-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10652-L10653)

```diff
-           set ditheringIntensity(DD) {
-             this._ditheringIntensity !== DD && (this._ditheringIntensity = DD, this._updateParameters())
+         }))()
+       }
+       isFeatureEnabled(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (pU.fresh && !this._flagsLoadedFromRemote) return pU.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + UU + tA), pU.defaultValue;
+         const aU = this.getFeatureFlag(UU, pU);
+         return la(aU) ? pU.defaultValue : !!aU
+       }
+       addFeatureFlagsHandler(UU) {
+         this.featureFlagEventHandlers.push(UU)
+       }
+       removeFeatureFlagsHandler(UU) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((pU => pU !== UU))
+       }
+       receivedFeatureFlags(UU, pU, aU) {
+ ... (48 more added lines; see GitHub link above)
```

#### 481. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10655-L10656` → after: `L9908-L9987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9908-L9987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9908-L9987) · [Before (L10655-L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10655-L10656)

```diff
-           get skipFinalColorClamp() {
-             return this._skipFinalColorClamp
+           let rU = MU,
+             TU = KU,
+             fU = hU;
+           if (null == cU ? void 0 : cU.partialResponse) {
+             const UU = Object.keys(rU),
+               cU = TU || {};
+             rU = rc(rc({}, pU), rU), TU = rc(rc({}, aU), cU), UU.forEach((UU => {
+               UU in cU || null == TU || delete TU[UU]
+             })), fU = rc(rc({}, EU), fU)
+           } else if (UU.errorsWhileComputingFlags)
+             if (hU) {
+               const UU = new Set(Object.keys(hU).filter((UU => {
+                 var pU;
+                 return !(null === (pU = hU[UU]) || void 0 === pU ? void 0 : pU.failed)
+               })));
+               rU = rc(rc({}, pU), Object.fromEntries(Object.entries(rU).filter((pU => {
+ ... (64 more added lines; see GitHub link above)
```

#### 482. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10658-L10659` → after: `L9989-L10008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9989-L10008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9989-L10008) · [Before (L10658-L10659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10658-L10659)

```diff
-           set skipFinalColorClamp(DD) {
-             this._skipFinalColorClamp !== DD && (this._skipFinalColorClamp = DD, this._updateParameters())
+           if (UU && "object" == typeof UU) return this._set({
+             [rU]: UU
+           }), this._fireFeatureFlagsCallbacks(), void QA.info("Flag overrides set", {
+             flags: UU
+           });
+           this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
+             overrideOptions: UU
+           })
+         } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
+       }
+       onFeatureFlags(UU) {
+         if (this.addFeatureFlagsHandler(UU), this._hasLoadedFlags) {
+           const {
+             flags: pU,
+             flagVariants: aU
+           } = this._prepareFeatureFlagsForCallbacks();
+ ... (4 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10661-L10662` → after: `L10010-L10068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10010-L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10010-L10068) · [Before (L10661-L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10661-L10662)

```diff
-           get applyByPostProcess() {
-             return this._applyByPostProcess
+         }
+         return () => this.removeFeatureFlagsHandler(UU)
+       }
+       updateEarlyAccessFeatureEnrollment(UU, pU, aU) {
+         var EU;
+         const cU = (this._prop("$early_access_features") || []).find((pU => pU.flagKey === UU)),
+           XU = {
+             [`$feature_enrollment/${UU}`]: pU
+           },
+           dU = {
+             $feature_flag: UU,
+             $feature_enrollment: pU,
+             $set: XU
+           };
+         cU && (dU.$early_access_feature_name = cU.name), aU && (dU.$feature_enrollment_stage = aU);
+         const sU = rc(rc({}, this.getFlagVariants()), {}, {
+ ... (43 more added lines; see GitHub link above)
```

#### 484. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10664-L10665` → after: `L10070-L10073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10070-L10073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10070-L10073) · [Before (L10664-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10664-L10665)

```diff
-           set applyByPostProcess(DD) {
-             this._applyByPostProcess !== DD && (this._applyByPostProcess = DD, this._updateParameters())
+           try {
+             UU(XU)
+           } catch (UU) {
+             aU._logger.error("Early access feature callback failed", UU)
```

#### 485. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10667-L10714` → after: `L10075-L10097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10075-L10097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10075-L10097) · [Before (L10667-L10714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10667-L10714)

```diff
-           get isEnabled() {
-             return this._isEnabled
-           }
-           set isEnabled(DD) {
-             this._isEnabled !== DD && (this._isEnabled = DD, this._updateParameters())
-           }
-           _updateParameters() {
-             this.onUpdateParameters.notifyObservers(this)
-           }
-           getClassName() {
-             return "ImageProcessingConfiguration"
-           }
-           prepareDefines(ED) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return ED.WHITEBALANCE = !1, ED.VIGNETTE = !1, ED.TONEMAPPING = 0, ED.CONTRAST = !1, ED.EXPOSURE = !1, ED.COLORCURVES = !1, ED.COLORGRADING = !1, ED. … [truncated]
-             if (ED.WHITEBALANCE = this._whiteBalanceEnabled, ED.VIGNETTE = this.vignetteEnabled, ED.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === DD._VIGNETTEMODE_MULTIPLY, ED.VIGNETTEBLENDMODEOPAQUE = !ED.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case DD.TONEMAPPING_KHR_PBR_NEUTRAL:
- ... (32 more removed lines; see GitHub link above)
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const UU = this.getFlags(),
+           pU = this.getFlagVariants();
+         return {
+           flags: UU.filter((UU => pU[UU])),
+           flagVariants: Object.keys(pU).filter((UU => pU[UU])).reduce(((UU, aU) => (UU[aU] = pU[aU], UU)), {})
+         }
+       }
+       _fireFeatureFlagsCallbacks(UU) {
+         this._rebuildEventProperties();
+         const {
+           flags: pU,
+           flagVariants: aU
+         } = this._prepareFeatureFlagsForCallbacks();
+ ... (7 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10716-L11098` → after: `L10099-L10145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10099-L10145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10099-L10145) · [Before (L10716-L11098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10716-L11098)

```diff
-           clone() {
-             return wD.c.Clone((() => new DD), this)
-           }
-           serialize() {
-             return wD.c.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const kD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           ED = [(0, mD.i)()], aD = [(0, mD.u)()], sD = [(0, mD.q)("colorGradingTexture")], SD = [(0, mD.u)()], CD = [(0, mD.u)()], FD = [(0, mD.u)()], VD = [(0, mD.u)()], MD = [(0, mD.u)()], KD = [(0, mD.u)()], HD = [(0, mD.u)()], QD = [(0, mD.u)()], rD = [(0, mD.u)()], qD = [(0, … [truncated]
-             kind: "field",
- ... (367 more removed lines; see GitHub link above)
+         }))
+       }
+       setPersonPropertiesForFlags(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._setPersonPropertiesForFlags(UU, pU)
+       }
+       _setPersonPropertiesForFlags(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const aU = this._prop("$stored_person_properties") || {},
+           EU = (null == UU ? void 0 : UU.$set) || ((null == UU ? void 0 : UU.$set_once) ? {} : UU),
+           cU = null == UU ? void 0 : UU.$set_once,
+           XU = {};
+         if (cU)
+           for (const dU in cU)({}).hasOwnProperty.call(cU, dU) && (dU in aU || (XU[dU] = cU[dU]));
+         this._set({
+           [KU]: rc(rc(rc({}, aU), XU), EU)
+ ... (31 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11100-L11107` → after: `L10147-L10208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10147-L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10147-L10208) · [Before (L11100-L11107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11100-L11107)

```diff
-         })(), DD.TONEMAPPING_STANDARD = 0, DD.TONEMAPPING_ACES = 1, DD.TONEMAPPING_KHR_PBR_NEUTRAL = 2, DD.PrepareUniforms = GD, DD.PrepareSamplers = tD, DD._VIGNETTEMODE_MULTIPLY = 0, DD._VIGNETTEMODE_OPAQUE = 1, DD
-       })(),
-       QD = !1;
- 
-     function rD(DD) {
-       const ED = wD.c.Parse((() => new HD), DD, null, null);
-       return void 0 !== DD.vignetteCentreX && (ED.vignetteCenterX = DD.vignetteCentreX), void 0 !== DD.vignetteCentreY && (ED.vignetteCenterY = DD.vignetteCentreY), ED
-     }
+         } else this._remove(MU)
+       }
+       reset() {
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "Fp"), this._settleReloads(this._activeReloads, "Fp"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
+       }
+     };
+     const wA = jd("[FeatureFlags]");
+     var OA = class {
+       constructor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(UU, pU)
+       }
+       update(UU, pU) {
+         this._snapshot = ((UU, pU) => {
+           var aU, EU, cU, XU, dU, HU, sU, hU;
+           return {
+ ... (46 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11109-L11348` → after: `L10210-L10271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10210-L10271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10210-L10271) · [Before (L11109-L11348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11109-L11348)

```diff
-     function qD() {
-       QD || (QD = !0, HD.Parse = rD, wD.c._ImageProcessingConfigurationParser = rD, (0, KD.i)("BABYLON.ImageProcessingConfiguration", HD))
-     }
-   },
-   44509: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => eD
-     });
-     var cD = aD(44281),
-       mD = aD(44284),
-       kD = aD(44355),
-       TD = aD(44077),
-       vD = aD(44084),
-       nD = aD(44515),
-       sD = aD(44380),
-       ID = aD(44106),
- ... (224 more removed lines; see GitHub link above)
+     function Dn(UU, pU) {
+       var aU, EU, cU, XU, dU, HU, sU;
+       const hU = null !== (aU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== aU ? aU : 3e3,
+         DU = null !== (EU = null == UU ? void 0 : UU.maxBufferSize) && void 0 !== EU ? EU : 100,
+         vU = (null == pU ? void 0 : pU.consoleCapture) ? void 0 : null !== (cU = null == UU ? void 0 : UU.maxLogsPerInterval) && void 0 !== cU ? cU : 1e3,
+         AU = la(vU) ? Math.max(DU, 2048) : Math.max(DU, vU),
+         nU = rc(rc({}, function() {
+           let UU = "",
+             pU = "";
+           try {
+             var aU;
+             const EU = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
+               cU = null == EU || null === (aU = EU.navigator) || void 0 === aU ? void 0 : aU.userAgent;
+             cU && ([UU, pU] = mE(cU))
+           } catch (UU) {}
+           return function(UU, pU) {
+ ... (46 more added lines; see GitHub link above)
```

#### 489. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11350-L11459` → after: `L10273-L10286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10273-L10286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10273-L10286) · [Before (L11350-L11459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11350-L11459)

```diff
-       })(), DD
-     })();
-     var FD = aD(44544),
-       jD = aD(44187),
-       VD = aD(44141);
-     let eD = (() => {
-       var DD;
-       let ED, aD, VD, eD, bD, WD, wD, MD, AD, PD, ND, GD, tD, KD, HD, QD, rD, qD, BD, JD, RD, XD, oD, LD, xD, iD, zD, fD, lD, hD = [],
-         YD = [],
-         UD = [],
-         pD = [],
-         gD = [],
-         ZD = [],
-         OD = [],
-         dD = [],
-         DE = [],
- ... (94 more removed lines; see GitHub link above)
+       }
+       constructor(UU, pU) {
+         var aU;
+         this._configSource = UU, this._getSdkContext = pU, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = jd("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var UU, pU;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (UU = this._core) || void 0 === UU || UU.onReconnect(), null === (pU = this._consoleCore) || void 0 === pU || pU.onReconnect())
+         }, this._isLogsEnabled = !!(null === (aU = UU.get()) || void 0 === aU ? void 0 : aU.captureConsoleLogs)
+       }
+       get _isRequestReady() {
+         return !0
+       }
+       _getConsoleLoader() {}
+       _listenForReconnect() {
+         if (!this._listeningForReconnect) {
```

#### 490. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11461-L11463` → after: `L10288-L10290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10288-L10290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10288-L10290) · [Before (L11461-L11463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11461-L11463)

```diff
-             DD(this)
-           } finally {
-             this.blockDirtyMechanism = !1
+             this._window = typeof window > "u" ? void 0 : window
+           } catch (EU) {
+             this._window = void 0
```

#### 491. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11466-L11518` → after: `L10294-L10378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10294-L10378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10294-L10378) · [Before (L11466-L11518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11466-L11518)

```diff
-         get hasRenderTargetTextures() {
-           return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
-         }
-         set onDispose(DD) {
-           this._onDisposeObserver && this.OED.remove(this._onDisposeObserver), this._onDisposeObserver = this.OED.add(DD)
-         }
-         get onBindObservable() {
-           return this._onBindObservable || (this._onBindObservable = new TD.b), this._onBindObservable
-         }
-         set onBind(DD) {
-           this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(DD)
-         }
-         get onUnBindObservable() {
-           return this._onUnBindObservable || (this._onUnBindObservable = new TD.b), this._onUnBindObservable
-         }
-         get onEffectCreatedObservable() {
- ... (37 more removed lines; see GitHub link above)
+       }
+       _buildCore(UU, pU, aU, EU) {
+         this._listenForReconnect();
+         const cU = Dn(this._configSource.get(), aU);
+         return [new Bd(this._createHost(UU, pU), cU, this._coreLogger, (() => this._getSdkContext()), (UU => UU()), void 0, EU), cU]
+       }
+       _getCore() {
+         const UU = this._configSource.get();
+         var pU;
+         return this._core && this._resolvedFrom === UU || (null === (pU = this._core) || void 0 === pU || pU.reset(), this._resolvedFrom = UU, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (UU => {
+           this._queue = UU
+         }))), this._core
+       }
+       _getConsoleCore() {
+         const UU = this._configSource.get();
+         var pU;
+ ... (69 more added lines; see GitHub link above)
```

#### 492. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11520-L11523` → after: `L10380-L10389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10380-L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10380-L10389) · [Before (L11520-L11523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11520-L11523)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(ED) {
-           this.fillMode = ED ? DD.WireFrameFillMode : DD.TriangleFillMode
+           XU && this._consoleRecorderUnpatchers.push(DA(this._window.console, cU, (UU => {
+             const dU = function() {
+               for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
+               try {
+                 EU && pU._recordConsoleEntry(cU, dU, aU)
+               } catch (cU) {}
+               return UU.apply(pU._window.console, dU)
+             };
+             return dU.__rrweb_original__ = XU, dU
+           })))
```

#### 493. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11525-L11529` → after: `L10391-L10489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10391-L10489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10391-L10489) · [Before (L11525-L11529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11525-L11529)

```diff
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case DD.PointFillMode:
-             case DD.PointListDrawMode:
-               return !0
+         this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
+           this._stopConsoleRecorder()
+         }), 3e4)
+       }
+       _recordConsoleEntry(UU, pU, aU) {
+         var EU;
+         if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== pU.length)
+           if (null === (EU = this._client) || void 0 === EU ? void 0 : EU.canCapture) {
+             if (aU > this._consoleBuffer.length) {
+               this._isRecordingConsoleEntry = !0;
+               try {
+                 this._consoleBuffer.push({
+                   level: UU,
+                   args: pU,
+                   occurredAtMs: Date.now(),
+                   context: this._getSdkContext()
+ ... (83 more added lines; see GitHub link above)
```

#### 494. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11531-L11543` → after: `L10491-L10508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10491-L10508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10491-L10508) · [Before (L11531-L11543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11531-L11543)

```diff
-           return this._scene.forcePointsCloud
-         }
-         set pointsCloud(ED) {
-           this.fillMode = ED ? DD.PointFillMode : DD.TriangleFillMode
-         }
-         get fillMode() {
-           return this._fillMode
-         }
-         set fillMode(ED) {
-           this._fillMode !== ED && (this._fillMode = ED, this.markAsDirty(DD.MiscDirtyFlag))
-         }
-         get useLogarithmicDepth() {
-           return this._useLogarithmicDepth
+         } else this._stopConsoleRecorder()
+       }
+       _createHost(UU, pU) {
+         const aU = this._client;
+         return {
+           get isDisabled() {
+             return !1
+           },
+           get optedOut() {
+             return !aU.canCapture
+           },
+           getPersistedProperty: pU => pU === ha.LogsQueue ? UU() : void 0,
+           setPersistedProperty(UU, aU) {
+             UU === ha.LogsQueue && pU(null != aU ? aU : [])
+           },
+           _sendLogsBatch: UU => this._sendLogsBatch(UU),
+ ... (2 more added lines; see GitHub link above)
```

#### 495. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11545-L11662` → after: `L10510-L10603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10510-L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10510-L10603) · [Before (L11545-L11662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11545-L11662)

```diff
-         set useLogarithmicDepth(DD) {
-           const ED = this.ZED().bV().getCaps().fragmentDepthSupported;
-           DD && !ED && ID.b.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = DD && ED, this._markAllSubMeshesAsMiscDirty()
-         }
-         get isVertexOutputInvariant() {
-           return this._isVertexOutputInvariant
-         }
-         set isVertexOutputInvariant(DD) {
-           this._isVertexOutputInvariant !== DD && (this._isVertexOutputInvariant = DD, this._markAllSubMeshesAsMiscDirty())
-         }
-         _getDrawWrapper() {
-           return this._drawWrapper
-         }
-         _setDrawWrapper(DD) {
-           this._drawWrapper = DD
-         }
- ... (102 more removed lines; see GitHub link above)
+       }
+       _sendLogsBatch(UU) {
+         return new Promise((pU => {
+           if (Gs(this._consecutiveStatusZeroFailures, 3)) return void pU({
+             kind: "fatal",
+             error: Kn(void 0, "logs endpoint is unreachable, dropping batch")
+           });
+           let aU = !1;
+           const EU = UU => {
+               aU || (aU = !0, clearTimeout(cU), pU(UU))
+             },
+             cU = setTimeout((() => {
+               this._logger.warn("Logs request timed out before receiving a response"), EU({
+                 kind: "retry-later",
+                 error: Kn(void 0, "logs request timed out")
+               })
+ ... (78 more added lines; see GitHub link above)
```

#### 496. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11664-L11666` → after: `L10605-L10651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10605-L10651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10605-L10651) · [Before (L11664-L11666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11664-L11666)

```diff
-         bindOnlyWorldMatrix(DD) {}
-         bindView(DD) {
-           this._useUBO ? this._needToBindSceneUbo = !0 : DD.setMatrix("view", this.ZED().getViewMatrix())
+       },
+       qn = function(UU, pU, aU, EU, cU, XU) {
+         let dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         try {
+           var HU, sU;
+           const hU = cU();
+           if (!hU) return;
+           const DU = aU || void 0,
+             vU = rn() - EU,
+             AU = Qs(pU.url);
+           if (AU && "http:" !== AU.protocol && "https:" !== AU.protocol) return;
+           const nU = {
+               url: (null == AU ? void 0 : AU.href) || pU.url,
+               method: pU.method
+             },
+             MU = fa(hU.name) ? hU.name(nU) : Ra(hU.name) ? hU.name : "http.client.request.duration";
+ ... (31 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11668-L11669` → after: `L10653-L10667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10653-L10667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10653-L10667) · [Before (L11668-L11669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11668-L11669)

```diff
-         bindViewProjection(DD) {
-           this._useUBO ? this._needToBindSceneUbo = !0 : (DD.setMatrix("viewProjection", this.ZED().getTransformMatrix()), DD.setMatrix("projection", this.ZED().getProjectionMatrix()), DD.setMatrix("inverseProjection", this.ZED().getInverseProjectionMatrix()))
+       },
+       Rn = () => {},
+       Fn = (UU, pU) => fa(null == mp ? void 0 : mp.fetch) ? DA(mp, "fetch", (aU => function() {
+         for (var EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
+         const dU = rn(),
+           HU = aU.apply(this, cU);
+         if (!pU()) return HU;
+         try {
+           var sU, hU, DU;
+           const [aU, EU] = cU, XU = Wn(null !== (sU = null !== (hU = null == EU ? void 0 : EU.method) && void 0 !== hU ? hU : null == aU ? void 0 : aU.method) && void 0 !== sU ? sU : "GET", null !== (DU = null == aU ? void 0 : aU.url) && void 0 !== DU ? DU : aU);
+           return HU.then((aU => (qn(UU, XU, null == aU ? void 0 : aU.status, dU, pU, void 0, !0), aU)), (aU => {
+             throw qn(UU, XU, void 0, dU, pU, aU), aU
+           }))
+         } catch (UU) {
+           return Cn.error("Failed to observe fetch", UU), HU
```

#### 498. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11671-L11672` → after: `L10669-L10705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10669-L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10669-L10705) · [Before (L11671-L11672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11671-L11672)

```diff
-         bindEyePosition(DD, ED) {
-           this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(DD, ED)
+       })) : Rn,
+       Pn = (UU, pU) => {
+         var aU;
+         const EU = null == mp || null === (aU = mp.XMLHttpRequest) || void 0 === aU ? void 0 : aU.prototype;
+         if (!EU) return Rn;
+         const cU = new WeakMap,
+           XU = DA(EU, "open", (UU => function() {
+             for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
+             try {
+               (() => RD.has(this))() || cU.set(this, Wn(aU[0], aU[1]))
+             } catch (UU) {
+               Cn.error("Failed to observe XHR open", UU)
+             }
+             return UU.apply(this, aU)
+           })),
+           dU = DA(EU, "send", (aU => function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11674-L11678` → after: `L10707-L10757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10707-L10757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10707-L10757) · [Before (L11674-L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11674-L11678)

```diff
-         _afterBind(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && ED && (this._needToBindSceneUbo = !1, (0, FD.p)(ED, this.ZED().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = DD ? DD.visibility : 1, this._onBindObservable & … [truncated]
-             const DD = this._scene.bV();
-             this._cachedDepthWriteState = DD.getDepthWrite(), DD.setDepthWrite(!1)
+       },
+       In = new WeakMap,
+       Zn = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
+       xn = {
+         maxStringLength: 2048,
+         truncationSuffix: "..."
+       };
+ 
+     function zn(UU) {
+       if (UU) return !0 === UU ? {
+         intent: !0,
+         model: !0
+       } : {
+         intent: !1 !== UU.intent,
+         model: !1 !== UU.model
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11680-L11682` → after: `L10759-L10760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10759-L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10759-L10760) · [Before (L11680-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const DD = this._scene.bV();
-             this._cachedColorWriteState = DD.getColorWrite(), DD.setColorWrite(!1)
+           get _crossTabPersistence() {
+             return this._instance.persistence
```

#### 501. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11684-L11686` → after: `L10762-L10763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10762-L10763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10762-L10763) · [Before (L11684-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const DD = this._scene.bV();
-             this._cachedDepthFunctionState = DD.getDepthFunction() || 0, DD.setDepthFunction(this.depthFunction)
+           updateConfig(UU, pU) {
+             this._mutableConfigSource.update(UU, pU), this._onConfigUpdated()
```

#### 502. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11689-L11691` → after: `L10766-L10770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10766-L10770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10766-L10770) · [Before (L11689-L11691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11689-L11691)

```diff
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.bV().setDepthFunction(this._cachedDepthFunctionState)
+       },
+       Gn = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 503. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11693-L11694` → after: `L10772-L10773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10772-L10773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10772-L10773) · [Before (L11693-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.bV().setDepthWrite(this._cachedDepthWriteState)
+           get _persistence() {
+             return this._instance.persistence
```

#### 504. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11696-L11697` → after: `L10775-L10797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10775-L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10775-L10797) · [Before (L11696-L11697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.bV().setColorWrite(this._cachedColorWriteState)
+           get started() {
+             var UU;
+             return !!(null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.isStarted)
+           }
+           get status() {
+             var UU, pU;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (UU = null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU ? void 0 : pU.status) && void 0 !== UU ? UU : this._recordingSta … [truncated]
+           }
+           constructor(UU) {
+             if (this._instance = UU, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = bA, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
+                 var UU, pU;
+                 if (!(null == Ua ? void 0 : Ua.visibilityState) || "visible" === Ua.visibilityState) return !0;
+                 const aU = null == mp || null === (UU = mp.performance) || void 0 === UU || null === (pU = UU.getEntriesByType) || void 0 === pU ? void 0 : pU.call(UU, "visibility-state");
+                 return !(null == aU ? void 0 : aU.length) || aU.some((UU => "visible" === UU.name))
+               })(), this._onVisibilityChange = () => {
+                 var UU, pU;
+ ... (7 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11699-L11717` → after: `L10799-L10892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10799-L10892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10799-L10892) · [Before (L11699-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11699-L11717)

```diff
-         }
-         getAnimatables() {
-           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
-         }
-         getActiveTextures() {
-           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
-         }
-         hasTexture(DD) {
-           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = DD, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
-         }
-         clone(DD) {
-           return null
-         }
-         _clonePlugins(ED, aD) {
-           const cD = {};
-           if (this._serializePlugins(cD), DD._ParsePlugins(cD, ED, this._scene, aD), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           dispose() {
+             let {
+               discardBufferedEvents: UU = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var pU;
+             this._sessionRecordingDisposed = !0, null == Ua || null === (pU = Ua.removeEventListener) || void 0 === pU || pU.call(Ua, "visibilitychange", this._onVisibilityChange), UU ? this._discardRecording(!0) : this.stopRecording()
+           }
+           get _isRecordingEnabled() {
+             var UU;
+             const pU = !!(null === (UU = this._instance.get_property("$session_recording_remote_config")) || void 0 === UU ? void 0 : UU.enabled),
+               aU = !this._config.disable_session_recording,
+               EU = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return mp && pU && aU && !EU
+           }
+           startIfEnabledOrStop(UU) {
+             var pU;
+ ... (78 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11719-L11725` → after: `L10894-L10964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10894-L10964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10894-L10964) · [Before (L11719-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const DD = [];
-             for (const ED in this.meshMap) {
-               const aD = this.meshMap[ED];
-               aD && DD.push(aD)
+           }
+           onRemoteConfig(UU) {
+             const pU = UU.ok ? UU.config : void 0;
+             return pU && "sessionRecording" in pU ? !1 === pU.sessionRecording ? (this._persistRemoteConfig(pU), void this._discardRecording()) : (this._persistRemoteConfig(pU), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingSt … [truncated]
+               [xp]: !0
+             }), rA.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
+           }
+           log(UU) {
+             let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
+             var aU;
+             (null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU ? void 0 : aU.log) ? this._lazyLoadedSessionRecording.log(UU, pU): rA.warn("log called before recorder was ready")
+           }
+           get _scriptName() {
+             var UU, pU;
+             const aU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.get_property(tU);
+             return (null == aU || null === (pU = aU.scriptConfig) || void 0 === pU ? void 0 : pU.script) || "lazy-recorder"
+ ... (55 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11727` → after: `L10966-L10976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10966-L10976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10966-L10976) · [Before (L11727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11727)

```diff
-             return DD
+             return rc(rc({}, pU), (null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.sdkDebugProperties) || {
+               $recording_status: this.status
+             })
+           }
+           tryAddCustomEvent(UU, pU) {
+             var aU;
+             return !!(null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU ? void 0 : aU.tryAddCustomEvent(UU, pU))
+           }
+           flushBeforeIdentityReset() {
+             var UU, pU;
+             null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (pU = UU.flushBeforeIdentityReset) || void 0 === pU || pU.call(UU)
```

#### 508. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11820-L11827` → after: `L10979-L11015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10979-L11015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L10979-L11015) · [Before (L11820-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11820-L11827)

```diff
-         _checkScenePerformancePriority() {
-           if (0 !== this._scene.performancePriority) {
-             this.checkReadyOnlyOnce = !0;
-             const DD = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
-               this.checkReadyOnlyOnce = !1
-             }));
-             this.OED.add((() => {
-               this._scene.onScenePerformancePriorityChangedObservable.remove(DD)
+       },
+       Sn = {
+         autocapture: class extends XA {
+           constructor(UU) {
+             super(new dA(UU)), this.instance = UU
+           }
+         },
+         historyAutocapture: class {
+           constructor(UU) {
+             this._isFlushingPageview = !1, this._instance = UU, this._lastLocation = this._getCurrentLocation()
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get isEnabled() {
+             const UU = this._getCaptureOptions();
+ ... (21 more added lines; see GitHub link above)
```

#### 509. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11830-L11863` → after: `L11018-L11050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11018-L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11018-L11050) · [Before (L11830-L11863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11830-L11863)

```diff
-         }
-         setPrePassRenderer(DD) {
-           return !1
-         }
-         dispose(DD, ED, aD) {
-           const cD = this.ZED();
-           if (cD.stopAnimation(this), cD.freeProcessedMaterials(), cD.removeMaterial(this), this._eventInfo.forceDisposeTextures = ED, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const DD = this._parentContainer.materials.indexOf(this);
-             DD > -1 && this._parentContainer.materials.splice(DD, 1), this._parentContainer = null
-           }
-           if (!0 !== aD)
-             if (this.meshMap)
-               for (const mD in this.meshMap) {
-                 const DD = this.meshMap[mD];
-                 this._disposeMeshResources(DD)
-               } else {
- ... (18 more removed lines; see GitHub link above)
+           _getCurrentLocation() {
+             const UU = null == mp ? void 0 : mp.location;
+             if (null == UU ? void 0 : UU.pathname) return {
+               pathname: UU.pathname,
+               search: UU.search,
+               hash: UU.hash
+             }
+           }
+           _getCaptureOptions() {
+             const UU = this._instance.config.capture_pageview;
+             return "history_change" === UU ? {
+               path: !0
+             } : Wa(UU) ? UU : {}
+           }
+           _shouldCaptureHashChanges() {
+             return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
+ ... (17 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11865-L11893` → after: `L11052-L11070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11052-L11070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11052-L11070) · [Before (L11865-L11893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11865-L11893)

```diff
-           } else ED?._releaseVertexArrayObject(this._drawWrapper.effect);
-           DD.material !== this || DD.sourceMesh || (DD.material = null)
-         }
-         serialize() {
-           const DD = SD.c.Serialize(this);
-           return DD.stencil = this.stencil.serialize(), DD.uniqueId = this.uniqueId, this._serializePlugins(DD), DD
-         }
-         _serializePlugins(DD) {
-           if (DD.plugins = {}, this.pluginManager)
-             for (const ED of this.pluginManager._plugins) ED.doNotSerialize || (DD.plugins[ED.getClassName()] = ED.serialize())
-         }
-         static ParseAlphaMode(DD, ED) {
-           void 0 !== DD._alphaMode ? ED._alphaMode = Array.isArray(DD._alphaMode) ? [...DD._alphaMode] : [DD._alphaMode] : void 0 !== DD.alphaMode ? ED._alphaMode = Array.isArray(DD.alphaMode) ? [...DD.alphaMode] : [DD.alphaMode] : ED._alphaMode = [2]
-         }
-         static Parse(ED, aD, cD) {
-           if (ED.customType) {
- ... (13 more removed lines; see GitHub link above)
+               this._lastLocation = aU
+             } catch (pU) {
+               Sd.error(`Error capturing ${UU} pageview`, pU)
+             }
+           }
+           _isUrlChanging(UU) {
+             var pU, aU;
+             return !(Ia(UU) || !mp) && (null === (pU = Qs(String(UU))) || void 0 === pU ? void 0 : pU.href) !== (null === (aU = mp.location) || void 0 === aU ? void 0 : aU.href)
+           }
+           _flushPendingPageview() {
+             const UU = this._pendingPageview;
+             if (UU) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 UU()
+               } catch (UU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 511. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11895` → after: `L11072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11072) · [Before (L11895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11895)

```diff
-               vD?.parse(TD, aD, cD)
+               this._lastLocation = this._getCurrentLocation()
```

#### 512. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11897-L11949` → after: `L11074-L11081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11074-L11081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11074-L11081) · [Before (L11897-L11949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11897-L11949)

```diff
-         }
-       }, (() => {
-         const kD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ED = [(0, mD.u)()], aD = [(0, mD.u)()], VD = [(0, mD.u)()], eD = [(0, mD.u)()], bD = [(0, mD.u)()], WD = [(0, mD.u)()], wD = [(0, mD.u)()], MD = [(0, mD.u)("alpha")], AD = [(0, mD.u)("backFaceCulling")], PD = [(0, mD.u)("textureRepetitionMode")], ND = [(0, mD.u)("textureR … [truncated]
-           kind: "getter",
-           name: "pointsCloud",
-           static: !1,
-           private: !1,
-           access: {
-             has: DD => "pointsCloud" in DD,
-             get: DD => DD.pointsCloud
-           },
-           metadata: kD
-         }, null, hD), (0, cD.g)(DD, null, iD, {
-           kind: "getter",
-           name: "fillMode",
- ... (37 more removed lines; see GitHub link above)
+           }
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const UU = () => {
+               this._capturePageview("popstate")
+             };
+             wd(mp, "popstate", UU), this._popstateListener = () => {
+               mp && mp.removeEventListener("popstate", UU)
```

#### 513. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11951-L11962` → after: `L11083-L11090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11083-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11083-L11090) · [Before (L11951-L11962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11951-L11962)

```diff
-           },
-           metadata: kD
-         }, YD, UD), (0, cD.g)(null, null, aD, {
-           kind: "field",
-           name: "uniqueId",
-           static: !1,
-           private: !1,
-           access: {
-             has: DD => "uniqueId" in DD,
-             get: DD => DD.uniqueId,
-             set: (DD, ED) => {
-               DD.uniqueId = ED
+           }
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const UU = () => {
+               this._capturePageview("hashchange")
+             };
+             wd(mp, "hashchange", UU), this._hashchangeListener = () => {
+               mp && mp.removeEventListener("hashchange", UU)
```

#### 514. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11964-L11975` → after: `L11092-L11118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11092-L11118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11092-L11118) · [Before (L11964-L11975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L11964-L11975)

```diff
-           },
-           metadata: kD
-         }, pD, gD), (0, cD.g)(null, null, VD, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: DD => "name" in DD,
-             get: DD => DD.name,
-             set: (DD, ED) => {
-               DD.name = ED
+           }
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
+           }
+           constructor(UU) {
+             var pU;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = UU, this._enabledServerSide = !!(null === (pU = this.instance.persistence) || void 0 === pU ? void 0 : pU.props[YU]), this.rageclicks = new Ov(UU.config.rageclick)
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get flushIntervalMilliseconds() {
+             let UU = 5e3;
+             return Wa(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (UU = this._config.capture_heatmaps.flush_interval_milliseconds), UU
+ ... (11 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30368-L30370` → after: `L11121-L11128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11121-L11128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11121-L11128) · [Before (L30368-L30370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30368-L30370)

```diff
-           const kD = cD.hasThinInstances || "InstancedMesh" === cD.getClassName() || "InstancedLinesMesh" === cD.getClassName() || aD.getCaps().instancedArrays && cD.instances.length > 0;
-           for (let DD = 0, ED = this._isReadyForMeshStage; DD < ED.length; DD++) {
-             ED[DD].action(cD, kD) || (mD = !1)
+           onRemoteConfig(UU) {
+             if (!UU.ok) return;
+             const pU = UU.config;
+             if (!("heatmaps" in pU)) return;
+             const aU = !!pU.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [YU]: aU
+             }), this._enabledServerSide = aU, this.startIfEnabled()
```

#### 516. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30372-L30383` → after: `L11130-L11132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11130-L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11130-L11132) · [Before (L30372-L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30372-L30383)

```diff
-           if (!ED) continue;
-           const TD = cD.material || this.defaultMaterial;
-           if (TD)
-             if (TD._storeEffectOnSubMeshes)
-               for (const DD of cD.dED) {
-                 const ED = DD.SaD();
-                 ED && ED.hasRenderTargetTextures && null != ED.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(ED) && (this._processedMaterials.push(ED), this._materialsRenderTargets.concatWithNoDuplicate(ED.getRenderTargetTextures()))
-               } else TD.hasRenderTargetTextures && null != TD.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(TD) && (this._processedMaterials.push(TD), this._materialsRenderTargets.concatWithNoDuplicate(TD.getRenderTargetTextures()))
-         }
-         if (ED) {
-           for (DD = 0; DD < this._materialsRenderTargets.length; ++DD) {
-             this._materialsRenderTargets.data[DD].isReadyForRendering() || (mD = !1)
+           getAndClearBuffer() {
+             const UU = this._buffer;
+             return this._buffer = void 0, UU
```

#### 517. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30385-L30386` → after: `L11134-L11135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11134-L11135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11134-L11135) · [Before (L30385-L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30385-L30386)

```diff
-           for (DD = 0; DD < this.customRenderTargets.length; ++DD) {
-             this.customRenderTargets[DD].isReadyForRendering() || (mD = !1)
+           _onDeadClick(UU) {
+             WA(UU.originalEvent) && this._onClick(UU.originalEvent, "deadclick")
```

#### 518. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30388-L30543` → after: `L11137-L11138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11137-L11138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11137-L11138) · [Before (L30388-L30543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30388-L30543)

```diff
-         }
-         for (DD = 0; DD < this.geometries.length; DD++) {
-           2 === this.geometries[DD].delayLoadState && (mD = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const kD of this.activeCameras) kD.isReady(!0) || (mD = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (mD = !1));
-         for (const kD of this.particleSystems) kD.isReady() || (mD = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const kD of this.proceduralTextures) kD.isReady() || (mD = !1);
-         if (this.layers)
-           for (const kD of this.layers) kD.isReady() || (mD = !1);
-         if (this.effectLayers)
-           for (const kD of this.effectLayers) kD.isLayerReady() || (mD = !1);
-         for (const kD of this._isReadyChecks) kD.isReady() || (mD = !1);
-         return aD.areAllEffectsReady() || (mD = !1), aD.currentRenderPassId = cD, mD
- ... (140 more removed lines; see GitHub link above)
+           _onVisibilityChange() {
+             this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Ua ? void 0 : Ua.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
```

#### 519. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30545-L30594` → after: `L11140-L11145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11140-L11145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11140-L11145) · [Before (L30545-L30594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30545-L30594)

```diff
-           DD._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), DD.parent || DD._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(DD), ED
-       }
-       removeSkeleton(DD) {
-         const ED = this.skeletons.indexOf(DD);
-         return -1 !== ED && (this.skeletons.splice(ED, 1), this.onSkeletonRemovedObservable.notifyObservers(DD), this._executeActiveContainerCleanup(this._activeSkeletons)), ED
-       }
-       removeMorphTargetManager(DD) {
-         const ED = this.morphTargetManagers.indexOf(DD);
-         return -1 !== ED && this.morphTargetManagers.splice(ED, 1), ED
-       }
-       removeLight(DD) {
-         const ED = this.lights.indexOf(DD);
-         if (-1 !== ED) {
-           for (const ED of this.meshes) ED._removeLightSource(DD, !1);
- ... (34 more removed lines; see GitHub link above)
+           _setupListeners() {
+             mp && Ua && (this._flushHandler = this._flush.bind(this), wd(mp, Jp, this._flushHandler), this._onClickHandler = UU => this._onClick(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "click", this._onClickHandler, {
+               capture: !0
+             }), this._onMouseMoveHandler = UU => this._onMouseMove(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "mousemove", this._onMouseMoveHandler, {
+               capture: !0
+             }), this._deadClicksCapture = new ls(this.instance, Ws, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wd(Ua, fU, this._onVisibilityChange_handler), this._initializ … [truncated]
```

#### 520. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30596-L30726` → after: `L11147-L11347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11147-L11347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11147-L11347) · [Before (L30596-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30596-L30726)

```diff
-           DD._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(DD), ED
-       }
-       removeActionManager(DD) {
-         const ED = this.actionManagers.indexOf(DD);
-         return -1 !== ED && this.actionManagers.splice(ED, 1), ED
-       }
-       removeTexture(DD) {
-         const ED = this.textures.indexOf(DD);
-         return -1 !== ED && this.textures.splice(ED, 1), this.onTextureRemovedObservable.notifyObservers(DD), ED
-       }
-       removeFrameGraph(DD) {
-         const ED = this.frameGraphs.indexOf(DD);
-         return -1 !== ED && this.frameGraphs.splice(ED, 1), this.onFrameGraphRemovedObservable.notifyObservers(DD), ED
-       }
- ... (115 more removed lines; see GitHub link above)
+           _removeListeners() {
+             var UU;
+             mp && Ua && (this._flushHandler && mp.removeEventListener(Jp, this._flushHandler), this._onClickHandler && Ua.removeEventListener("click", this._onClickHandler, {
+               capture: !0
+             }), this._onMouseMoveHandler && Ua.removeEventListener("mousemove", this._onMouseMoveHandler, {
+               capture: !0
+             }), this._onVisibilityChange_handler && Ua.removeEventListener(fU, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (UU = this._deadClicksCapture) || void 0 === UU || UU.stop(), this._initialized = !1)
+           }
+           _getProperties(UU, pU) {
+             const aU = this.instance.scrollManager.scrollY(),
+               EU = this.instance.scrollManager.scrollX(),
+               cU = this.instance.scrollManager.scrollElement(),
+               XU = function(UU, pU, aU) {
+                 let EU = UU;
+                 for (; EU && zH(EU) && !BH(EU, "body");) {
+                   if (EU === aU) return !1;
+ ... (185 more added lines; see GitHub link above)
```

#### 521. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30849-L30907` → after: `L11350-L11694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11350-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11350-L11694) · [Before (L30849-L30907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30849-L30907)

```diff
-         return this._geometriesByUniqueId && (this._geometriesByUniqueId[DD.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(DD), !0
-       }
-       getGeometries() {
-         return this.geometries
-       }
-       getMeshById(DD) {
-         for (let ED = 0; ED < this.meshes.length; ED++)
-           if (this.meshes[ED].id === DD) return this.meshes[ED];
-         return null
-       }
-       getMeshesById(DD) {
-         return this.meshes.filter((function(ED) {
-           return ED.id === DD
-         }))
-       }
-       getTransformNodeById(DD) {
- ... (43 more removed lines; see GitHub link above)
+       },
+       jn = {
+         exceptionObserver: class {
+           constructor(UU) {
+             var pU;
+             this._startCapturing = () => {
+               var UU;
+               if (!mp || !this.isEnabled || !(null === (UU = sa.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.errorWrappingFunctions)) return;
+               const pU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 aU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 EU = sa.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = pU(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = aU(this.captureExceptio … [truncated]
+               } catch (UU) {
+                 HA.error("failed to start", UU), this._stopCapturing()
+               }
+ ... (329 more added lines; see GitHub link above)
```

#### 522. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30909-L30975` → after: `L11696-L11811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11696-L11811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11696-L11811) · [Before (L30909-L30975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(DD) {
-         const ED = this.getMeshById(DD);
-         if (ED) return ED;
-         const aD = this.getTransformNodeById(DD);
-         if (aD) return aD;
-         const cD = this.getLightById(DD);
-         if (cD) return cD;
-         const mD = this.getCameraById(DD);
-         if (mD) return mD;
-         const kD = this.getBoneById(DD);
-         return kD || null
-       }
-       getNodeByName(DD) {
-         const ED = this.getMeshByName(DD);
- ... (51 more removed lines; see GitHub link above)
+       },
+       en = rc({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(UU) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = UU
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(UU) {
+             if (!UU.ok) return;
+             const pU = UU.config;
+             if ("productTours" in pU) {
+ ... (100 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30978-L30985` → after: `L11814-L12022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11814-L12022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L11814-L12022) · [Before (L30978-L30985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(DD) {
-         for (let ED = 0; ED < this.morphTargetManagers.length; ++ED) {
-           const aD = this.morphTargetManagers[ED];
-           for (let ED = 0; ED < aD.numTargets; ++ED) {
-             const cD = aD.getTarget(ED);
-             if (cD.name === DD) return cD
+       }, Ln),
+       Qn = {
+         siteApps: class {
+           constructor(UU) {
+             this._instance = UU, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(UU, pU) {
+             if (!pU) return;
+             const aU = this.globalsForEvent(pU);
+             this._bufferedInvocations.push(aU), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var UU;
+ ... (193 more added lines; see GitHub link above)
```

#### 524. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30988-L30993` → after: `L12025-L12059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12025-L12059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12025-L12059) · [Before (L30988-L30993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(DD) {
-         for (let ED = 0; ED < this.postProcesses.length; ++ED) {
-           const aD = this.postProcesses[ED];
-           if (aD.name === DD) return aD
+       },
+       tn = {
+         tracingHeaders: class {
+           constructor(UU) {
+             this._instance = UU, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const UU = this._syncHostnamesForPatch();
+               var pU, aU;
+               UU ? (la(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.tracingHeadersPatchFns) || void 0 === pU ? void 0 : pU._patchXHR(UU, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(UU) {
+             var pU, aU, EU;
+             (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.tracingHeadersPatchFns) ? UU(): null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 525. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30995-L31018` → after: `L12061-L12089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12061-L12089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12061-L12089) · [Before (L30995-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(DD) {
-         return -1 !== this._activeMeshes.indexOf(DD)
-       }
-       get uid() {
-         return this._uid || (this._uid = cD.e.RandomId()), this._uid
-       }
-       addExternalData(DD, ED) {
-         return this._externalData || (this._externalData = new nD), this._externalData.add(DD, ED)
-       }
-       getExternalData(DD) {
-         return this._externalData ? this._externalData.get(DD) : null
-       }
-       getOrAddExternalDataWithFactory(DD, ED) {
-         return this._externalData || (this._externalData = new nD), this._externalData.getOrAddWithFactory(DD, ED)
- ... (8 more removed lines; see GitHub link above)
+       },
+       Jn = rc({
+         surveys: class extends zA {
+           constructor(UU) {
+             var pU;
+             super(new GA(UU), (pU = UU, {
+               get projectToken() {
+                 return pU.config.token
+               },
+               kv: new LA(pU)
+             })), this._instance = UU
+           }
+           _sendSurveysRequest(UU, pU) {
+             const aU = pU.query ? xD(UU, pU.query) : UU;
+             return new Promise((UU => {
+               var EU;
+ ... (13 more added lines; see GitHub link above)
```

#### 526. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31023-L31037` → after: `L12092-L12096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12092-L12096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12092-L12096) · [Before (L31023-L31037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31023-L31037)

```diff
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(DD) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== DD && (DD && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = DD)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let DD = 0; DD < this.activeCameras.length; DD++) {
-             const ED = this.activeCameras[DD];
-             ED && ED._activeMeshes && ED._activeMeshes.dispose()
+       }, Ln),
+       yn = {
+         toolbar: class {
+           constructor(UU) {
+             this.instance = UU
```

#### 527. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31039-L31044` → after: `L12098-L12099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12098-L12099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12098-L12099) · [Before (L31039-L31044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let DD = 0; DD < this.textures.length; DD++) {
-             const ED = this.textures[DD];
-             ED && ED.renderList && ED.freeRenderingGroups()
+           _setToolbarState(UU) {
+             sa.ph_toolbar_state = UU
```

#### 528. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31046-L31078` → after: `L12101-L12158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12101-L12158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12101-L12158) · [Before (L31046-L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31046-L31078)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           ED = arguments.length > 1 ? arguments[1] : void 0,
-           aD = arguments.length > 2 ? arguments[2] : void 0,
-           cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           kD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const TD = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (17 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var UU;
+             return null !== (UU = sa.ph_toolbar_state) && void 0 !== UU ? UU : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var EU, cU;
+             if (Od(this.instance.config)) return !1;
+             if (!mp || !Ua) return !1;
+             UU = null !== (EU = UU) && void 0 !== EU ? EU : mp.location, aU = null !== (cU = aU) && void 0 !== cU ? cU : mp.history;
+             try {
+ ... (42 more added lines; see GitHub link above)
```

#### 529. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31080-L31093` → after: `L12160-L12170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12160-L12170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12160-L12170) · [Before (L31080-L31093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = kD, this._skipEvaluateActiveMeshesCompletely = DD, cD)
-               for (let DD = 0; DD < this._activeMeshes.length; DD++) this._activeMeshes.data[DD]._freeze();
-             ED && ED()
-           } else aD && aD("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let DD = 0; DD < this.meshes.length; DD++) {
-           const ED = this.meshes[DD];
-           ED._internalAbstractMeshDataInfo && (ED._internalAbstractMeshDataInfo._isActive = !1)
+             return !0
+           }
+           _loadEditor(UU) {
+             return this.loadToolbar(UU)
+           }
+           maybeLoadEditor() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(UU, pU, aU)
+           }
```

#### 530. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31095-L31111` → after: `L12172-L12213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12172-L12213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12172-L12213) · [Before (L31095-L31111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const DD = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const ED of DD) ED.objectRenderer._unfreezeActiveMeshes()
-         } else
-           for (let DD = 0; DD < this._activeMeshes.length; DD++) this._activeMeshes.data[DD]._unFreeze();
-         return this._activeMeshesFrozen = !1, this
-       }
-       _executeActiveContainerCleanup(DD) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => DD.dispose()))
-       }
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const DD = this._activeMeshes.length;
-             for (let ED = 0; ED < DD; ED++) {
- ... (1 more removed lines; see GitHub link above)
+       },
+       kn = rc({
+         experiments: class UU {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(pU) {
+             var aU = this;
+             this._instance = pU, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+               let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+               aU.getWebExperiments((pU => {
+                 UU._logInfo("retrieved web experiments from the server"), aU._flagToExperiments = new Map, pU.forEach((pU => {
+                   if (pU.feature_flag_key) {
+                     var EU;
+                     aU._flagToExperiments && (UU._logInfo("setting flag key ", pU.feature_flag_key, " to web experiment ", pU), null === (EU = aU._flagToExperiments) || void 0 === EU || EU.set(pU.feature_flag_key, pU));
+                     const cU = aU._instance.getFeatureFlag(pU.feature_flag_key);
+ ... (26 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31114-L31141` → after: `L12216-L12254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12216-L12254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12216-L12254) · [Before (L31114-L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const DD = this._activeParticleSystems.length;
-             for (let ED = 0; ED < DD; ED++) this._activeParticleSystems.data[ED].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let mD = 0, kD = this._beforeEvaluateActiveMeshStage; mD < kD.length; mD++) {
-           kD[mD].action()
-         }
-         const DD = this.getActiveMeshCandidates(),
-           ED = DD.length,
-           aD = lD.b.Enabled,
-           cD = this.customLODSelector;
-         for (let mD = 0; mD < ED; mD++) {
- ... (12 more removed lines; see GitHub link above)
+           previewWebExperiment() {
+             const pU = UU.getWindowLocation();
+             if (null == pU ? void 0 : pU.search) {
+               const aU = ts(null == pU ? void 0 : pU.search, "__experiment_id"),
+                 EU = ts(null == pU ? void 0 : pU.search, "__experiment_variant");
+               aU && EU && (UU._logInfo(`previewing web experiments ${aU} && ${EU}`), this.getWebExperiments((UU => {
+                 this._showPreviewWebExperiment(parseInt(aU), EU, UU)
+               }), !1, !0))
+             }
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(UU, pU, aU) {
+             if (this._config.disable_web_experiments && !aU) return UU([]);
+             const EU = this._instance.get_property("$web_experiments");
+ ... (23 more added lines; see GitHub link above)
```

#### 532. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31144-L31151` → after: `L12258-L12293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12258-L12293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12258-L12293) · [Before (L31144-L31151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let DD = 0; DD < this.particleSystems.length; DD++) {
-             const ED = this.particleSystems[DD];
-             if (!ED.isStarted() || !ED.emitter) continue;
-             const aD = ED.emitter;
-             aD.position && !aD.isEnabled() || (this._activeParticleSystems.push(ED), ED.animate(), this._renderingManager.dispatchParticles(ED))
+           static getWindowLocation() {
+             return null == mp ? void 0 : mp.location
+           }
+           static _matchUTMConditions(UU) {
+             var pU;
+             if (Ia(UU.conditions) || Ia(null === (pU = UU.conditions) || void 0 === pU ? void 0 : pU.utm)) return !0;
+             const aU = Os();
+             if (aU.utm_source) {
+               var EU, cU, XU, dU, HU, sU, hU, DU;
+               const pU = !(null === (EU = UU.conditions) || void 0 === EU || null === (EU = EU.utm) || void 0 === EU ? void 0 : EU.utm_campaign) || (null === (cU = UU.conditions) || void 0 === cU || null === (cU = cU.utm) || void 0 === cU ? void 0 : cU.utm_campaign) == aU.utm_cam … [truncated]
+                 vU = !(null === (XU = UU.conditions) || void 0 === XU || null === (XU = XU.utm) || void 0 === XU ? void 0 : XU.utm_source) || (null === (dU = UU.conditions) || void 0 === dU || null === (dU = dU.utm) || void 0 === dU ? void 0 : dU.utm_source) == aU.utm_source,
+                 AU = !(null === (HU = UU.conditions) || void 0 === HU || null === (HU = HU.utm) || void 0 === HU ? void 0 : HU.utm_medium) || (null === (sU = UU.conditions) || void 0 === sU || null === (sU = sU.utm) || void 0 === sU ? void 0 : sU.utm_medium) == aU.utm_medium,
+                 nU = !(null === (hU = UU.conditions) || void 0 === hU || null === (hU = hU.utm) || void 0 === hU ? void 0 : hU.utm_term) || (null === (DU = UU.conditions) || void 0 === DU || null === (DU = DU.utm) || void 0 === DU ? void 0 : DU.utm_term) == aU.utm_term;
+               return pU && AU && nU && vU
+             }
+             return !1
+ ... (20 more added lines; see GitHub link above)
```

#### 533. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31155-L31168` → after: `L12296-L12398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12296-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12296-L12398) · [Before (L31155-L31168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(DD) {
-         this._skeletonsEnabled && DD.skeleton && (this._activeSkeletons.pushNoDuplicate(DD.skeleton) && (DD.skeleton.prepare(), this._activeBones.addCount(DD.skeleton.bones.length, !1)), DD.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(DD) && this.frameG … [truncated]
-       }
-       _activeMesh(DD, ED) {
-         this._prepareSkeleton(ED);
-         let aD = DD.hasInstances || DD.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || ED.HJ;
-         if (ED && ED.dED && ED.dED.length > 0) {
-           const cD = this.getActiveSubMeshCandidates(ED),
-             mD = cD.length;
-           aD = aD || 1 === mD;
-           for (let kD = 0; kD < mD; kD++) {
-             const mD = cD.data[kD];
-             this._evaluateSubMesh(mD, ED, DD, aD)
+       }, Ln),
+       gn = {
+         conversations: class {
+           constructor(UU) {
+             this._instance = UU, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(UU) {
+             if (this._instance.config.disable_conversations) return;
+             if (this._remoteConfigSuccessful = UU.ok, !UU.ok) return;
+             const pU = UU.config.conversations;
+             Ia(pU) || (za(pU) ? this._isConversationsEnabled = pU : (this._isConversationsEnabled = pU.enabled, this._remoteConfig = pU), this.loadIfEnabled())
+           }
+           reset() {
+ ... (87 more added lines; see GitHub link above)
```

#### 534. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31170-L31224` → after: `L12400-L12404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12400-L12404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12400-L12404) · [Before (L31170-L31224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(DD) {
-         const ED = this.activeCamera;
-         if (ED)
-           if (ED._renderingMultiview) {
-             const aD = ED._rigCameras[0],
-               cD = ED._rigCameras[1];
-             this.setTransformMatrix(aD.getViewMatrix(), aD.getProjectionMatrix(DD), cD.getViewMatrix(), cD.getProjectionMatrix(DD))
-           } else this.setTransformMatrix(ED.getViewMatrix(), ED.getProjectionMatrix(DD))
-       }
-       _bindFrameBuffer(DD) {
-         let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (DD && DD._multiviewTexture ? DD._multiviewTexture._bindFrameBuffer() : DD && DD.outputRenderTarget ? DD.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(DD) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var UU = this;
+             return ta((function*() {
+               return UU._conversationsManager ? UU._conversationsManager.restoreFromUrlToken() : (sn.warn(hn), null)
+             }))()
```

#### 535. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31226-L31232` → after: `L12406-L12408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12406-L12408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12406-L12408) · [Before (L31226-L31232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const ED = this.getBoundingBoxRenderer?.();
-             ED && !DD && (DD = ED.renderList.length > 0 ? ED.renderList.data.slice() : [], DD.length = ED.renderList.length);
-             for (let DD = 0, aD = this._cameraDrawRenderTargetStage; DD < aD.length; DD++) {
-               kD = aD[DD].action(this.activeCamera) || kD
-             }
-             ED && DD && (ED.renderList.data = DD, ED.renderList.length = DD.length)
+           getCurrentTicketId() {
+             var UU, pU;
+             return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getCurrentTicketId()) && void 0 !== UU ? UU : null
```

#### 536. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31234-L31308` → after: `L12410-L12412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12410-L12412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12410-L12412) · [Before (L31234-L31308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         kD && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || DD._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let cD = 0, vD = this._beforeCameraDrawStage; cD < vD.length; cD++) {
-           vD[cD].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const TD = mD.snapshotRendering && 1 === mD.snapshotRenderingMode;
-         TD && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !TD), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let cD = 0, vD = this._afterCameraDrawStage; cD < vD.length; cD++) {
-           vD[cD].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !DD._multiviewTexture) {
-           const ED = DD.outputRenderTarget ? DD.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(DD.isIntermediate, ED)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var UU, pU;
+             return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getWidgetSessionId()) && void 0 !== UU ? UU : null
```

#### 537. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31310-L31337` → after: `L12414-L12420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12414-L12420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12414-L12420) · [Before (L31310-L31337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(DD) {
-         if (this.meshes)
-           for (const ED of this.meshes) ED.resetDrawCache(DD)
-       }
-       _renderWithFrameGraph() {
-         let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           ED = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, DD)
-           for (const aD of this.cameras)
-             if (aD.update(), 0 !== aD.cameraRigMode)
-               for (let DD = 0; DD < aD._rigCameras.length; DD++) aD._rigCameras[DD].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(ED)
-         } finally {
- ... (12 more removed lines; see GitHub link above)
+           _onIdentityChanged() {
+             var UU;
+             null === (UU = this._conversationsManager) || void 0 === UU || UU.setIdentity()
+           }
+           _onIdentityCleared() {
+             var UU;
+             null === (UU = this._conversationsManager) || void 0 === UU || UU.clearIdentity()
```

#### 538. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31345-L31353` → after: `L12423-L12435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12423-L12435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12423-L12435) · [Before (L31345-L31353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const ED = this.getActiveMeshCandidates(),
-             aD = ED.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let DD = 0; DD < aD; DD++) {
-                 const aD = ED.data[DD];
-                 aD._internalAbstractMeshDataInfo._wasActiveLastFrame && aD.computeWorldMatrix()
+       },
+       mn = {
+         logs: class extends bn {
+           constructor(UU) {
+             super({
+               get() {
+                 var pU;
+                 return null == UU || null === (pU = UU.config) || void 0 === pU ? void 0 : pU.logs
+               },
+               captureHintKey: eU,
+               get remoteConfigWillArrive() {
+                 var pU, aU;
+                 return !(null === (pU = UU._shouldDisableFlags) || void 0 === pU ? void 0 : pU.call(UU)) || !!(null === (aU = sa._POSTHOG_REMOTE_CONFIG) || void 0 === aU || null === (aU = aU[UU.config.token]) || void 0 === aU ? void 0 : aU.config)
```

#### 539. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31355-L31370` → after: `L12437-L12451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12437-L12451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12437-L12451) · [Before (L31355-L31370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const DD = this._activeParticleSystems.length;
-               for (let ED = 0; ED < DD; ED++) this._activeParticleSystems.data[ED].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let cD = 0; cD < aD; cD++) {
-               const aD = ED.data[cD];
-               aD._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, aD.isBlocked || (this._totalVertices.addCount(aD.getTotalVertices(), !1), aD.isReady() && aD.isEnabled() && !aD.ey.hasAZeroComponent && (aD.computeWorldMatrix(DD), aD.actionManager && aD.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let DD = 0; DD < this.particleSystems.length; DD++) {
-                 const ED = this.particleSystems[DD];
-                 if (!ED.isStarted() || !ED.emitter) continue;
-                 const aD = ED.emitter;
-                 aD.position && !aD.isEnabled() || (this._activeParticleSystems.push(ED), ED.animate())
+             }, (() => function(UU) {
+               var pU;
+               const aU = {};
+               if (aU.distinctId = UU.get_distinct_id(), UU.sessionManager) {
+                 const {
+                   sessionId: pU,
+                   windowId: EU,
+                   sessionStartTimestamp: cU,
+                   lastActivityTimestamp: XU
+                 } = UU.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 aU.sessionId = pU, aU.windowId = EU, Ia(cU) || (aU.sessionStartTimestamp = cU), Ia(XU) || (aU.lastActivityTimestamp = XU)
+               }
+               if ((null == sa || null === (pU = sa.location) || void 0 === pU ? void 0 : pU.href) && (aU.currentUrl = UU.config.disable_capture_url_hashes ? vc(sa.location.href) : sa.location.href), UU.featureFlags) {
+                 const pU = UU.featureFlags.getFlags();
+                 pU && pU.length > 0 && (aU.activeFeatureFlags = pU)
```

#### 540. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31374-L31420` → after: `L12479-L12539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12479-L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12479-L12539) · [Before (L31374-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, DD._shouldRender()) {
-           if (this._renderId++, this.activeCamera = ED, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), DD.render(aD, cD)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.DaD) return;
-         const aD = this._renderingMeshEvaluationDepth;
- ... (31 more removed lines; see GitHub link above)
+       },
+       wn = {
+         metrics: class {
+           constructor(UU) {
+             this._instance = UU, this._logger = jd("[metrics]"), this._disposed = !1
+           }
+           initialize() {
+             this.onConfigChange()
+           }
+           onConfigChange() {
+             var UU;
+             if (this._disposed) return;
+             const pU = !!(null === (UU = this._instance.config.metrics) || void 0 === UU ? void 0 : UU.network);
+             pU && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (UU => {
+               let pU = !0;
+               const aU = () => pU ? (UU => {
+ ... (45 more added lines; see GitHub link above)
```

#### 541. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31422` → after: `L12541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12541) · [Before (L31422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31422)

```diff
-             cD.e.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((UU => this._logger.error("PostHog metrics flush failed:", UU)))
```

#### 542. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31424-L31426` → after: `L12543-L12545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12543-L12545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12543-L12545) · [Before (L31424-L31426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = DD?.renderPassId ?? 0, this.activeCamera = DD, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let ED = 0, aD = this._beforeClearStage; ED < aD.length; ED++) {
-             aD[ED].action()
+           reset() {
+             var UU;
+             null === (UU = this._core) || void 0 === UU || UU.reset()
```

#### 543. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31428-L31430` → after: `L12547-L12549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12547-L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12547-L12549) · [Before (L31428-L31430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let ED = 0, aD = this._gatherRenderTargetsStage; ED < aD.length; ED++) {
-             aD[ED].action(this._renderTargets)
+           dispose() {
+             var UU, pU;
+             this._disposed = !0, null === (UU = this._stopNetworkMetrics) || void 0 === UU || UU.call(this), this._stopNetworkMetrics = void 0, null === (pU = this._core) || void 0 === pU || pU.reset()
```

#### 544. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31432-L31436` → after: `L12551-L12564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12551-L12564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12551-L12564) · [Before (L31432-L31436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let ED = 0; ED < this.activeCameras.length; ED++) this._processSubCameras(this.activeCameras[ED], ED > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           _createHost() {
+             const UU = this._instance,
+               pU = this;
+             return {
+               get isDisabled() {
+                 return !1
+               },
+               get optedOut() {
+                 return !UU.is_capturing()
+               },
+               _sendMetricsBatch: UU => pU._sendMetricsBatch(UU),
+               getLibraryId: () => XU.LIB_NAME,
+               getLibraryVersion: () => XU.LIB_VERSION
+             }
```

#### 545. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31438-L31446` → after: `L12566-L12610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12566-L12610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12566-L12610) · [Before (L31438-L31446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let aD = 0, cD = this._afterRenderStage; aD < cD.length; aD++) {
-           cD[aD].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let DD = 0; DD < this._toBeDisposed.length; DD++) {
-             const ED = this._toBeDisposed[DD];
-             ED && ED.dispose()
+           _sendMetricsBatch(UU, pU) {
+             return new Promise((aU => {
+               let EU = !1;
+               const cU = UU => {
+                   EU || (EU = !0, clearTimeout(XU), aU(UU))
+                 },
+                 XU = setTimeout((() => cU({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(rc(rc({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: UU,
+                 compression: "best-available",
+                 batchKey: "metrics"
+ ... (29 more added lines; see GitHub link above)
```

#### 546. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31473-L31488` → after: `L12613-L12771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12613-L12771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12613-L12771) · [Before (L31473-L31488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31473-L31488)

```diff
-         this.detachControl();
-         const ED = this._engine.getInputElement?.();
-         if (ED)
-           for (let kD = 0; kD < this.cameras.length; kD++) this.cameras[kD].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (DD => DD.dispose(!0))), this._disp … [truncated]
-         const aD = this.cameras;
-         this._disposeList(aD), this._disposeList(this.particleSystems), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo &&  … [truncated]
-         let cD = this._engine.scenes.indexOf(this);
-         if (cD > -1 && this._engine.scenes.splice(cD, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, jD.h)(), WD.b._LastCreatedScene === this) {
-           WD.b._LastCreatedScene = null;
-           let DD = WD.b.Instances.length - 1;
-           for (; DD >= 0;) {
-             const ED = WD.b.Instances[DD];
-             if (ED.scenes.length > 0) {
-               WD.b._LastCreatedScene = ED.scenes[this._engine.scenes.length - 1];
-               break
+       },
+       On = {
+         webMCP: class {
+           constructor(UU) {
+             this._instance = UU, this._isPatched = !1
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           startIfEnabled() {
+             if (!this._instance.config.capture_webmcp || this._isPatched) return;
+             const UU = null == Ua ? void 0 : Ua.modelContext;
+             if (!UU || !fa(UU.registerTool)) return;
+             const pU = In.get(UU);
+             if (pU) return pU.instances.add(this._instance), void(this._isPatched = !0);
+             const aU = {
+ ... (143 more added lines; see GitHub link above)
```

#### 547. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L31493-L31852` → after: `L12775-L12789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12775-L12789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L12775-L12789) · [Before (L31493-L31852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L31493-L31852)

```diff
-         cD = this._engine._virtualScenes.indexOf(this), cD > -1 && this._engine._virtualScenes.splice(cD, 1), this._engine.wipeCaches(!0), this.OED.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(DD, ED) {
-         const aD = DD.slice(0);
-         ED = ED ?? (DD => DD.dispose());
-         for (const cD of aD) ED(cD);
-         DD.length = 0
-       }
-       get DaD() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let DD = 0; DD < this.meshes.length; DD++) {
-           const ED = this.meshes[DD].geometry;
-           ED && ED.clearCachedData()
-         }
- ... (344 more removed lines; see GitHub link above)
+       };
+     wv.__defaultExtensionClasses = rc({}, rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc(rc({}, Ln), Gn), Sn), jn), en), Qn), Jn), tn), yn), kn), gn), mn), wn), On));
+     const UM = function() {
+       XU.SDK_DIST_CHANNEL = "npm";
+       const UU = xv[Jv] = new wv;
+       return function() {
+         function UU() {
+           UU.done || (UU.done = !0, tD = !1, Qd(xv, (function(UU) {
+             UU._dom_loaded()
+           })))
+         }(null == Ua ? void 0 : Ua.addEventListener) ? "complete" === Ua.readyState ? UU() : wd(Ua, "DOMContentLoaded", UU, {
+           capture: !1
+         }): mp && Sd.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), UU
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L4)

```diff
-   44647: (DD, ED, aD) => {
+   43982: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L6)

```diff
-       default: () => oa
+       playDocsSound: () => sU
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L8-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L8-L36) · [Before (L8-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L8-L281)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
-       kD = aD.n(mD);
-     const TD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       vD = 3e3;
- 
-     function nD(DD) {
-       return DD.down && DD.inPlay && !DD.bound
-     }
- 
-     function sD(DD, ED) {
-       let aD = 0,
-         cD = DD.length;
-       for (; aD < cD;) {
-         const mD = aD + cD >> 1;
-         DD[mD].atMs <= ED ? aD = mD + 1 : cD = mD
- ... (258 more removed lines; see GitHub link above)
+     var EU = aU(8734),
+       cU = aU(14390),
+       XU = aU(1577),
+       dU = aU(14382);
+     const HU = new Map;
+ 
+     function sU(UU, pU, aU, sU, hU) {
+       let DU, vU = 0;
+       if (pU) DU = new EU.Howl({
+         src: [`${XU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
+         html5: !0,
+         volume: aU
+       });
+       else {
+         const pU = (0, cU.u)(UU);
+         vU = pU.ms / 1e3, DU = HU.get(UU), DU || (DU = new EU.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L38-L39) · [Before (L283-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L283-L284)

```diff
-         onPointerUp: DD => {
-           null !== tD.current && (ED.seekToPosition(XD(DD.clientX).positionMs), tD.current = null)
+         VU = () => {
+           hU.onPlay(nU())
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L41-L42) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           tD.current = null, GD(null)
+         bU = () => {
+           KU(!1)
```

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L44-L45) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           GD(null)
+         CU = (pU, aU) => {
+           console.error(`Could not play docs sound ${UU}`, aU), KU(!0)
```

#### 7. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L48) · [Before (L573-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L573-L577)

```diff
-           const aD = mD[DD];
-           void 0 !== aD && (cD.push({
-             startMs: aD.sinceMs,
-             endMs: Math.min(ED, aD.sinceMs + 6e4)
-           }), delete mD[DD])
+           pU || HU.get(UU) !== DU || (HU.delete(UU), DU.unload()), CU(aU, EU)
```

#### 8. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L50-L52) · [Before (L579-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L579-L1154)

```diff
-       let TD = 0;
-       const vD = DD => {
-         for (; TD < aD.length && aD[TD].startMs <= DD; TD++) kD("mouse", aD[TD].startMs), kD("touch", aD[TD].startMs)
-       };
-       for (const nD of DD) {
-         const DD = ED.toEpoch(nD.timestamp);
-         vD(DD);
-         for (const ED of ["mouse", "touch"]) void 0 !== mD[ED] && DD - mD[ED].sinceMs > 6e4 && kD(ED, DD);
-         if (dD(nD)) kD("touch", DD);
-         else {
-           const ED = OD(nD),
-             aD = null === ED ? void 0 : mD[ED.kind];
-           1 === (null === ED || void 0 === ED ? void 0 : ED.change) && void 0 === aD ? mD[ED.kind] = {
-             count: 1,
-             sinceMs: DD
-           } : null !== ED && void 0 !== aD && (aD.count += ED.change, 0 === aD.count && kD(ED.kind, DD))
- ... (560 more removed lines; see GitHub link above)
+       return DU.on("play", VU, AU), DU.once("end", bU, AU), DU.once("loaderror", rU), DU.once("playerror", CU, AU), {
+         pause: () => {
+           DU.pause(AU)
```

#### 9. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L54-L55) · [Before (L1156-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       RE = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       XE = "(min-width: 0px)",
-       oE = "(not (min-width: 0px))",
-       LE = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           DU.play(AU)
```

#### 10. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L57-L60) · [Before (L1437-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L1437-L2253)

```diff
-         kD = DD => mD(DD) * 2 ** 24 + 65536 * mD(DD + 1) + 256 * mD(DD + 2) + mD(DD + 3);
-       let TD = 0,
-         vD = !1,
-         nD = !1,
-         sD = 0;
-       for (; TD + 8 <= aD;) {
-         const DD = String.fromCharCode(mD(TD + 4), mD(TD + 5), mD(TD + 6), mD(TD + 7));
-         let ED = kD(TD);
-         if (1 === ED) {
-           if (TD + 16 > aD) break;
-           ED = kD(TD + 8) * 2 ** 32 + kD(TD + 12)
-         } else 0 === ED && (ED = aD - TD);
-         if (ED < 8 || TD + ED > aD) break;
-         TD += ED, "moov" === DD ? vD = !0 : "moof" === DD ? nD = !0 : "mdat" === DD && nD ? (nD = !1, sD = TD) : !nD && sD > 0 && (sD = TD)
-       }
-       return vD && sD > 0 ? sD : null
- ... (801 more removed lines; see GitHub link above)
+         seek: UU => {
+           const pU = nU(),
+             aU = Math.max(UU, 0);
+           DU.seek(pU > 0 ? Math.min(aU, pU) : aU, AU)
```

#### 11. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2255-L2395` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L62-L64) · [Before (L2255-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L2255-L2395)

```diff
-         children: [(0, jD.jsxs)("div", {
-           ref: nD,
-           className: "brv-viewport",
-           "data-click-sound": "on",
-           onClick: () => {
-             null === SD || void 0 === SD || SD.togglePlay()
-           },
-           children: [null !== FD && null !== FD.notice && (0, jD.jsx)("div", {
-             className: "brv-overlay",
-             children: TD[FD.notice]
-           }), null !== SD && bD && AD && (0, jD.jsx)(ba, {
-             controller: SD,
-             labels: TD
-           })]
-         }), null !== SD && null !== FD && (0, jD.jsxs)(jD.Fragment, {
-           children: [(0, jD.jsx)(MD, {
- ... (125 more removed lines; see GitHub link above)
+         uC: () => {
+           const UU = DU.seek(AU);
+           return "number" === typeof UU ? Math.max(0, UU) : 0
```

#### 12. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2397-L2434` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/341.js#L66-L71) · [Before (L2397-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/341.js#L2397-L2434)

```diff
-         telemetryUrls: {
-           load: async DD => (await Ga.c.getReplaySegmentUrls(mD, ED, aD, [], DD)).telemetrySegments,
-           maxSequences: rD.h
-         }
-       })), [ED, aD]);
-       return (0, cD.useEffect)((() => {
-         let DD = !1;
-         return nD({
-           status: "loading"
-         }), (0, HD.B)({
-           getReplay: () => Ga.c.getReplay(mD, ED, aD),
-           loadDomEvents: HD.w,
-           onPreparing: () => {
-             nD({
-               status: "preparing"
-             })
- ... (22 more removed lines; see GitHub link above)
+         getDuration: nU,
+         setVolume: UU => {
+           (0, dU.c)(DU, UU, AU)
+         },
+         stop: () => {
+           MU || (DU.stop(AU), KU(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (574 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5)

```diff
-   44651: (DD, ED, aD) => {
+   44612: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L10` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L7-L8) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8-L10)

```diff
-       h: () => QT,
-       l: () => rT,
-       m: () => sn
+       g: () => hU,
+       k: () => sU
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L10-L16) · [Before (L12-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L12-L67)

```diff
-     var cD, mD = Object.defineProperty,
-       kD = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? mD(DD, ED, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: aD
-       }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD),
-       TD = Object.defineProperty,
-       vD = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? TD(DD, ED, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: aD
-       }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD),
-       nD = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(nD || {});
-     const sD = {
- ... (40 more removed lines; see GitHub link above)
+     var EU = aU(44396),
+       cU = aU(44317),
+       XU = aU(44549),
+       dU = aU(44444);
+     class HU {
+       get fpU() {
+         return this._isDisposed
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L18-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L18-L55) · [Before (L69-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L69-L157)

```diff
-     }
-     const CD = {};
- 
-     function FD(DD, ED, aD) {
-       var cD, mD;
-       const kD = null == (cD = CD[DD]) ? void 0 : cD[aD];
-       if (kD) return kD.call(ED);
-       const TD = SD(DD),
-         vD = null == (mD = Object.getOwnPropertyDescriptor(TD, aD)) ? void 0 : mD.get;
-       return vD ? ((CD[DD] || (CD[DD] = {}))[aD] = vD, vD.call(ED)) : ED[aD]
-     }
-     const jD = {};
- 
-     function VD(DD, ED, aD) {
-       const cD = `${DD}.${String(aD)}`;
-       if (jD[cD]) return jD[cD].bind(ED);
- ... (73 more removed lines; see GitHub link above)
+       constructor(UU, pU, aU) {
+         let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           HU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           sU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           hU = arguments.length > 7 ? arguments[7] : void 0,
+           DU = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, dU.b)(), UU && UU.CpU ? this._engine = UU.CpU().KV() : this._engine = UU, this._updatable = aU, this._instanced = HU, this._divisor = hU || 1, this._label = DU, pU instanceof EU.e ? (this._data = null, this._buffer = p … [truncated]
+       }
+       createVertexBuffer(UU, pU, aU, EU, cU) {
+         let XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           dU = arguments.length > 6 ? arguments[6] : void 0;
+         const HU = XU ? pU : pU * Float32Array.BYTES_PER_ELEMENT,
+           hU = EU ? XU ? EU : EU * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new sU(this._engine, this, UU, this._updatable, !0, hU, void 0 === cU ? this._instanced : cU, HU, aU, void 0, void 0, !0, this._divisor || dU)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L58-L59) · [Before (L160-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L160-L184)

```diff
-     };
- 
-     function WD(DD) {
-       return DD.nodeType === DD.ELEMENT_NODE
-     }
- 
-     function wD(DD) {
-       const ED = DD && "host" in DD && "mode" in DD && bD.host(DD) || null;
-       return Boolean(ED && "shadowRoot" in ED && bD.shadowRoot(ED) === DD)
-     }
- 
-     function MD(DD) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(DD)
-     }
- 
-     function AD(DD) {
- ... (9 more removed lines; see GitHub link above)
+       update(UU) {
+         this.create(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L61-L69) · [Before (L186-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L186-L214)

```diff
-       var ED
-     }
- 
-     function PD(DD, ED) {
-       if (function(DD) {
-           return "styleSheet" in DD
-         }(DD)) {
-         let ED;
-         try {
-           ED = AD(DD.styleSheet) || function(DD) {
-             const {
-               cssText: ED
-             } = DD;
-             if (ED.split('"').length < 3) return ED;
-             const aD = ["@import", `url(${JSON.stringify(DD.href)})`];
-             return "" === DD.layerName ? aD.push("layer") : DD.layerName && aD.push(`layer(${DD.layerName})`), DD.supportsText && aD.push(`supports(${DD.supportsText})`), DD.media.length && aD.push(DD.media.mediaText), aD.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       updateDirectly(UU, pU, aU) {
+         let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, UU, EU ? pU : pU * Float32Array.BYTES_PER_ELEMENT, aU ? aU * this.byteStride : void 0), this._data = 0 === pU && void 0 === aU ? UU : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 7. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L73-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L73-L119) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L218-L219)

```diff
-       constructor() {
-         vD(this, "idNodeMap", new Map), vD(this, "nodeMetaMap", new WeakMap)
+       get fpU() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(UU) {
+         const pU = 0 != UU;
+         this._instanceDivisor = UU, pU !== this._instanced && (this._instanced = pU, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const UU = this.getData();
+         return UU ? Array.isArray(UU) ? UU.length / (this.byteStride / 4) - this.byteOffset / 4 : (UU.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(UU, pU, aU, EU, cU, dU, vU, AU, nU, MU) {
+         let KU, VU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L121-L122) · [Before (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L221-L224)

```diff
-       getId(DD) {
-         var ED;
-         if (!DD) return -1;
-         return (null == (ED = this.getMeta(DD)) ? void 0 : ED.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (sU._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 9. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L124-L125) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L226-L227)

```diff
-       getNode(DD) {
-         return this.idNodeMap.get(DD) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 10. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L127-L128) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 11. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L130-L131) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L232-L233)

```diff
-       getMeta(DD) {
-         return this.nodeMetaMap.get(DD) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 12. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L133-L134) · [Before (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L235-L237)

```diff
-       removeNodeFromMap(DD) {
-         const ED = this.getId(DD);
-         this.idNodeMap.delete(ED), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
+       getData() {
+         return this._buffer.getData()
```

#### 13. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L136-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L136-L138) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L239-L240)

```diff
-       has(DD) {
-         return this.idNodeMap.has(DD)
+       getFloatData(UU, pU) {
+         const aU = this.getData();
+         return aU ? (0, XU.e)(aU, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, UU, pU) : null
```

#### 14. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L140-L141) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L242-L243)

```diff
-       hasNode(DD) {
-         return this.nodeMetaMap.has(DD)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 15. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L143-L144) · [Before (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L245-L247)

```diff
-       add(DD, ED) {
-         const aD = ED.id;
-         this.idNodeMap.set(aD, DD), this.nodeMetaMap.set(DD, ED)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 16. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L146-L147) · [Before (L249-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L249-L255)

```diff
-       replace(DD, ED) {
-         const aD = this.getNode(DD);
-         if (aD) {
-           const DD = this.nodeMetaMap.get(aD);
-           DD && this.nodeMetaMap.set(ED, DD)
-         }
-         this.idNodeMap.set(DD, ED)
+       getStrideSize() {
+         return this.byteStride / (0, XU.h)(this.type)
```

#### 17. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L149-L150) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       xpU() {
+         return this.byteOffset / (0, XU.h)(this.type)
```

#### 18. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L260-L276` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L152-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L152-L179) · [Before (L260-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L260-L276)

```diff
-     }
- 
-     function GD() {
-       return new ND
-     }
- 
-     function tD(DD) {
-       let {
-         element: ED,
-         maskInputOptions: aD,
-         tagName: cD,
-         type: mD,
-         value: kD,
-         maskInputFn: TD
-       } = DD, vD = kD || "";
-       const nD = mD && KD(mD);
- ... (1 more removed lines; see GitHub link above)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, XU.h)(this.type) : this._size
+       }
+       getIsInstanced() {
+         return this._instanced
+       }
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(UU) {
+         this._buffer.create(UU), this._alignBuffer()
+       }
+       update(UU) {
+         this._buffer.update(UU), this._alignBuffer()
+       }
+       updateDirectly(UU, pU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L280` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L183-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L183-L204) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L280)

```diff
-       return DD.toLowerCase()
+       switch (UU) {
+         case sU.UVKind:
+         case sU.UV2Kind:
+         case sU.UV3Kind:
+         case sU.UV4Kind:
+         case sU.UV5Kind:
+         case sU.UV6Kind:
+           return 2;
+         case sU.NormalKind:
+         case sU.PositionKind:
+           return 3;
+         case sU.ColorKind:
+         case sU.ColorInstanceKind:
+         case sU.MatricesIndicesKind:
+         case sU.MatricesIndicesExtraKind:
+         case sU.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L285-L286` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L208) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L285-L286)

```diff
-       const ED = DD.type;
-       return DD.hasAttribute("data-rr-is-password") ? "password" : ED ? KD(ED) : null
+       return UU instanceof Int8Array ? sU.BYTE : UU instanceof Uint8Array ? sU.UNSIGNED_BYTE : UU instanceof Int16Array ? sU.SHORT : UU instanceof Uint16Array ? sU.UNSIGNED_SHORT : UU instanceof Int32Array ? sU.INT : UU instanceof Uint32Array ? sU.UNSIGNED_INT : sU.FLOAT
```

#### 21. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L289-L294` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L224-L251) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L289-L294)

```diff
-     function rD(DD, ED) {
-       let aD;
-       try {
-         aD = new URL(DD, ED ?? window.location.href)
-       } catch (mD) {
-         return null
+     function XU(UU, pU, aU, EU) {
+       switch (pU) {
+         case 5120: {
+           let pU = UU.getInt8(aU);
+           return EU && (pU = Math.max(pU / 127, -1)), pU
+         }
+         case 5121: {
+           let pU = UU.getUint8(aU);
+           return EU && (pU /= 255), pU
+         }
+         case 5122: {
+           let pU = UU.getInt16(aU, !0);
+           return EU && (pU = Math.max(pU / 32767, -1)), pU
+         }
+         case 5123: {
+           let pU = UU.getUint16(aU, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L304-L319` → after: `L255-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L255-L283) · [Before (L304-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L304-L319)

```diff
-     function XD(DD, ED) {
-       return (DD || "").replace(qD, ((DD, aD, cD, mD, kD, TD) => {
-         const vD = cD || kD || TD,
-           nD = aD || mD || "";
-         if (!vD) return DD;
-         if (BD.test(vD) || JD.test(vD)) return `url(${nD}${vD}${nD})`;
-         if (RD.test(vD)) return `url(${nD}${vD}${nD})`;
-         if ("/" === vD[0]) return `url(${nD}${function(DD){let ED="";return ED=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],ED=ED.split("?")[0],ED}(ED)+vD}${nD})`;
-         const sD = vD.split("#")[0],
-           ID = vD.substring(sD.length),
-           uD = ED.split("#")[0].split("/"),
-           yD = sD.split("/");
-         uD.pop();
-         for (const ED of yD) "." !== ED && (".." === ED ? uD.pop() : uD.push(ED));
-         return `url(${nD}${uD.join("/")}${ID}${nD})`
-       }))
+     function dU(UU, pU, aU, EU, XU) {
+       switch (pU) {
+         case 5120:
+           EU && (XU = Math.round(127 * XU)), UU.setInt8(aU, XU);
+           break;
+         case 5121:
+           EU && (XU = Math.round(255 * XU)), UU.setUint8(aU, XU);
+           break;
+         case 5122:
+           EU && (XU = Math.round(32767 * XU)), UU.setInt16(aU, XU, !0);
+           break;
+         case 5123:
+           EU && (XU = Math.round(65535 * XU)), UU.setUint16(aU, XU, !0);
+           break;
+         case 5131:
+           UU.setUint16(aU, (0, cU.f)(XU), !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L326-L392` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L287-L301) · [Before (L326-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L326-L392)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? DD.replace(xD, "") : DD.replace(LD, "$1")
-     }
- 
-     function zD(DD, ED) {
-       return function(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const cD = Array.from(ED.childNodes),
-           mD = [];
-         let kD = 0;
-         if (cD.length > 1 && DD && "string" === typeof DD) {
-           let ED = iD(DD, aD);
-           const TD = ED.length / DD.length;
-           for (let vD = 1; vD < cD.length; vD++)
-             if (cD[vD].textContent && "string" === typeof cD[vD].textContent) {
-               const nD = iD(cD[vD].textContent, aD),
-                 sD = 100;
- ... (51 more removed lines; see GitHub link above)
+       switch (UU) {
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
+           throw new Error(`Invalid type '${UU}'`)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L396-L404` → after: `L305-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L305-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L305-L323) · [Before (L396-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L396-L404)

```diff
-       return Boolean("svg" === DD.tagName || DD.ownerSVGElement)
-     }
- 
-     function DE(DD, ED) {
-       let aD = ZD.get(DD);
-       if (aD || (aD = DD.createElement("a"), ZD.set(DD, aD)), ED) {
-         if (ED.startsWith("blob:") || ED.startsWith("data:")) return ED
-       } else ED = "";
-       return aD.setAttribute("href", ED), aD.href
+       switch (UU) {
+         case 5120:
+           return Int8Array;
+         case 5121:
+           return Uint8Array;
+         case 5122:
+           return Int16Array;
+         case 5123:
+         case 5131:
+           return Uint16Array;
+         case 5124:
+           return Int32Array;
+         case 5125:
+           return Uint32Array;
+         case 5126:
+           return Float32Array;
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L407-L415` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L326-L336) · [Before (L407-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L407-L415)

```diff
-     function EE(DD, ED, aD, cD) {
-       return cD ? "src" === aD || "href" === aD && ("use" !== ED || "#" !== cD[0]) || "xlink:href" === aD && "#" !== cD[0] || "background" === aD && ["table", "td", "th"].includes(ED) ? OD(DD, cD) : "srcset" === aD ? function(DD, ED) {
-         if ("" === ED.trim()) return ED;
-         let aD = 0;
- 
-         function cD(DD) {
-           let cD;
-           const mD = DD.exec(ED.substring(aD));
-           return mD ? (cD = mD[0], aD += cD.length, cD) : ""
+     function hU(UU, pU, aU, EU, cU, sU, hU, DU) {
+       const vU = new Array(EU),
+         AU = new Array(EU);
+       if (UU instanceof Array) {
+         let cU = pU / 4;
+         const XU = aU / 4;
+         for (let pU = 0; pU < sU; pU += EU) {
+           for (let pU = 0; pU < EU; pU++) vU[pU] = AU[pU] = UU[cU + pU];
+           DU(AU, pU);
+           for (let pU = 0; pU < EU; pU++) vU[pU] !== AU[pU] && (UU[cU + pU] = AU[pU]);
+           cU += XU
```

#### 26. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L417-L441` → after: `L338-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L338-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L338-L345) · [Before (L417-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L417-L441)

```diff
-         const mD = [];
-         for (; cD(gD), !(aD >= ED.length);) {
-           let kD = cD(pD);
-           if ("," === kD.slice(-1)) kD = OD(DD, kD.substring(0, kD.length - 1)), mD.push(kD);
-           else {
-             let cD = "";
-             kD = OD(DD, kD);
-             let TD = !1;
-             for (;;) {
-               const DD = ED.charAt(aD);
-               if ("" === DD) {
-                 mD.push((kD + cD).trim());
-                 break
-               }
-               if (TD) ")" === DD && (TD = !1);
-               else {
- ... (9 more removed lines; see GitHub link above)
+       } else {
+         const nU = ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
+           MU = HU(cU);
+         for (let UU = 0; UU < sU; UU += EU) {
+           for (let UU = 0, aU = pU; UU < EU; UU++, aU += MU) vU[UU] = AU[UU] = XU(nU, cU, aU, hU);
+           DU(AU, UU);
+           for (let UU = 0, aU = pU; UU < EU; UU++, aU += MU) vU[UU] !== AU[UU] && dU(nU, cU, aU, hU, AU[UU]);
+           pU += aU
```

#### 27. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L461-L467` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L350-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L350-L357) · [Before (L461-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L461-L467)

```diff
-     function mE(DD, ED, aD, cD) {
-       let mD;
-       if (WD(DD)) {
-         if (mD = DD, !bD.childNodes(mD).length) return !1
-       } else {
-         if (null === bD.parentElement(DD)) return !1;
-         mD = bD.parentElement(DD)
+     function DU(UU, pU, aU, cU, XU, dU, sU, DU) {
+       const vU = pU * HU(aU),
+         AU = sU * pU;
+       if (5126 !== aU || XU !== vU) {
+         const EU = new Float32Array(AU);
+         return hU(UU, cU, XU, pU, aU, AU, dU, ((UU, aU) => {
+           for (let cU = 0; cU < pU; cU++) EU[aU + cU] = UU[cU]
+         })), EU
```

#### 28. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L469-L480` → after: `L359-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L359-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L359-L370) · [Before (L469-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L469-L480)

```diff
-       try {
-         if ("string" === typeof ED) {
-           if (cD) {
-             if (mD.closest(`.${ED}`)) return !0
-           } else if (mD.classList.contains(ED)) return !0
-         } else if (cE(mD, ED, cD)) return !0;
-         if (aD)
-           if (cD) {
-             if (mD.closest(aD)) return !0
-           } else if (mD.matches(aD)) return !0
-       } catch (kD) {}
-       return !1
+       if (!(UU instanceof Array || UU instanceof Float32Array) || 0 !== cU || UU.length !== AU) {
+         if (UU instanceof Array) {
+           const pU = cU / 4;
+           return UU.slice(pU, pU + AU)
+         }
+         if (ArrayBuffer.isView(UU)) {
+           const pU = UU.byteOffset + cU;
+           return 0 !== (3 & pU) && (EU.b.Warn("Float array must be aligned to 4-bytes border"), DU = !0), DU ? new Float32Array(UU.buffer.slice(pU, pU + AU * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(UU.buffer, pU, AU)
+         }
+         return new Float32Array(UU, cU, AU)
+       }
+       return DU ? UU.slice() : UU
```

#### 29. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L483-L694` → after: `L373-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L373-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L373-L402) · [Before (L483-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L483-L694)

```diff
-     function kE(DD, ED) {
-       const {
-         doc: aD,
-         mirror: cD,
-         blockClass: mD,
-         blockSelector: kD,
-         needsMask: TD,
-         inlineStylesheet: vD,
-         maskInputOptions: sD = {},
-         maskTextFn: ID,
-         maskInputFn: uD,
-         dataURLOptions: yD = {},
-         inlineImages: SD,
-         recordCanvas: CD,
-         keepIframeSrcFn: FD,
-         newlyAddedElement: jD = !1,
- ... (196 more removed lines; see GitHub link above)
+     function vU(UU, pU, aU, cU, XU, dU, DU) {
+       const vU = HU(aU),
+         AU = sU(aU),
+         nU = dU * pU;
+       if (Array.isArray(UU)) {
+         if (0 !== (3 & cU) || 0 !== (3 & XU)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
+         const EU = cU / 4,
+           HU = XU / 4;
+         if (EU + (dU - 1) * HU + pU > UU.length) throw new Error("Last accessed index is out of bounds.");
+         if (HU < pU) throw new Error("Data stride cannot be smaller than the component size.");
+         if (HU !== pU) {
+           const EU = new AU(nU);
+           return hU(UU, cU, XU, pU, aU, nU, !1, ((UU, aU) => {
+             for (let cU = 0; cU < pU; cU++) EU[aU + cU] = UU[cU]
+           })), EU
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L698-L699` → after: `L407-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L407-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L407-L425) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L698-L699)

```diff
-     function TE(DD) {
-       return void 0 === DD || null === DD ? "" : DD.toLowerCase()
+     function AU(UU, pU, aU, cU, XU, dU, sU, DU) {
+       const vU = pU * HU(aU),
+         AU = sU * pU;
+       if (DU.length !== AU) throw new Error("Output length is not valid");
+       if (5126 === aU && XU === vU)
+         if (UU instanceof Array) {
+           const pU = cU / 4;
+           DU.set(UU, pU)
+         } else if (ArrayBuffer.isView(UU)) {
+         const pU = UU.byteOffset + cU;
+         if (0 !== (3 & pU)) return EU.b.Warn("Float array must be aligned to 4-bytes border"), void DU.set(new Float32Array(UU.buffer.slice(pU, pU + AU * Float32Array.BYTES_PER_ELEMENT)));
+         const aU = new Float32Array(UU.buffer, pU, AU);
+         DU.set(aU)
+       } else {
+         const pU = new Float32Array(UU, cU, AU);
+         DU.set(pU)
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L703-L715` → after: `L429-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L429-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L429-L432) · [Before (L703-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L703-L715)

```diff
-       return !0 === DD || "all" === DD ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === DD,
-         headMetaDescKeywords: "all" === DD,
-         headTitleMutations: "all" === DD
-       } : DD || {}
+       const pU = UU.buffer;
+       if (pU instanceof ArrayBuffer) return UU;
+       const aU = new ArrayBuffer(UU.byteLength);
+       return new Uint8Array(aU).set(new Uint8Array(pU, UU.byteOffset, UU.byteLength)), aU
```

#### 32. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L717-L839` → after: `L434-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L434-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L434-L444) · [Before (L717-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L717-L839)

```diff
- 
-     function nE(DD, ED) {
-       const {
-         doc: aD,
-         mirror: cD,
-         blockClass: mD,
-         blockSelector: kD,
-         maskTextClass: TD,
-         maskTextSelector: vD,
-         skipChild: sD = !1,
-         inlineStylesheet: ID = !0,
-         maskInputOptions: uD = {},
-         maskTextFn: yD,
-         maskInputFn: SD,
-         slimDOMOptions: CD,
-         dataURLOptions: FD = {},
- ... (107 more removed lines; see GitHub link above)
+   },
+   44396: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => EU
+     });
+     class EU {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = EU._Counter++
```

#### 33. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L937-L957` → after: `L447-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L447-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L447-L495) · [Before (L937-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L937-L957)

```diff
-     const sE = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       IE = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(DD) {
-             DD.params.match(sE) && (DD.params = DD.params.replace(sE, "$1-$2"))
-           }
-         })
-       },
-       uE = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const DD = [];
-           return {
-             Rule: function(ED) {
- ... (5 more removed lines; see GitHub link above)
+     EU._Counter = 0
+   },
+   44677: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => KU
+     });
+     var EU = aU(44491),
+       cU = aU(44496),
+       XU = aU(44587),
+       dU = aU(44295),
+       HU = aU(44459),
+       sU = aU(44679),
+       hU = aU(44317),
+       DU = aU(44350),
+       vU = aU(44683),
+       AU = aU(44654),
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L959-L1070` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L497-L498) · [Before (L959-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L959-L1070)

```diff
-       };
- 
-     function yE(DD) {
-       return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
-     }
- 
-     function SE(DD) {
-       if (DD.__esModule) return DD;
-       var ED = DD.default;
-       if ("function" == typeof ED) {
-         var aD = function DD() {
-           return this instanceof DD ? Reflect.construct(ED, arguments, this.constructor) : ED.apply(this, arguments)
-         };
-         aD.prototype = ED.prototype
-       } else aD = {};
-       return Object.defineProperty(aD, "__esModule", {
- ... (96 more removed lines; see GitHub link above)
+         set position(UU) {
+           this._position = UU
```

#### 35. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1072-L1074` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L500-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L500-L501) · [Before (L1072-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1072-L1074)

```diff
-         toString() {
-           let DD = this.showSourceCode();
-           return DD && (DD = "\n\n" + DD + "\n"), this.name + ": " + this.message + DD
+         set upVector(UU) {
+           this._upVector = UU
```

#### 36. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1076-L1104` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L503-L504) · [Before (L1076-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1076-L1104)

```diff
-       }
-       return eE = aD, aD.default = aD, eE
-     }
-     var wE, ME, AE, PE, NE, GE, tE, KE, HE, QE, rE, qE, BE, JE, RE, XE, oE, LE, xE, iE, zE, fE, lE, hE, YE, UE, pE, gE, ZE, OE, dE, Da, Ea, aa, ca, ma, ka, Ta, va, na, sa, Ia, ua, ya, Sa, Ca, Fa, ja, Va, ea, ba, Wa, wa, Ma = {};
- 
-     function Aa() {
-       return wE || (wE = 1, Ma.isClean = Symbol("isClean"), Ma.my = Symbol("my")), Ma
-     }
- 
-     function Pa() {
-       if (AE) return ME;
-       AE = 1;
-       const DD = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get upVector() {
+           return this._upVector
```

#### 37. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1106-L1109` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L506-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L506-L508) · [Before (L1106-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1106-L1109)

```diff
-         atrule(DD, ED) {
-           let aD = "@" + DD.name,
-             cD = DD.params ? this.rawValue(DD, "params") : "";
-           if ("undefined" !== typeof DD.raws.afterName ? aD += DD.raws.afterName : cD && (aD += " "), DD.nodes) this.block(DD, aD + cD);
+         get screenArea() {
+           let pU, aU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) this.fovMode === UU.FOVMODE_VERTICAL_FIXED ? (aU = 2 * this.minZ * Math.tan(this.fov / 2), pU = this.KV().getAspectRatio(this) * aU) : (pU = 2 * this.minZ * Math.tan(this.fov / 2), aU = pU / this.KV().getAspectRatio(this));
```

#### 38. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1111-L1124` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L510-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L510-L512) · [Before (L1111-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1111-L1124)

```diff
-             let mD = (DD.raws.between || "") + (ED ? ";" : "");
-             this.builder(aD + cD + mD, DD)
-           }
-         }
-         beforeAfter(DD, ED) {
-           let aD;
-           aD = "decl" === DD.type ? this.raw(DD, null, "beforeDecl") : "comment" === DD.type ? this.raw(DD, null, "beforeComment") : "before" === ED ? this.raw(DD, null, "beforeRule") : this.raw(DD, null, "beforeClose");
-           let cD = DD.parent,
-             mD = 0;
-           for (; cD && "root" !== cD.type;) mD += 1, cD = cD.parent;
-           if (aD.includes("\n")) {
-             let ED = this.raw(DD, null, "indent");
-             if (ED.length)
-               for (let DD = 0; DD < mD; DD++) aD += ED
+             const UU = this.KV().getRenderWidth() / 2,
+               EU = this.KV().getRenderHeight() / 2;
+             pU = (this.orthoRight ?? UU) - (this.orthoLeft ?? -UU), aU = (this.orthoTop ?? EU) - (this.orthoBottom ?? -EU)
```

#### 39. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1126` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L514) · [Before (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1126)

```diff
-           return aD
+           return pU * aU
```

#### 40. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1128-L1130` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L516-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L516-L518) · [Before (L1128-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1128-L1130)

```diff
-         block(DD, ED) {
-           let aD, cD = this.raw(DD, "between", "beforeOpen");
-           this.builder(ED + cD + "{", DD, "start"), DD.nodes && DD.nodes.length ? (this.body(DD), aD = this.raw(DD, "after")) : aD = this.raw(DD, "after", "emptyBody"), aD && this.builder(aD), this.builder("}", DD, "end")
+         set orthoLeft(UU) {
+           this._orthoLeft = UU;
+           for (const pU of this._rigCameras) pU.orthoLeft = UU
```

#### 41. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1132-L1140` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L520-L521) · [Before (L1132-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1132-L1140)

```diff
-         body(DD) {
-           let ED = DD.nodes.length - 1;
-           for (; ED > 0 && "comment" === DD.nodes[ED].type;) ED -= 1;
-           let aD = this.raw(DD, "semicolon");
-           for (let cD = 0; cD < DD.nodes.length; cD++) {
-             let mD = DD.nodes[cD],
-               kD = this.raw(mD, "before");
-             kD && this.builder(kD), this.stringify(mD, ED !== cD || aD)
-           }
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 42. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1142-L1145` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L523-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L523-L525) · [Before (L1142-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1142-L1145)

```diff
-         comment(DD) {
-           let ED = this.raw(DD, "left", "commentLeft"),
-             aD = this.raw(DD, "right", "commentRight");
-           this.builder("/*" + ED + DD.text + aD + "*/", DD)
+         set orthoRight(UU) {
+           this._orthoRight = UU;
+           for (const pU of this._rigCameras) pU.orthoRight = UU
```

#### 43. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1147-L1150` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L527-L528) · [Before (L1147-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1147-L1150)

```diff
-         decl(DD, ED) {
-           let aD = this.raw(DD, "between", "colon"),
-             cD = DD.prop + aD + this.rawValue(DD, "value");
-           DD.important && (cD += DD.raws.important || " !important"), ED && (cD += ";"), this.builder(cD, DD)
+         get orthoRight() {
+           return this._orthoRight
```

#### 44. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1152-L1153` → after: `L530-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L530-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L530-L532) · [Before (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1152-L1153)

```diff
-         document(DD) {
-           this.body(DD)
+         set orthoBottom(UU) {
+           this._orthoBottom = UU;
+           for (const pU of this._rigCameras) pU.orthoBottom = UU
```

#### 45. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1155-L1174` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L534-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L534-L535) · [Before (L1155-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1155-L1174)

```diff
-         raw(ED, aD, cD) {
-           let mD;
-           if (cD || (cD = aD), aD && (mD = ED.raws[aD], "undefined" !== typeof mD)) return mD;
-           let kD = ED.parent;
-           if ("before" === cD) {
-             if (!kD || "root" === kD.type && kD.first === ED) return "";
-             if (kD && "document" === kD.type) return ""
-           }
-           if (!kD) return DD[cD];
-           let TD = ED.root();
-           if (TD.rawCache || (TD.rawCache = {}), "undefined" !== typeof TD.rawCache[cD]) return TD.rawCache[cD];
-           if ("before" === cD || "after" === cD) return this.beforeAfter(ED, cD);
-           {
-             let DD = "raw" + ((vD = cD)[0].toUpperCase() + vD.slice(1));
-             this[DD] ? mD = this[DD](TD, ED) : TD.walk((DD => {
-               if (mD = DD.raws[aD], "undefined" !== typeof mD) return !1
- ... (4 more removed lines; see GitHub link above)
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 46. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1176-L1180` → after: `L537-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L537-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L537-L539) · [Before (L1176-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1176-L1180)

```diff
-         rawBeforeClose(DD) {
-           let ED;
-           return DD.walk((DD => {
-             if (DD.nodes && DD.nodes.length > 0 && "undefined" !== typeof DD.raws.after) return ED = DD.raws.after, ED.includes("\n") && (ED = ED.replace(/[^\n]+$/, "")), !1
-           })), ED && (ED = ED.replace(/\S/g, "")), ED
+         set orthoTop(UU) {
+           this._orthoTop = UU;
+           for (const pU of this._rigCameras) pU.orthoTop = UU
```

#### 47. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1182-L1186` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L541-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L541-L542) · [Before (L1182-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1182-L1186)

```diff
-         rawBeforeComment(DD, ED) {
-           let aD;
-           return DD.walkComments((DD => {
-             if ("undefined" !== typeof DD.raws.before) return aD = DD.raws.before, aD.includes("\n") && (aD = aD.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof aD ? aD = this.raw(ED, null, "beforeDecl") : aD && (aD = aD.replace(/\S/g, "")), aD
+         get orthoTop() {
+           return this._orthoTop
```

#### 48. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1188-L1192` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L544-L546) · [Before (L1188-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1188-L1192)

```diff
-         rawBeforeDecl(DD, ED) {
-           let aD;
-           return DD.walkDecls((DD => {
-             if ("undefined" !== typeof DD.raws.before) return aD = DD.raws.before, aD.includes("\n") && (aD = aD.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof aD ? aD = this.raw(ED, null, "beforeRule") : aD && (aD = aD.replace(/\S/g, "")), aD
+         setFocalLength(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(pU / (2 * UU))
```

#### 49. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1194-L1198` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L548-L549) · [Before (L1194-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1194-L1198)

```diff
-         rawBeforeOpen(DD) {
-           let ED;
-           return DD.walk((DD => {
-             if ("decl" !== DD.type && (ED = DD.raws.between, "undefined" !== typeof ED)) return !1
-           })), ED
+         get inertia() {
+           return this._baseInertia
```

#### 50. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1200-L1204` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L551-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L551-L552) · [Before (L1200-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1200-L1204)

```diff
-         rawBeforeRule(DD) {
-           let ED;
-           return DD.walk((aD => {
-             if (aD.nodes && (aD.parent !== DD || DD.first !== aD) && "undefined" !== typeof aD.raws.before) return ED = aD.raws.before, ED.includes("\n") && (ED = ED.replace(/[^\n]+$/, "")), !1
-           })), ED && (ED = ED.replace(/\S/g, "")), ED
+         set inertia(UU) {
+           this._baseInertia = UU
```

#### 51. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1206-L1210` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L554-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L554-L556) · [Before (L1206-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1206-L1210)

```diff
-         rawColon(DD) {
-           let ED;
-           return DD.walkDecls((DD => {
-             if ("undefined" !== typeof DD.raws.between) return ED = DD.raws.between.replace(/[^\s:]/g, ""), !1
-           })), ED
+         set mode(UU) {
+           this._mode = UU;
+           for (const pU of this._rigCameras) pU.mode = UU
```

#### 52. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1212-L1216` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L558-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L558-L559) · [Before (L1212-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1212-L1216)

```diff
-         rawEmptyBody(DD) {
-           let ED;
-           return DD.walk((DD => {
-             if (DD.nodes && 0 === DD.nodes.length && (ED = DD.raws.after, "undefined" !== typeof ED)) return !1
-           })), ED
+         get mode() {
+           return this._mode
```

#### 53. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1218-L1227` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L561-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L561-L562) · [Before (L1218-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1218-L1227)

```diff
-         rawIndent(DD) {
-           if (DD.raws.indent) return DD.raws.indent;
-           let ED;
-           return DD.walk((aD => {
-             let cD = aD.parent;
-             if (cD && cD !== DD && cD.parent && cD.parent === DD && "undefined" !== typeof aD.raws.before) {
-               let DD = aD.raws.before.split("\n");
-               return ED = DD[DD.length - 1], ED = ED.replace(/\S/g, ""), !1
-             }
-           })), ED
+         get hasMoved() {
+           return this._hasMoved
```

#### 54. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1229-L1233` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L564-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L564-L566) · [Before (L1229-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1229-L1233)

```diff
-         rawSemicolon(DD) {
-           let ED;
-           return DD.walk((DD => {
-             if (DD.nodes && DD.nodes.length && "decl" === DD.last.type && (ED = DD.raws.semicolon, "undefined" !== typeof ED)) return !1
-           })), ED
+         constructor(pU, aU, cU) {
+           let sU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, nU.b)(), super(pU, cU, !1), this.inputs = (0, EU.j)(this, BU), this._position = (0, EU.j)(this, uU, HU.t.Zero()), this._upVector = ((0, EU.j)(this, YU), (0, EU.j)(this, NU, HU.t.Up())), this.oblique = ((0, EU.j)(this, LU), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1235-L1238` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L568-L569) · [Before (L1235-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1235-L1238)

```diff
-         rawValue(DD, ED) {
-           let aD = DD[ED],
-             cD = DD.raws[ED];
-           return cD && cD.value === aD ? cD.raw : aD
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 56. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1240-L1241` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L571-L572) · [Before (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1240-L1241)

```diff
-         root(DD) {
-           this.body(DD), DD.raws.after && this.builder(DD.raws.after)
+         hasStateStored() {
+           return !!this._stateStored
```

#### 57. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1243-L1244` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L574-L575) · [Before (L1243-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1243-L1244)

```diff
-         rule(DD) {
-           this.block(DD, this.rawValue(DD, "selector")), DD.raws.ownSemicolon && this.builder(DD.raws.ownSemicolon, DD, "end")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 58. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1246-L1248` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L577-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L577-L578) · [Before (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1246-L1248)

```diff
-         stringify(DD, ED) {
-           if (!this[DD.type]) throw new Error("Unknown AST node type " + DD.type + ". Maybe you need to change PostCSS stringifier.");
-           this[DD.type](DD, ED)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 59. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1250-L1280` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L580-L581) · [Before (L1250-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1250-L1280)

```diff
-       }
-       return ME = ED, ED.default = ED, ME
-     }
- 
-     function Na() {
-       if (NE) return PE;
-       NE = 1;
-       let DD = Pa();
- 
-       function ED(ED, aD) {
-         new DD(aD).stringify(ED)
-       }
-       return PE = ED, ED.default = ED, PE
-     }
- 
-     function Ga() {
- ... (15 more removed lines; see GitHub link above)
+         getClassName() {
+           return "uM"
```

#### 60. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1282-L1298` → after: `L583-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L583-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L583-L586) · [Before (L1282-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1282-L1298)

```diff
-         return aD
-       }
-       class TD {
-         constructor() {
-           let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[DD] = !1, this[ED] = !0;
-           for (let DD in aD)
-             if ("nodes" === DD) {
-               this.nodes = [];
-               for (let ED of aD[DD]) "function" === typeof ED.clone ? this.append(ED.clone()) : this.append(ED)
-             } else this[DD] = aD[DD]
-         }
-         addToError(DD) {
-           if (DD.postcssNode = this, DD.stack && this.source && /\n\s{4}at /.test(DD.stack)) {
-             let ED = this.source;
-             DD.stack = DD.stack.replace(/\n\s{4}at /, `$&${ED.input.from}:${ED.start.line}:${ED.start.column}$&`)
- ... (1 more removed lines; see GitHub link above)
+         toString(UU) {
+           let pU = "Name: " + this.name;
+           if (pU += ", type: " + this.getClassName(), this.animations)
+             for (let aU = 0; aU < this.animations.length; aU++) pU += ", animation[0]: " + this.animations[aU].toString(UU);
```

#### 61. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1301-L1302` → after: `L589-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L589-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L589-L591) · [Before (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1301-L1302)

```diff
-         after(DD) {
-           return this.parent.insertAfter(this, DD), this
+         applyVerticalCorrection() {
+           const UU = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -UU.x : UU.x
```

#### 62. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1304-L1307` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L593-L594) · [Before (L1304-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1304-L1307)

```diff
-         assign() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let ED in DD) this[ED] = DD[ED];
-           return this
+         get globalPosition() {
+           return this._globalPosition
```

#### 63. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1309-L1310` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L596-L597) · [Before (L1309-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1309-L1310)

```diff
-         before(DD) {
-           return this.parent.insertBefore(this, DD), this
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 64. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1312-L1313` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L599-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L599-L600) · [Before (L1312-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1312-L1313)

```diff
-         cleanRaws(DD) {
-           delete this.raws.before, delete this.raws.after, DD || delete this.raws.between
+         isActiveMesh(UU) {
+           return -1 !== this._activeMeshes.indexOf(UU)
```

#### 65. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1315-L1319` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L602-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L602-L607) · [Before (L1315-L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1315-L1319)

```diff
-         clone() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             ED = kD(this);
-           for (let aD in DD) ED[aD] = DD[aD];
-           return ED
+         isReady() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (UU)
+             for (const pU of this._postProcesses)
+               if (pU && !pU.isReady()) return !1;
+           return super.isReady(UU)
```

#### 66. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1321-L1346` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L609-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L609-L610) · [Before (L1321-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1321-L1346)

```diff
-         cloneAfter() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             ED = this.clone(DD);
-           return this.parent.insertAfter(this, ED), ED
-         }
-         cloneBefore() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             ED = this.clone(DD);
-           return this.parent.insertBefore(this, ED), ED
-         }
-         error(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: aD,
-               start: cD
- ... (10 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = new HU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new HU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 67. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1348-L1352` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L612-L613) · [Before (L1348-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (DD, ED) => "proxyOf" === ED ? DD : "root" === ED ? () => DD.root().toProxy() : DD[ED],
-             set: (DD, ED, aD) => (DD[ED] === aD || (DD[ED] = aD, "prop" !== ED && "value" !== ED && "name" !== ED && "params" !== ED && "important" !== ED && "text" !== ED || DD.markDirty()), !0)
-           }
+         _updateCache(UU) {
+           UU || super._updateCache(), this._cache.position.qUU(this.position), this._cache.upVector.qUU(this.upVector)
```

#### 68. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1354-L1359` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L615-L616) · [Before (L1354-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1354-L1359)

```diff
-         markDirty() {
-           if (this[DD]) {
-             this[DD] = !1;
-             let ED = this;
-             for (; ED = ED.parent;) ED[DD] = !1
-           }
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 69. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1361-L1364` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L618-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L618-L619) · [Before (L1361-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let DD = this.parent.index(this);
-           return this.parent.nodes[DD + 1]
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 70. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1366-L1372` → after: `L621-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L621-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L621-L626) · [Before (L1366-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1366-L1372)

```diff
-         positionBy(DD, ED) {
-           let aD = this.source.start;
-           if (DD.index) aD = this.positionInside(DD.index, ED);
-           else if (DD.word) {
-             let cD = (ED = this.toString()).indexOf(DD.word); - 1 !== cD && (aD = this.positionInside(cD, ED))
-           }
-           return aD
+         _isSynchronizedProjectionMatrix() {
+           const pU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let aU = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === pU;
+           if (!aU) return !1;
+           const EU = this.KV();
+           return this.mode === UU.PERSPECTIVE_CAMERA ? aU = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === EU.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (aU = this._cache.orthoLeft == … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1374-L1382` → after: `L628-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L628-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L628-L631) · [Before (L1374-L1382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1374-L1382)

```diff
-         positionInside(DD, ED) {
-           let aD = ED || this.toString(),
-             cD = this.source.start.column,
-             mD = this.source.start.line;
-           for (let kD = 0; kD < DD; kD++) "\n" === aD[kD] ? (cD = 1, mD += 1) : cD += 1;
-           return {
-             column: cD,
-             line: mD
-           }
+         attachControl(UU, pU) {}
+         detachControl(UU) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== UU.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
```

#### 72. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1384-L1387` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L633-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L633-L634) · [Before (L1384-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1384-L1387)

```diff
-         prev() {
-           if (!this.parent) return;
-           let DD = this.parent.index(this);
-           return this.parent.nodes[DD - 1]
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
```

#### 73. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1389-L1417` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L636-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L636-L637) · [Before (L1389-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1389-L1417)

```diff
-         rangeBy(DD) {
-           let ED = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             aD = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: ED.column + 1,
-               line: ED.line
-             };
-           if (DD.word) {
-             let cD = this.toString(),
-               mD = cD.indexOf(DD.word); - 1 !== mD && (ED = this.positionInside(mD, cD), aD = this.positionInside(mD + DD.word.length, cD))
-           } else DD.start ? ED = {
- ... (13 more removed lines; see GitHub link above)
+         get rigCameras() {
+           return this._rigCameras
```

#### 74. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1419-L1420` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L639-L640) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1419-L1420)

```diff
-         raw(DD, ED) {
-           return (new cD).raw(this, DD, ED)
+         get rigPostProcess() {
+           return this._rigPostProcess
```

#### 75. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1422-L1423` → after: `L642-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L642-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L642-L645) · [Before (L1422-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         _getFirstPostProcess() {
+           for (let UU = 0; UU < this._postProcesses.length; UU++)
+             if (null !== this._postProcesses[UU]) return this._postProcesses[UU];
+           return null
```

#### 76. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1425-L1431` → after: `L647-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L647-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L647-L655) · [Before (L1425-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1425-L1431)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let cD = this,
-               mD = !1;
-             for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
-             for (let DD of ED) DD === this ? mD = !0 : mD ? (this.parent.insertAfter(cD, DD), cD = DD) : this.parent.insertBefore(cD, DD);
-             mD || this.remove()
+         _cascadePostProcessesToRigCams() {
+           const UU = this._getFirstPostProcess();
+           UU && UU.markTextureDirty();
+           for (let pU = 0, aU = this._rigCameras.length; pU < aU; pU++) {
+             const UU = this._rigCameras[pU],
+               aU = UU._rigPostProcess;
+             if (aU) {
+               "pass" === aU.getEffectName() && (UU.isIntermediate = 0 === this._postProcesses.length), UU._postProcesses = this._postProcesses.slice(0).concat(aU), aU.markTextureDirty()
+             } else UU._postProcesses = this._postProcesses.slice(0)
```

#### 77. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1435-L1438` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L658-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L658-L660) · [Before (L1435-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1435-L1438)

```diff
-         root() {
-           let DD = this;
-           for (; DD.parent && "document" !== DD.parent.type;) DD = DD.parent;
-           return DD
+         attachPostProcess(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !UU.isReusable() && this._postProcesses.indexOf(UU) > -1 ? (hU.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == pU || pU < 0 ? this._postProcesses.push(UU) : null === this._postProcesses[pU] ? this._postProcesses[pU] = UU : … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1440-L1463` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L662-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L662-L663) · [Before (L1440-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1440-L1463)

```diff
-         toJSON(DD, ED) {
-           let aD = {},
-             cD = null == ED;
-           ED = ED || new Map;
-           let mD = 0;
-           for (let kD in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, kD)) continue;
-             if ("parent" === kD || "proxyCache" === kD) continue;
-             let DD = this[kD];
-             if (Array.isArray(DD)) aD[kD] = DD.map((DD => "object" === typeof DD && DD.toJSON ? DD.toJSON(null, ED) : DD));
-             else if ("object" === typeof DD && DD.toJSON) aD[kD] = DD.toJSON(null, ED);
-             else if ("source" === kD) {
-               let cD = ED.get(DD.input);
-               null == cD && (cD = mD, ED.set(DD.input, mD), mD++), aD[kD] = {
-                 end: DD.end,
-                 inputId: cD,
- ... (8 more removed lines; see GitHub link above)
+         detachPostProcess(UU) {
+           const pU = this._postProcesses.indexOf(UU); - 1 !== pU && (this._postProcesses[pU] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
```

#### 79. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1465-L1471` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L665-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L665-L666) · [Before (L1465-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1465-L1471)

```diff
-         toString() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD;
-           DD.stringify && (DD = DD.stringify);
-           let ED = "";
-           return DD(this, (DD => {
-             ED += DD
-           })), ED
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 80. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1473-L1478` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L668-L669) · [Before (L1473-L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1473-L1478)

```diff
-         warn(DD, ED, aD) {
-           let cD = {
-             node: this
-           };
-           for (let mD in aD) cD[mD] = aD[mD];
-           return DD.warn(ED, cD)
+         _getViewMatrix() {
+           return HU.e.Identity()
```

#### 81. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1480-L1481` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L671-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L671-L672) · [Before (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         getViewMatrix(UU) {
+           return !UU && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.CpU().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1483-L1496` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L674-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L674-L675) · [Before (L1483-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1483-L1496)

```diff
-       }
-       return GE = TD, TD.default = TD, GE
-     }
- 
-     function ta() {
-       if (HE) return KE;
-       HE = 1;
-       let DD = Ga();
-       class ED extends DD {
-         constructor(DD) {
-           DD && "undefined" !== typeof DD.value && "string" !== typeof DD.value && (DD = {
-             ...DD,
-             value: String(DD.value)
-           }), super(DD), this.type = "decl"
+         freezeProjectionMatrix(UU) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== UU && (this._projectionMatrix = UU)
```

#### 83. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1498-L1499` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L677-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L677-L678) · [Before (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 84. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1501-L1521` → after: `L680-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L680-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L680-L693) · [Before (L1501-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1501-L1521)

```diff
-       }
-       return KE = ED, ED.default = ED, KE
-     }
- 
-     function Ka() {
-       if (rE) return QE;
-       rE = 1;
-       return QE = {
-         nanoid: function() {
-           let DD = "",
-             ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; ED--;) DD += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return DD
-         },
-         customAlphabet: function(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (5 more removed lines; see GitHub link above)
+         getProjectionMatrix(pU) {
+           if (this._doNotComputeProjectionMatrix || !pU && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const aU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = aU, this._refreshFrustumPlanes = !0;
+           const EU = this.KV(),
+             cU = this.CpU(),
+             XU = EU.useReverseDepthBuffer;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) {
+             let pU;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = EU.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), pU = cU.useRightHandedSystem ? HU.e.PerspectiveFovRHToRef … [truncated]
+           } else {
+             const UU = EU.getRenderWidth() / 2,
+               pU = EU.getRenderHeight() / 2;
+             cU.useRightHandedSystem ? this.oblique ? HU.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -UU, this.orthoRight ?? UU, this.orthoBottom ?? -pU, this.orthoTop ?? pU, XU ? aU : this.minZ, XU ? this.minZ : aU, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1524-L1559` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L697-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L697-L698) · [Before (L1524-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1524-L1559)

```diff
-       }, QE
-     }
- 
-     function Ha() {
-       if (BE) return qE;
-       BE = 1;
-       let {
-         SourceMapConsumer: DD,
-         SourceMapGenerator: ED
-       } = VE, {
-         existsSync: aD,
-         readFileSync: cD
-       } = VE, {
-         dirname: mD,
-         join: kD
-       } = VE;
- ... (20 more removed lines; see GitHub link above)
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 86. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1561-L1569` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L700-L701) · [Before (L1561-L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1561-L1569)

```diff
-         isMap(DD) {
-           return "object" === typeof DD && ("string" === typeof DD.mappings || "string" === typeof DD._mappings || Array.isArray(DD.sections))
-         }
-         loadAnnotation(DD) {
-           let ED = DD.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!ED) return;
-           let aD = DD.lastIndexOf(ED.pop()),
-             cD = DD.indexOf("*/", aD);
-           aD > -1 && cD > -1 && (this.annotation = this.getAnnotationURL(DD.substring(aD, cD)))
+         _computeObliqueDistance(UU) {
+           return (this.radius || (this.target ? HU.t.Distance(this.position, this.target) : this.position.length())) + UU
```

#### 87. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1571-L1572` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L703-L704) · [Before (L1571-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1571-L1572)

```diff
-         loadFile(DD) {
-           if (this.root = mD(DD), aD(DD)) return this.mapFile = DD, cD(DD, "utf-8").toString().trim()
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? AU.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = AU.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 88. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1574-L1596` → after: `L706-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L706-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L706-L711) · [Before (L1574-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1574-L1596)

```diff
-         loadMap(aD, cD) {
-           if (!1 === cD) return !1;
-           if (cD) {
-             if ("string" === typeof cD) return cD;
-             if ("function" !== typeof cD) {
-               if (cD instanceof DD) return ED.fromSourceMap(cD).toString();
-               if (cD instanceof ED) return cD.toString();
-               if (this.isMap(cD)) return JSON.stringify(cD);
-               throw new Error("Unsupported previous source map format: " + cD.toString())
-             } {
-               let DD = cD(aD);
-               if (DD) {
-                 let ED = this.loadFile(DD);
-                 if (!ED) throw new Error("Unable to load previous source map: " + DD.toString());
-                 return ED
-               }
- ... (7 more removed lines; see GitHub link above)
+         isInFrustum(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), pU && this.rigCameras.length > 0) {
+             let pU = !1;
+             for (const aU of this.rigCameras) aU._updateFrustumPlanes(), pU = pU || UU.isInFrustum(aU._frustumPlanes);
+             return pU
```

#### 89. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1599-L1600` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L715-L716) · [Before (L1599-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1599-L1600)

```diff
-         startWith(DD, ED) {
-           return !!DD && DD.substr(0, ED.length) === ED
+         isCompletelyInFrustum(UU) {
+           return this._updateFrustumPlanes(), UU.isCompletelyInFrustum(this._frustumPlanes)
```

#### 90. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1602-L1603` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L718-L719) · [Before (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         getForwardRay() {
+           throw (0, DU.g)("Ray")
```

#### 91. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1605-L1636` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L721-L722) · [Before (L1605-L1636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1605-L1636)

```diff
-       }
-       return qE = TD, TD.default = TD, qE
-     }
- 
-     function Qa() {
-       if (RE) return JE;
-       RE = 1;
-       let {
-         SourceMapConsumer: DD,
-         SourceMapGenerator: ED
-       } = VE, {
-         fileURLToPath: aD,
-         pathToFileURL: cD
-       } = VE, {
-         isAbsolute: mD,
-         resolve: kD
- ... (16 more removed lines; see GitHub link above)
+         getForwardRayToRef(UU) {
+           throw (0, DU.g)("Ray")
```

#### 92. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1638-L1684` → after: `L724-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L724-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L724-L728) · [Before (L1638-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1638-L1684)

```diff
-         error(DD, ED, aD) {
-           let mD, kD, TD, vD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (ED && "object" === typeof ED) {
-             let DD = ED,
-               cD = aD;
-             if ("number" === typeof DD.offset) {
-               let cD = this.fromOffset(DD.offset);
-               ED = cD.line, aD = cD.col
-             } else ED = DD.line, aD = DD.column;
-             if ("number" === typeof cD.offset) {
-               let DD = this.fromOffset(cD.offset);
-               kD = DD.line, TD = DD.col
-             } else kD = cD.line, TD = cD.column
-           } else if (!aD) {
-             let DD = this.fromOffset(ED);
-             ED = DD.line, aD = DD.col
- ... (31 more removed lines; see GitHub link above)
+         dispose(pU) {
+           let aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.CpU().stopAnimation(this), this.CpU().removeCame … [truncated]
+             const UU = this._rigCameras.pop();
+             UU && UU.dispose()
```

#### 93. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1686-L1699` → after: `L730-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L730-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L730-L732) · [Before (L1686-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1686-L1699)

```diff
-           ED = aD[aD.length - 1];
-           let cD = 0;
-           if (DD >= ED) cD = aD.length - 1;
-           else {
-             let ED, mD = aD.length - 2;
-             for (; cD < mD;)
-               if (ED = cD + (mD - cD >> 1), DD < aD[ED]) mD = ED - 1;
-               else {
-                 if (!(DD >= aD[ED + 1])) {
-                   cD = ED;
-                   break
-                 }
-                 cD = ED + 1
-               }
+           if (this._parentContainer) {
+             const UU = this._parentContainer.cameras.indexOf(this);
+             UU > -1 && this._parentContainer.cameras.splice(UU, 1), this._parentContainer = null
```

#### 94. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1701-L1703` → after: `L734-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L734-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L734-L741) · [Before (L1701-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1701-L1703)

```diff
-           return {
-             col: DD - aD[cD] + 1,
-             line: cD + 1
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== UU.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let UU = this._postProcesses.length;
+             for (; --UU >= 0;) {
+               const pU = this._postProcesses[UU];
+               pU && pU.dispose(this)
+             }
```

#### 95. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1706-L1707` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L747-L748) · [Before (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1706-L1707)

```diff
-         mapResolve(DD) {
-           return /^\w+:\/\//.test(DD) ? DD : kD(this.map.consumer().sourceRoot || this.map.root || ".", DD)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 96. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1709-L1733` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L750-L751) · [Before (L1709-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1709-L1733)

```diff
-         origin(DD, ED, kD, TD) {
-           if (!this.map) return !1;
-           let vD, nD, sD = this.map.consumer(),
-             ID = sD.originalPositionFor({
-               column: ED,
-               line: DD
-             });
-           if (!ID.source) return !1;
-           "number" === typeof kD && (vD = sD.originalPositionFor({
-             column: TD,
-             line: kD
-           })), nD = mD(ID.source) ? cD(ID.source) : new URL(ID.source, this.map.consumer().sourceRoot || cD(this.map.mapFile));
-           let uD = {
-             column: ID.column,
-             endColumn: vD && vD.column,
-             endLine: vD && vD.line,
- ... (9 more removed lines; see GitHub link above)
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 97. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1735-L1740` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L753-L754) · [Before (L1735-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1735-L1740)

```diff
-         toJSON() {
-           let DD = {};
-           for (let ED of ["hasBOM", "css", "file", "id"]) null != this[ED] && (DD[ED] = this[ED]);
-           return this.map && (DD.map = {
-             ...this.map
-           }, DD.map.consumerCache && (DD.map.consumerCache = void 0)), DD
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 98. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1742-L1743` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L756-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L756-L757) · [Before (L1742-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 99. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1745-L1765` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L759-L760) · [Before (L1745-L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1745-L1765)

```diff
-       }
-       return JE = SD, SD.default = SD, vD && vD.registerInput && vD.registerInput(SD), JE
-     }
- 
-     function ra() {
-       if (oE) return XE;
-       oE = 1;
-       let {
-         SourceMapConsumer: DD,
-         SourceMapGenerator: ED
-       } = VE, {
-         dirname: aD,
-         relative: cD,
-         resolve: mD,
-         sep: kD
-       } = VE, {
- ... (5 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 100. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1767-L1771` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L762-L763) · [Before (L1767-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1767-L1771)

```diff
-         addAnnotation() {
-           let DD;
-           DD = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let ED = "\n";
-           this.css.includes("\r\n") && (ED = "\r\n"), this.css += ED + "/*# sourceMappingURL=" + DD + " */"
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 101. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1773-L1777` → after: `L765-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L765-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L765-L777) · [Before (L1773-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1773-L1777)

```diff
-         applyPrevMaps() {
-           for (let ED of this.previous()) {
-             let cD, mD = this.toUrl(this.path(ED.file)),
-               kD = ED.root || aD(ED.file);
-             !1 === this.mapOpts.sourcesContent ? (cD = new DD(ED.text), cD.sourcesContent && (cD.sourcesContent = null)) : cD = ED.consumer(), this.map.applySourceMap(cD, mD, this.toUrl(this.path(kD)))
+         setCameraRigMode(pU, aU) {
+           if (this.cameraRigMode !== pU) {
+             for (; this._rigCameras.length > 0;) {
+               const UU = this._rigCameras.pop();
+               UU && UU.dispose()
+             }
+             if (this.cameraRigMode = pU, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = aU.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== UU.RI … [truncated]
+               const UU = this.createRigCamera(this.name + "_L", 0);
+               UU && (UU._isLeftCamera = !0);
+               const pU = this.createRigCamera(this.name + "_R", 1);
+               pU && (pU._isRightCamera = !0), UU && pU && (this._rigCameras.push(UU), this._rigCameras.push(pU))
+             }
+             this._setRigMode(aU), this._cascadePostProcessesToRigCams(), this.update()
```

#### 102. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1780-L1794` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L780-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L780-L782) · [Before (L1780-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let DD;
-               for (let ED = this.root.nodes.length - 1; ED >= 0; ED--) DD = this.root.nodes[ED], "comment" === DD.type && 0 === DD.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ED)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), sD && nD && this.isMap()) return this.generateMap();
-           {
-             let DD = "";
-             return this.stringify(this.root, (ED => {
-               DD += ED
-             })), [DD]
-           }
+         _setRigMode(UU) {}
+         _getVRProjectionMatrix() {
+           return HU.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.KV().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 103. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1796-L1817` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L784-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L784-L785) · [Before (L1796-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1796-L1817)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let DD = this.previous()[0].consumer();
-             DD.file = this.outputFile(), this.map = ED.fromSourceMap(DD, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new ED({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
- ... (6 more removed lines; see GitHub link above)
+         setCameraRigParameter(UU, pU) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[UU] = pU, "interaxialDistance" === UU && (this._cameraRigParams.stereoHalfAngle = pU / .0637 * (Math.PI / 180))
```

#### 104. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1819-L1845` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L787-L788) · [Before (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1819-L1845)

```diff
-         generateString() {
-           this.css = "", this.map = new ED({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           });
-           let DD, aD, cD = 1,
-             mD = 1,
-             kD = "<no source>",
-             TD = {
-               generated: {
-                 column: 0,
-                 line: 0
-               },
-               original: {
-                 column: 0,
-                 line: 0
- ... (11 more removed lines; see GitHub link above)
+         createRigCamera(UU, pU) {
+           return null
```

#### 105. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1847-L1886` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L790-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L790-L792) · [Before (L1847-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1847-L1886)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((DD => DD.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let DD = this.mapOpts.annotation;
-           return ("undefined" === typeof DD || !0 === DD) && (!this.previous().length || this.previous().some((DD => DD.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((DD => DD.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (24 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let UU = 0; UU < this._rigCameras.length; UU++) this._rigCameras[UU].minZ = this.minZ, this._rigCameras[UU].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[UU].fov = this.fov, this._rigCameras[UU].upVector.qUU(this.upVector);
+           this.cameraRigMode === UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 106. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1888-L1903` → after: `L794-L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L794-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L794-L797) · [Before (L1888-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1888-L1903)

```diff
-         setSourcesContent() {
-           let DD = {};
-           if (this.root) this.root.walk((ED => {
-             if (ED.source) {
-               let aD = ED.source.input.from;
-               if (aD && !DD[aD]) {
-                 DD[aD] = !0;
-                 let cD = this.usesFileUrls ? this.toFileUrl(aD) : this.toUrl(this.path(aD));
-                 this.map.setSourceContent(cD, ED.source.input.css)
-               }
-             }
-           }));
-           else if (this.css) {
-             let DD = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(DD, this.css)
-           }
+         _setupInputs() {}
+         serialize() {
+           const UU = MU.c.Serialize(this);
+           return UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), this.parent && this.parent._serializeAsParent(UU), this.inputs && this.inputs.serialize(UU), MU.c.AppendSerializedAnimations(this, UU), UU.LA = this.serializeAnimationRanges(), UU.isEnabled = this.isEnab … [truncated]
```

#### 107. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1905-L1906` → after: `L799-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L799-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L799-L802) · [Before (L1905-L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1905-L1906)

```diff
-         sourcePath(DD) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(DD.source.input.from) : this.toUrl(this.path(DD.source.input.from))
+         clone(pU) {
+           let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const EU = MU.c.Clone(UU.GetConstructorFromName(this.getClassName(), pU, this.CpU(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return EU.name = pU, EU.parent = aU, this.onClonedObservable.notifyObservers(EU), EU
```

#### 108. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1908-L1909` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L804-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L804-L806) · [Before (L1908-L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1908-L1909)

```diff
-         toBase64(DD) {
-           return Buffer ? Buffer.from(DD).toString("base64") : window.btoa(unescape(encodeURIComponent(DD)))
+         getDirection(UU) {
+           const pU = HU.t.Zero();
+           return this.getDirectionToRef(UU, pU), pU
```

#### 109. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1911-L1918` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L808-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L808-L809) · [Before (L1911-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1911-L1918)

```diff
-         toFileUrl(DD) {
-           let ED = this.memoizedFileURLs.get(DD);
-           if (ED) return ED;
-           if (TD) {
-             let ED = TD(DD).toString();
-             return this.memoizedFileURLs.set(DD, ED), ED
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 110. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1920-L1936` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L811-L812) · [Before (L1920-L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1920-L1936)

```diff
-         toUrl(DD) {
-           let ED = this.memoizedURLs.get(DD);
-           if (ED) return ED;
-           "\\" === kD && (DD = DD.replace(/\\/g, "/"));
-           let aD = encodeURI(DD).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(DD, aD), aD
-         }
-       }
-     }
- 
-     function qa() {
-       if (xE) return LE;
-       xE = 1;
-       let DD = Ga();
-       class ED extends DD {
-         constructor(DD) {
- ... (1 more removed lines; see GitHub link above)
+         getDirectionToRef(UU, pU) {
+           HU.t.TransformNormalToRef(UU, this.getWorldMatrix(), pU)
```

#### 111. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1941-L1954` → after: `L1119-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1119-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1119-L1121) · [Before (L1941-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1941-L1954)

```diff
- 
-     function Ba() {
-       if (zE) return iE;
-       zE = 1;
-       let DD, ED, aD, cD, {
-           isClean: mD,
-           my: kD
-         } = Aa(),
-         TD = ta(),
-         vD = qa(),
-         nD = Ga();
- 
-       function sD(DD) {
-         return DD.map((DD => (DD.nodes && (DD.nodes = sD(DD.nodes)), delete DD.source, DD)))
+     class DU {
+       constructor(UU, pU) {
+         this.inputMap = [], this.handlers = UU, this._createDefaultEntries = pU, this.resetInputMap()
```

#### 112. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1956-L1959` → after: `L1123-L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1123-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1123-L1126) · [Before (L1956-L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1956-L1959)

```diff
- 
-       function ID(DD) {
-         if (DD[mD] = !1, DD.proxyOf.nodes)
-           for (let ED of DD.proxyOf.nodes) ID(ED)
+       resolveInteraction(UU, pU) {
+         for (const aU of this.inputMap)
+           if (aU.source === UU && this._entryMatches(aU, pU)) return aU;
+         return null
```

#### 113. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1961-L2056` → after: `L1128-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1128-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1128-L1135) · [Before (L1961-L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L1961-L2056)

```diff
-       class uD extends nD {
-         append() {
-           for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
-           for (let cD of ED) {
-             let DD = this.normalize(cD, this.last);
-             for (let ED of DD) this.proxyOf.nodes.push(ED)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(DD) {
-           if (super.cleanRaws(DD), this.nodes)
-             for (let ED of this.nodes) ED.cleanRaws(DD)
-         }
-         each(DD) {
-           if (!this.proxyOf.nodes) return;
-           let ED, aD, cD = this.getIterator();
- ... (80 more removed lines; see GitHub link above)
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(UU, pU, aU) {
+         const EU = this.inputMap;
+         for (let cU = 0; cU < EU.length; cU++) {
+           const XU = EU[cU];
+           if (XU.source === UU && XU.interaction === pU && this._entryConditionsMatch(XU, aU)) return XU
```

#### 114. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2058-L2062` → after: `L1137-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1137-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1137-L1143) · [Before (L2058-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2058-L2062)

```diff
-         removeChild(DD) {
-           let ED;
-           DD = this.index(DD), this.proxyOf.nodes[DD].parent = void 0, this.proxyOf.nodes.splice(DD, 1);
-           for (let aD in this.indexes) ED = this.indexes[aD], ED >= DD && (this.indexes[aD] = ED - 1);
-           return this.markDirty(), this
+       }
+       getEntries(UU, pU, aU) {
+         const EU = [],
+           cU = this.inputMap;
+         for (let XU = 0; XU < cU.length; XU++) {
+           const dU = cU[XU];
+           dU.source === UU && dU.interaction === pU && this._entryConditionsMatch(dU, aU) && EU.push(dU)
```

#### 115. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2064-L2067` → after: `L1145-L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1145-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1145-L1174) · [Before (L2064-L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2064-L2067)

```diff
-         replaceValues(DD, ED, aD) {
-           return aD || (aD = ED, ED = {}), this.walkDecls((cD => {
-             ED.props && !ED.props.includes(cD.prop) || ED.fast && !cD.value.includes(ED.fast) || (cD.value = cD.value.replace(DD, aD))
-           })), this.markDirty(), this
+         return EU
+       }
+       addEntry(UU) {
+         const pU = this._entrySpecificity(UU);
+         let aU = this.inputMap.length;
+         for (let EU = 0; EU < this.inputMap.length; EU++)
+           if (this._entrySpecificity(this.inputMap[EU]) < pU) {
+             aU = EU;
+             break
+           } this.inputMap.splice(aU, 0, UU)
+       }
+       setInteraction(UU, pU, aU) {
+         const EU = this.resolveInteraction(UU, pU);
+         return EU && this._entryCoversAllConditionsOf(EU, pU) ? (EU.interaction = aU, !0) : (this.addEntry({
+           source: UU,
+           ...pU ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2069-L2070` → after: `L1176-L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1176-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1176-L1183) · [Before (L2069-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2069-L2070)

```diff
-         some(DD) {
-           return this.nodes.some(DD)
+         return !0
+       }
+       setInteractions(UU, pU, aU) {
+         let EU = 0;
+         const cU = this.inputMap;
+         for (let XU = 0; XU < cU.length; XU++) {
+           const dU = cU[XU];
+           dU.source === UU && this._entryMatches(dU, pU) && (dU.interaction = aU, EU++)
```

#### 117. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2072-L2078` → after: `L1185-L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1185-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1185-L1211) · [Before (L2072-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2072-L2078)

```diff
-         walk(DD) {
-           return this.each(((ED, aD) => {
-             let cD;
-             try {
-               cD = DD(ED, aD)
-             } catch (mD) {
-               throw ED.addToError(mD)
+         return EU
+       }
+       _entryMatches(UU, pU) {
+         switch (UU.source) {
+           case "pointer":
+             return (void 0 === UU.button || UU.button === pU?.button) && this._matchModifiers(UU.modifiers, pU?.modifiers);
+           case "wheel":
+             return this._matchModifiers(UU.modifiers, pU?.modifiers);
+           case "touch":
+             return void 0 === UU.touchCount || UU.touchCount === pU?.touchCount;
+           case "keyboard":
+             return (void 0 === UU.key || (Array.isArray(UU.key) ? -1 !== UU.key.indexOf(pU?.key ?? -1) : UU.key === pU?.key)) && this._matchModifiers(UU.modifiers, pU?.modifiers)
+         }
+       }
+       _entryConditionsMatch(UU, pU) {
+         if (!pU) return !0;
+ ... (11 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2080-L2119` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1213) · [Before (L2080-L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2080-L2119)

```diff
-             return !1 !== cD && ED.walk && (cD = ED.walk(DD)), cD
-           }))
-         }
-         walkAtRules(DD, ED) {
-           return ED ? DD instanceof RegExp ? this.walk(((aD, cD) => {
-             if ("atrule" === aD.type && DD.test(aD.name)) return ED(aD, cD)
-           })) : this.walk(((aD, cD) => {
-             if ("atrule" === aD.type && aD.name === DD) return ED(aD, cD)
-           })) : (ED = DD, this.walk(((DD, aD) => {
-             if ("atrule" === DD.type) return ED(DD, aD)
-           })))
-         }
-         walkComments(DD) {
-           return this.walk(((ED, aD) => {
-             if ("comment" === ED.type) return DD(ED, aD)
-           }))
- ... (24 more removed lines; see GitHub link above)
+             return !("modifiers" in pU) || this._entryModifiersMatch(UU.modifiers, pU.modifiers)
```

#### 119. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2122-L2151` → after: `L1216-L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1216-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1216-L1218) · [Before (L2122-L2151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2122-L2151)

```diff
-       return uD.registerParse = ED => {
-         DD = ED
-       }, uD.registerRule = DD => {
-         ED = DD
-       }, uD.registerAtRule = DD => {
-         aD = DD
-       }, uD.registerRoot = DD => {
-         cD = DD
-       }, iE = uD, uD.default = uD, uD.rebuild = DD => {
-         "atrule" === DD.type ? Object.setPrototypeOf(DD, aD.prototype) : "rule" === DD.type ? Object.setPrototypeOf(DD, ED.prototype) : "decl" === DD.type ? Object.setPrototypeOf(DD, TD.prototype) : "comment" === DD.type ? Object.setPrototypeOf(DD, vD.prototype) : "root" === DD.t … [truncated]
-           uD.rebuild(DD)
-         }))
-       }, iE
-     }
- 
-     function Ja() {
- ... (14 more removed lines; see GitHub link above)
+       _entrySpecificity(UU) {
+         let pU = 0;
+         return "button" in UU && void 0 !== UU.button && pU++, "key" in UU && void 0 !== UU.key && pU++, "touchCount" in UU && void 0 !== UU.touchCount && pU++, "modifiers" in UU && UU.modifiers && pU++, pU
```

#### 120. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2153-L2165` → after: `L1220-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1220-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1220-L1225) · [Before (L2153-L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2153-L2165)

```diff
-       return cD.registerLazyResult = ED => {
-         DD = ED
-       }, cD.registerProcessor = DD => {
-         ED = DD
-       }, fE = cD, cD.default = cD, fE
-     }
- 
-     function Ra() {
-       if (YE) return hE;
-       YE = 1;
-       let DD = {};
-       return hE = function(ED) {
-         DD[ED] || (DD[ED] = !0, "undefined" !== typeof console && console.warn && console.warn(ED))
+       _matchModifiers(UU, pU) {
+         return !UU || (void 0 === UU.ctrl || UU.ctrl === (pU?.ctrl ?? !1)) && ((void 0 === UU.shift || UU.shift === (pU?.shift ?? !1)) && (void 0 === UU.alt || UU.alt === (pU?.alt ?? !1)))
+       }
+       _entryModifiersMatch(UU, pU) {
+         if (!pU) return !UU;
+         return void 0 !== pU.ctrl || void 0 !== pU.shift || void 0 !== pU.alt ? (void 0 === pU.ctrl || UU?.ctrl === pU.ctrl) && ((void 0 === pU.shift || UU?.shift === pU.shift) && (void 0 === pU.alt || UU?.alt === pU.alt)) : !UU || void 0 === UU.ctrl && void 0 === UU.shift && voi … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2168-L2177` → after: `L1228-L1235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1228-L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1228-L1235) · [Before (L2168-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2168-L2177)

```diff
- 
-     function Xa() {
-       if (pE) return UE;
-       pE = 1;
-       class DD {
-         constructor(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = DD, ED.node && ED.node.source) {
-             let DD = ED.node.rangeBy(ED);
-             this.line = DD.start.line, this.column = DD.start.column, this.endLine = DD.end.line, this.endColumn = DD.end.column
+     class vU extends hU {
+       constructor(UU, pU, aU) {
+         super(UU, pU, aU), this.input = new DU({
+           translate: (UU, pU, aU) => {
+             this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += pU, this.panAccumulatedPixels.z += aU
+           },
+           rotate: (UU, pU) => {
+             this.rotationAccumulatedPixels.x += UU, this.rotationAccumulatedPixels.y += pU
```

#### 122. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2179-L2187` → after: `L1237-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1237-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1237-L1255) · [Before (L2179-L2187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2179-L2187)

```diff
-           for (let aD in ED) this[aD] = ED[aD]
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

#### 123. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2191-L2198` → after: `L1258-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1258-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1258-L1273) · [Before (L2191-L2198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2191-L2198)

```diff
- 
-     function oa() {
-       if (ZE) return gE;
-       ZE = 1;
-       let DD = Xa();
-       class ED {
-         constructor(DD, ED, aD) {
-           this.processor = DD, this.messages = [], this.root = ED, this.opts = aD, this.css = void 0, this.map = void 0
+     const AU = XU.e.Zero(),
+       nU = XU.h.Identity();
+     let MU = (() => {
+       var UU;
+       let pU, aU, hU, DU, MU = dU.d,
+         KU = [],
+         VU = [],
+         bU = [],
+         CU = [],
+         rU = [],
+         TU = [],
+         fU = [],
+         WU = [];
+       return UU = class extends MU {
+         get inertia() {
+           return this._targetInertia
```

#### 124. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2200-L2201` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1275-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1275-L1276) · [Before (L2200-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         set inertia(UU) {
+           this._targetInertia = UU, this.movement && (this.movement.panInertia = UU, this.movement.rotationInertia = UU)
```

#### 125. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2203-L2207` → after: `L1278-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1278-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1278-L1357) · [Before (L2203-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2203-L2207)

```diff
-         warn(ED) {
-           let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           aD.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (aD.plugin = this.lastPlugin.postcssPlugin);
-           let cD = new DD(ED, aD);
-           return this.messages.push(cD), cD
+         constructor(UU, pU, aU) {
+           super(UU, pU, aU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new XU.t(0, 0, 0), this.cameraRotation = new XU.q(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, EU.j)(this, KU, !1), this.rotation = (( … [truncated]
+         }
+         getFrontPosition(UU) {
+           this.getWorldMatrix();
+           const pU = XU.m.dF[0],
+             aU = XU.m.dF[1];
+           return aU.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(aU, pU), pU.scaleInPlace(UU), this.globalPosition.add(pU)
+         }
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const UU = this.lockedTarget;
+             UU.computeWorldMatrix().getTranslationToRef(UU.absolutePosition)
+           }
+           return this.lockedTarget.absolutePosition || this.lockedTarget
+ ... (64 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2209-L2210` → after: `L1359-L1360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1359-L1360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1359-L1360) · [Before (L2209-L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((DD => "warning" === DD.type))
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : XU.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 127. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2212-L2213` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1362-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1362-L1363) · [Before (L2212-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return XU.t.TransformNormalToRef(XU.t.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 128. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2215-L2225` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1365-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1365-L1366) · [Before (L2215-L2225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2215-L2225)

```diff
-       }
-       return gE = ED, ED.default = ED, gE
-     }
- 
-     function La() {
-       if (Ea) return Da;
-       Ea = 1;
-       let DD = Ba();
-       class ED extends DD {
-         constructor(DD) {
-           super(DD), this.type = "atrule"
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 129. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2227-L2228` → after: `L1368-L1372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1368-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1368-L1372) · [Before (L2227-L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2227-L2228)

```diff
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         _computeViewMatrix(UU, pU, aU) {
+           if (this.CpU().useRightHandedSystem ? XU.e.LookAtRHToRef(UU, pU, aU, this._viewMatrix) : XU.e.LookAtLHToRef(UU, pU, aU, this._viewMatrix), this.parent) {
+             const UU = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(UU, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 130. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2230-L2231` → after: `L1374-L1379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1374-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1374-L1379) · [Before (L2230-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2230-L2231)

```diff
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         createRigCamera(pU, aU) {
+           if (this.cameraRigMode !== dU.d.RIG_MODE_NONE) {
+             const aU = new UU(pU, this.position.clone(), this.CpU());
+             return aU.isRigCamera = !0, aU.rigParent = this, this.cameraRigMode === dU.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new XU.h), aU._cameraRigParams = {}, aU.rotationQuaternion = new XU.h), aU.mode = this.mode, aU.orthoLeft = this.orthoLef … [truncated]
+           }
+           return null
```

#### 131. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2234-L2255` → after: `L1477-L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1477-L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1477-L1484) · [Before (L2234-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2234-L2255)

```diff
-       return Da = ED, ED.default = ED, DD.registerAtRule(ED), Da
-     }
- 
-     function xa() {
-       if (ca) return aa;
-       ca = 1;
-       let DD, ED, aD = Ba();
-       class cD extends aD {
-         constructor(DD) {
-           super(DD), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(DD, ED, aD) {
-           let cD = super.normalize(DD);
-           if (ED)
-             if ("prepend" === aD) this.nodes.length > 1 ? ED.raws.before = this.nodes[1].raws.before : delete ED.raws.before;
-             else if (this.first !== ED)
- ... (6 more removed lines; see GitHub link above)
+       add(UU) {
+         const pU = UU.getSimpleName();
+         this.attached[pU] ? KU.b.Warn("camera input of type " + pU + " already exists on camera") : (this.attached[pU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
+       }
+       remove(UU) {
+         for (const pU in this.attached) {
+           const aU = this.attached[pU];
+           if (aU === UU) return aU.detachControl(), aU.camera = null, delete this.attached[pU], void this.rebuildInputCheck()
```

#### 132. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2257-L2259` → after: `L1486-L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1486-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1486-L1490) · [Before (L2257-L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2257-L2259)

```diff
-         toResult() {
-           let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new DD(new ED, this, aD).stringify()
+       }
+       removeByType(UU) {
+         for (const pU in this.attached) {
+           const aU = this.attached[pU];
+           aU.getClassName() === UU && (aU.detachControl(), aU.camera = null, delete this.attached[pU], this.rebuildInputCheck())
```

#### 133. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2262-L2284` → after: `L1493-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1493-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1493-L1496) · [Before (L2262-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2262-L2284)

```diff
-       return cD.registerLazyResult = ED => {
-         DD = ED
-       }, cD.registerProcessor = DD => {
-         ED = DD
-       }, aa = cD, cD.default = cD, aD.registerRoot(cD), aa
-     }
- 
-     function ia() {
-       if (ka) return ma;
-       ka = 1;
-       let DD = {
-         comma: ED => DD.split(ED, [","], !0),
-         space: ED => DD.split(ED, [" ", "\n", "\t"]),
-         split(DD, ED, aD) {
-           let cD = [],
-             mD = "",
- ... (7 more removed lines; see GitHub link above)
+       _addCheckInputs(UU) {
+         const pU = this.checkInputs;
+         return () => {
+           pU(), UU()
```

#### 134. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2286-L2297` → after: `L1498-L1506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1498-L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1498-L1506) · [Before (L2286-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2286-L2297)

```diff
-       };
-       return ma = DD, DD.default = DD, ma
-     }
- 
-     function za() {
-       if (va) return Ta;
-       va = 1;
-       let DD = Ba(),
-         ED = ia();
-       class aD extends DD {
-         constructor(DD) {
-           super(DD), this.type = "rule", this.nodes || (this.nodes = [])
+       }
+       attachInput(UU) {
+         this.attachedToElement && UU.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           UU = !dU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
+           for (const pU in this.attached) this.attached[pU].attachControl(UU)
```

#### 135. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2299-L2300` → after: `L1508-L1518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1508-L1518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1508-L1518) · [Before (L2299-L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2299-L2300)

```diff
-         get selectors() {
-           return ED.comma(this.selector)
+       }
+       detachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const pU in this.attached) this.attached[pU].detachControl(), UU && (this.attached[pU].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const UU in this.attached) {
+           const pU = this.attached[UU];
+           pU.checkInputs && (this.checkInputs = this._addCheckInputs(pU.checkInputs.bind(pU)))
```

#### 136. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2302-L2305` → after: `L1520-L1529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1520-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1520-L1529) · [Before (L2302-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2302-L2305)

```diff
-         set selectors(DD) {
-           let ED = this.selector ? this.selector.match(/,\s*/) : null,
-             aD = ED ? ED[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = DD.join(aD)
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(UU) {
+         const pU = {};
+         for (const aU in this.attached) {
+           const UU = this.attached[aU],
+             EU = VU.c.Serialize(UU);
+           pU[UU.getClassName()] = EU
```

#### 137. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2308-L2436` → after: `L1533-L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1533-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1533-L1542) · [Before (L2308-L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2308-L2436)

```diff
-       return Ta = aD, aD.default = aD, DD.registerRule(aD), Ta
-     }
- 
-     function fa() {
-       if (sa) return na;
-       sa = 1;
-       let DD = ta(),
-         ED = function() {
-           if (dE) return OE;
-           dE = 1;
-           const DD = "'".charCodeAt(0),
-             ED = '"'.charCodeAt(0),
-             aD = "\\".charCodeAt(0),
-             cD = "/".charCodeAt(0),
-             mD = "\n".charCodeAt(0),
-             kD = " ".charCodeAt(0),
- ... (113 more removed lines; see GitHub link above)
+       parse(UU) {
+         const pU = UU.inputsmgr;
+         if (pU) {
+           this.clear();
+           for (const UU in pU) {
+             const aU = bU[UU];
+             if (aU) {
+               const EU = pU[UU],
+                 cU = VU.c.Parse((() => new aU), EU, null);
+               this.add(cU)
```

#### 138. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2438-L2455` → after: `L1544-L1550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1544-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1544-L1550) · [Before (L2438-L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2438-L2455)

```diff
-           }, OE
-         }(),
-         aD = qa(),
-         cD = La(),
-         mD = xa(),
-         kD = za();
-       const TD = {
-         empty: !0,
-         space: !0
-       };
-       return na = class {
-         constructor(DD) {
-           this.input = DD, this.root = new mD, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
-             input: DD,
-             start: {
-               column: 1,
- ... (2 more removed lines; see GitHub link above)
+           }
+         } else
+           for (const aU in this.attached) {
+             const pU = bU[this.attached[aU].getClassName()];
+             if (pU) {
+               const EU = VU.c.Parse((() => new pU), UU, null);
+               this.remove(this.attached[aU]), this.add(EU)
```

#### 139. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2458-L2479` → after: `L1553-L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1553-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1553-L1593) · [Before (L2458-L2479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2458-L2479)

```diff
-         }
-         atrule(DD) {
-           let ED, aD, mD, kD = new cD;
-           kD.name = DD[1].slice(1), "" === kD.name && this.unnamedAtrule(kD, DD), this.init(kD, DD[2]);
-           let TD = !1,
-             vD = !1,
-             nD = [],
-             sD = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (ED = (DD = this.tokenizer.nextToken())[0], "(" === ED || "[" === ED ? sD.push("(" === ED ? ")" : "]") : "{" === ED && sD.length > 0 ? sD.push("}") : ED === sD[sD.length - 1] && sD.pop(), 0 === sD.length) {
-               if (";" === ED) {
-                 kD.source.end = this.xW(DD[2]), kD.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === ED) {
-                 vD = !0;
- ... (6 more removed lines; see GitHub link above)
+       }
+     }
+     var rU = aU(44642),
+       TU = aU(44573);
+     let fU = (() => {
+       var UU;
+       let pU, aU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU = [],
+         VU = [],
+         bU = [],
+         CU = [],
+         fU = [],
+         WU = [],
+         qU = [],
+         lU = [],
+         RU = [],
+         FU = [],
+ ... (25 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2481-L2488` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1595-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1595-L1597) · [Before (L2481-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2481-L2488)

```diff
-                 this.end(DD);
-                 break
-               }
-               nD.push(DD)
-             } else nD.push(DD);
-             if (this.tokenizer.endOfFile()) {
-               TD = !0;
-               break
+               } else if (-1 !== this.keysUp.indexOf(aU.keyCode) || -1 !== this.keysDown.indexOf(aU.keyCode) || -1 !== this.keysLeft.indexOf(aU.keyCode) || -1 !== this.keysRight.indexOf(aU.keyCode) || -1 !== this.keysUpward.indexOf(aU.keyCode) || -1 !== this.keysDownward.indexOf(a … [truncated]
+               const pU = this._keys.indexOf(aU.keyCode);
+               pU >= 0 && this._keys.splice(pU, 1), UU || aU.preventDefault()
```

#### 141. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2490-L2498` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1599) · [Before (L2490-L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2490-L2498)

```diff
-           }
-           kD.raws.between = this.spacesAndCommentsFromEnd(nD), nD.length ? (kD.raws.afterName = this.spacesAndCommentsFromStart(nD), this.raw(kD, "params", nD), TD && (DD = nD[nD.length - 1], kD.source.end = this.xW(DD[3] || DD[2]), kD.source.end.offset++, this.spaces = kD.raws.b … [truncated]
-         }
-         checkMissedSemicolon(DD) {
-           let ED = this.colon(DD);
-           if (!1 === ED) return;
-           let aD, cD = 0;
-           for (let mD = ED - 1; mD >= 0 && (aD = DD[mD], "space" === aD[0] || (cD += 1, 2 !== cD)); mD--);
-           throw this.input.error("Missed semicolon", "word" === aD[0] ? aD[3] + 1 : aD[2])
+           })))
```

#### 142. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2500-L2508` → after: `L1601-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1601-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1601-L1617) · [Before (L2500-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2500-L2508)

```diff
-         colon(DD) {
-           let ED, aD, cD, mD = 0;
-           for (let [kD, TD] of DD.entries()) {
-             if (ED = TD, aD = ED[0], "(" === aD && (mD += 1), ")" === aD && (mD -= 1), 0 === mD && ":" === aD) {
-               if (cD) {
-                 if ("word" === cD[0] && "progid" === cD[1]) continue;
-                 return kD
-               }
-               this.doubleColon(ED)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const UU = this.camera,
+               pU = UU.movement.input,
+               aU = pU.getEntry("keyboard", "translate"),
+               EU = pU.getEntry("keyboard", "rotate"),
+               cU = EU?.sensitivity ?? 1,
+               dU = UU._localDirection.copyFromFloats(0, 0, 0);
+             for (let XU = 0; XU < this._keys.length; XU++) {
+               const pU = this._keys[XU]; - 1 !== this.keysLeft.indexOf(pU) ? dU.x -= 1 : -1 !== this.keysUp.indexOf(pU) ? dU.z += 1 : -1 !== this.keysRight.indexOf(pU) ? dU.x += 1 : -1 !== this.keysDown.indexOf(pU) ? dU.z -= 1 : -1 !== this.keysUpward.indexOf(pU) ? dU.y += 1 : -1 … [truncated]
+             }
+             if (aU && (0 !== dU.x || 0 !== dU.y || 0 !== dU.z)) {
+               const pU = UU._computeLocalCameraSpeed() * (aU.sensitivity ?? 1);
+ ... (1 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2514-L2547` → after: `L1621-L1645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1621-L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1621-L1645) · [Before (L2514-L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2514-L2547)

```diff
-         comment(DD) {
-           let ED = new aD;
-           this.init(ED, DD[2]), ED.source.end = this.xW(DD[3] || DD[2]), ED.source.end.offset++;
-           let cD = DD[1].slice(2, -2);
-           if (/^\s*$/.test(cD)) ED.text = "", ED.raws.left = cD, ED.raws.right = "";
-           else {
-             let DD = cD.match(/^(\s*)([^]*\S)(\s*)$/);
-             ED.text = DD[2], ED.raws.left = DD[1], ED.raws.right = DD[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = ED(this.input)
-         }
-         decl(ED, aD) {
-           let cD = new DD;
-           this.init(cD, ED[0][2]);
- ... (18 more removed lines; see GitHub link above)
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
+           const UU = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * UU
+         }
+       }, (() => {
+         const XU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         pU = [(0, cU.H)()], aU = [(0, cU.H)()], dU = [(0, cU.H)()], HU = [(0, cU.H)()], sU = [(0, cU.H)()], hU = [(0, cU.H)()], DU = [(0, cU.H)()], vU = [(0, cU.H)()], AU = [(0, cU.H)()], nU = [(0, cU.H)()], MU = [(0, cU.H)()], (0, EU.h)(null, null, pU, {
+ ... (9 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2549-L2560` → after: `L1647-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1647-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1647-L1658) · [Before (L2549-L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2549-L2560)

```diff
-             "word" === mD[0] && /\w/.test(mD[1]) && this.unknownWord([mD]), cD.raws.between += mD[1]
-           }
-           "_" !== cD.prop[0] && "*" !== cD.prop[0] || (cD.raws.before += cD.prop[0], cD.prop = cD.prop.slice(1));
-           let TD, vD = [];
-           for (; ED.length && (TD = ED[0][0], "space" === TD || "comment" === TD);) vD.push(ED.shift());
-           this.precheckMissedSemicolon(ED);
-           for (let DD = ED.length - 1; DD >= 0; DD--) {
-             if (mD = ED[DD], "!important" === mD[1].toLowerCase()) {
-               cD.important = !0;
-               let aD = this.stringFrom(ED, DD);
-               aD = this.spacesFromEnd(ED) + aD, " !important" !== aD && (cD.raws.important = aD);
-               break
+           },
+           metadata: XU
+         }, KU, VU), (0, EU.h)(null, null, aU, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysUpward" in UU,
+             get: UU => UU.keysUpward,
+             set: (UU, pU) => {
+               UU.keysUpward = pU
```

#### 145. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2562-L2570` → after: `L1660-L1671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1660-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1660-L1671) · [Before (L2562-L2570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2562-L2570)

```diff
-             if ("important" === mD[1].toLowerCase()) {
-               let aD = ED.slice(0),
-                 mD = "";
-               for (let ED = DD; ED > 0; ED--) {
-                 let DD = aD[ED][0];
-                 if (0 === mD.trim().indexOf("!") && "space" !== DD) break;
-                 mD = aD.pop()[1] + mD
-               }
-               0 === mD.trim().indexOf("!") && (cD.important = !0, cD.raws.important = mD, ED = aD)
+           },
+           metadata: XU
+         }, bU, CU), (0, EU.h)(null, null, dU, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysDown" in UU,
+             get: UU => UU.keysDown,
+             set: (UU, pU) => {
+               UU.keysDown = pU
```

#### 146. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2572-L2597` → after: `L1673-L1803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1673-L1803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1673-L1803) · [Before (L2572-L2597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2572-L2597)

```diff
-             if ("space" !== mD[0] && "comment" !== mD[0]) break
-           }
-           ED.some((DD => "space" !== DD[0] && "comment" !== DD[0])) && (cD.raws.between += vD.map((DD => DD[1])).join(""), vD = []), this.raw(cD, "value", vD.concat(ED), aD), cD.value.includes(":") && !aD && this.checkMissedSemicolon(ED)
-         }
-         doubleColon(DD) {
-           throw this.input.error("Double colon", {
-             offset: DD[2]
-           }, {
-             offset: DD[2] + DD[1].length
-           })
-         }
-         emptyRule(DD) {
-           let ED = new kD;
-           this.init(ED, DD[2]), ED.selector = "", ED.raws.between = "", this.current = ED
-         }
-         end(DD) {
- ... (10 more removed lines; see GitHub link above)
+           },
+           metadata: XU
+         }, fU, WU), (0, EU.h)(null, null, HU, {
+           kind: "field",
+           name: "keysDownward",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysDownward" in UU,
+             get: UU => UU.keysDownward,
+             set: (UU, pU) => {
+               UU.keysDownward = pU
+             }
+           },
+           metadata: XU
+         }, qU, lU), (0, EU.h)(null, null, sU, {
+ ... (115 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2599-L2604` → after: `L1805-L1863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1805-L1863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L1805-L1863) · [Before (L2599-L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2599-L2604)

```diff
-         xW(DD) {
-           let ED = this.input.fromOffset(DD);
-           return {
-             column: ED.col,
-             line: ED.line,
-             offset: DD
+         constructor() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = UU, this.buttons = (0, EU.j)(this, XU, [0, 1, 2]), this.angularSensibility = ((0, EU.j)(this, dU), (0, EU.j)(this, HU, 2e3)), this._pointerInput = (0, EU.j)(this, sU), this._previousPosition = null, this.onPointerMovedObservable = new WU.d, this._all … [truncated]
+         }
+         attachControl(UU) {
+           UU = TU.g.BackCompatCameraNoPreventDefault(arguments);
+           const pU = this.camera.KV(),
+             aU = pU.getInputElement();
+           this._pointerInput || (this._pointerInput = EU => {
+             const cU = EU.event,
+               XU = "touch" === cU.pointerType;
+             if (!this.touchEnabled && XU) return;
+             if (EU.type !== qU.e.POINTERMOVE && -1 === this.buttons.indexOf(cU.button)) return;
+             const dU = cU.target;
+             if (EU.type === qU.e.POINTERDOWN) {
+               if (XU && -1 !== this._activePointerId || !XU && -1 !== this._currentActiveButton) return;
+ ... (43 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2607-L2643` → after: `L2008-L2009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2008-L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2008-L2009) · [Before (L2607-L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2607-L2643)

```diff
-         init(DD, ED) {
-           this.current.push(DD), DD.source = {
-             input: this.input,
-             start: this.xW(ED)
-           }, DD.raws.before = this.spaces, this.spaces = "", "comment" !== DD.type && (this.semicolon = !1)
-         }
-         other(DD) {
-           let ED = !1,
-             aD = null,
-             cD = !1,
-             mD = null,
-             kD = [],
-             TD = DD[1].startsWith("--"),
-             vD = [],
-             nD = DD;
-           for (; nD;) {
- ... (21 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 149. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2645-L2669` → after: `L2011-L2012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2011-L2012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2011-L2012) · [Before (L2645-L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2645-L2669)

```diff
-         parse() {
-           let DD;
-           for (; !this.tokenizer.endOfFile();) switch (DD = this.tokenizer.nextToken(), DD[0]) {
-             case "space":
-               this.spaces += DD[1];
-               break;
-             case ";":
-               this.freeSemicolon(DD);
-               break;
-             case "}":
-               this.end(DD);
-               break;
-             case "comment":
-               this.comment(DD);
-               break;
-             case "at-word":
- ... (9 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(UU) {
+           null === UU && this._wheelXAction !== PU.MoveRelative || (this._wheelXAction = PU.MoveRelative, this._wheelXActionCoordinate = UU)
```

#### 150. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2671-L2684` → after: `L2014-L2015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2014-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2014-L2015) · [Before (L2671-L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2671-L2684)

```diff
-         precheckMissedSemicolon() {}
-         raw(DD, ED, aD, cD) {
-           let mD, kD, vD, nD, sD = aD.length,
-             ID = "",
-             uD = !0;
-           for (let yD = 0; yD < sD; yD += 1) mD = aD[yD], kD = mD[0], "space" !== kD || yD !== sD - 1 || cD ? "comment" === kD ? (nD = aD[yD - 1] ? aD[yD - 1][0] : "empty", vD = aD[yD + 1] ? aD[yD + 1][0] : "empty", TD[nD] || TD[vD] || "," === ID.slice(-1) ? uD = !1 : ID += mD[1] … [truncated]
-           if (!uD) {
-             let cD = aD.reduce(((DD, ED) => DD + ED[1]), "");
-             DD.raws[ED] = {
-               raw: cD,
-               value: ID
-             }
-           }
-           DD[ED] = ID
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== PU.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 151. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2686-L2689` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2017-L2018) · [Before (L2686-L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2686-L2689)

```diff
-         rule(DD) {
-           DD.pop();
-           let ED = new kD;
-           this.init(ED, DD[0][2]), ED.raws.between = this.spacesAndCommentsFromEnd(DD), this.raw(ED, "selector", DD), this.current = ED
+         set wheelYMoveRelative(UU) {
+           null === UU && this._wheelYAction !== PU.MoveRelative || (this._wheelYAction = PU.MoveRelative, this._wheelYActionCoordinate = UU)
```

#### 152. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2691-L2694` → after: `L2020-L2021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2020-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2020-L2021) · [Before (L2691-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(DD) {
-           let ED, aD = "";
-           for (; DD.length && (ED = DD[DD.length - 1][0], "space" === ED || "comment" === ED);) aD = DD.pop()[1] + aD;
-           return aD
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== PU.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 153. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2696-L2699` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2023-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2023-L2024) · [Before (L2696-L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2696-L2699)

```diff
-         spacesAndCommentsFromStart(DD) {
-           let ED, aD = "";
-           for (; DD.length && (ED = DD[0][0], "space" === ED || "comment" === ED);) aD += DD.shift()[1];
-           return aD
+         set wheelZMoveRelative(UU) {
+           null === UU && this._wheelZAction !== PU.MoveRelative || (this._wheelZAction = PU.MoveRelative, this._wheelZActionCoordinate = UU)
```

#### 154. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2701-L2704` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2026-L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2026-L2027) · [Before (L2701-L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2701-L2704)

```diff
-         spacesFromEnd(DD) {
-           let ED, aD = "";
-           for (; DD.length && (ED = DD[DD.length - 1][0], "space" === ED);) aD = DD.pop()[1] + aD;
-           return aD
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== PU.MoveRelative ? null : this._wheelZActionCoordinate
```

#### 155. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2706-L2720` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2029-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2029-L2030) · [Before (L2706-L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2706-L2720)

```diff
-         stringFrom(DD, ED) {
-           let aD = "";
-           for (let cD = ED; cD < DD.length; cD++) aD += DD[cD][1];
-           return DD.splice(ED, DD.length - ED), aD
-         }
-         unclosedBlock() {
-           let DD = this.current.source.start;
-           throw this.input.error("Unclosed block", DD.line, DD.column)
-         }
-         unclosedBracket(DD) {
-           throw this.input.error("Unclosed bracket", {
-             offset: DD[2]
-           }, {
-             offset: DD[2] + 1
-           })
+         set wheelXRotateRelative(UU) {
+           null === UU && this._wheelXAction !== PU.RotateRelative || (this._wheelXAction = PU.RotateRelative, this._wheelXActionCoordinate = UU)
```

#### 156. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2722-L2727` → after: `L2032-L2033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2032-L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2032-L2033) · [Before (L2722-L2727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2722-L2727)

```diff
-         unexpectedClose(DD) {
-           throw this.input.error("Unexpected }", {
-             offset: DD[2]
-           }, {
-             offset: DD[2] + 1
-           })
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== PU.RotateRelative ? null : this._wheelXActionCoordinate
```

#### 157. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2729-L2734` → after: `L2035-L2036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2035-L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2035-L2036) · [Before (L2729-L2734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2729-L2734)

```diff
-         unknownWord(DD) {
-           throw this.input.error("Unknown word", {
-             offset: DD[0][2]
-           }, {
-             offset: DD[0][2] + DD[0][1].length
-           })
+         set wheelYRotateRelative(UU) {
+           null === UU && this._wheelYAction !== PU.RotateRelative || (this._wheelYAction = PU.RotateRelative, this._wheelYActionCoordinate = UU)
```

#### 158. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2736-L2741` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2038-L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2038-L2039) · [Before (L2736-L2741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2736-L2741)

```diff
-         unnamedAtrule(DD, ED) {
-           throw this.input.error("At-rule without name", {
-             offset: ED[2]
-           }, {
-             offset: ED[2] + ED[1].length
-           })
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== PU.RotateRelative ? null : this._wheelYActionCoordinate
```

#### 159. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2743-L2759` → after: `L2041-L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2041-L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2041-L2042) · [Before (L2743-L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2743-L2759)

```diff
-       }
-     }
- 
-     function la() {
-       if (ua) return Ia;
-       ua = 1;
-       let DD = Ba(),
-         ED = fa(),
-         aD = Qa();
- 
-       function cD(DD, cD) {
-         let mD = new aD(DD, cD),
-           kD = new ED(mD);
-         try {
-           kD.parse()
-         } catch (TD) {
- ... (1 more removed lines; see GitHub link above)
+         set wheelZRotateRelative(UU) {
+           null === UU && this._wheelZAction !== PU.RotateRelative || (this._wheelZAction = PU.RotateRelative, this._wheelZActionCoordinate = UU)
```

#### 160. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2761-L2823` → after: `L2044-L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2044-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2044-L2045) · [Before (L2761-L2823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2761-L2823)

```diff
-         return kD.root
-       }
-       return Ia = cD, cD.default = cD, DD.registerParse(cD), Ia
-     }
- 
-     function ha() {
-       if (Sa) return ya;
-       Sa = 1;
-       let {
-         isClean: DD,
-         my: ED
-       } = Aa(), aD = ra(), cD = Na(), mD = Ba(), kD = Ja(), TD = (Ra(), oa()), vD = la(), nD = xa();
-       const sD = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (47 more removed lines; see GitHub link above)
+         get wheelZRotateRelative() {
+           return this._wheelZAction !== PU.RotateRelative ? null : this._wheelZActionCoordinate
```

#### 161. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2825-L2861` → after: `L2047-L2048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2047-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2047-L2048) · [Before (L2825-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2825-L2861)

```diff
-       }
- 
-       function FD(ED) {
-         return ED[DD] = !1, ED.nodes && ED.nodes.forEach((DD => FD(DD))), ED
-       }
-       let jD = {};
-       class VD {
-         constructor(DD, aD, cD) {
-           let kD;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof aD || null === aD || "root" !== aD.type && "document" !== aD.type)
-             if (aD instanceof VD || aD instanceof TD) kD = FD(aD.root), aD.map && ("undefined" === typeof cD.map && (cD.map = {}), cD.map.inline || (cD.map.inline = !1), cD.map.prev = aD.map);
-             else {
-               let DD = vD;
-               cD.syntax && (DD = cD.syntax.parse), cD.parser && (DD = cD.parser), DD.parse && (DD = DD.parse);
-               try {
-                 kD = DD(aD, cD)
- ... (21 more removed lines; see GitHub link above)
+         set wheelXMoveScene(UU) {
+           null === UU && this._wheelXAction !== PU.MoveScene || (this._wheelXAction = PU.MoveScene, this._wheelXActionCoordinate = UU)
```

#### 162. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2863-L2864` → after: `L2050-L2051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2050-L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2050-L2051) · [Before (L2863-L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2863-L2864)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
+         get wheelXMoveScene() {
+           return this._wheelXAction !== PU.MoveScene ? null : this._wheelXActionCoordinate
```

#### 163. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2866-L2873` → after: `L2053-L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2053-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2053-L2054) · [Before (L2866-L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2866-L2873)

```diff
-         handleError(DD, ED) {
-           let aD = this.result.lastPlugin;
-           try {
-             ED && ED.addToError(DD), this.error = DD, "CssSyntaxError" !== DD.name || DD.plugin ? aD.postcssVersion : (DD.plugin = aD.postcssPlugin, DD.setMessage())
-           } catch (cD) {
-             console && console.error && console.error(cD)
-           }
-           return DD
+         set wheelYMoveScene(UU) {
+           null === UU && this._wheelYAction !== PU.MoveScene || (this._wheelYAction = PU.MoveScene, this._wheelYActionCoordinate = UU)
```

#### 164. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2875-L2930` → after: `L2056-L2057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2056-L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2056-L2057) · [Before (L2875-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2875-L2930)

```diff
-         prepareVisitors() {
-           this.listeners = {};
-           let DD = (DD, ED, aD) => {
-             this.listeners[ED] || (this.listeners[ED] = []), this.listeners[ED].push([DD, aD])
-           };
-           for (let ED of this.plugins)
-             if ("object" === typeof ED)
-               for (let aD in ED) {
-                 if (!ID[aD] && /^[A-Z]/.test(aD)) throw new Error(`Unknown event ${aD} in ${ED.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!uD[aD])
-                   if ("object" === typeof ED[aD])
-                     for (let cD in ED[aD]) DD(ED, "*" === cD ? aD : aD + "-" + cD.toLowerCase(), ED[aD][cD]);
-                   else "function" === typeof ED[aD] && DD(ED, aD, ED[aD])
-               }
-           this.hasListener = Object.keys(this.listeners).length > 0
-         }
- ... (40 more removed lines; see GitHub link above)
+         get wheelYMoveScene() {
+           return this._wheelYAction !== PU.MoveScene ? null : this._wheelYActionCoordinate
```

#### 165. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2932-L2945` → after: `L2059-L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2059-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2059-L2060) · [Before (L2932-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2932-L2945)

```diff
-         runOnRoot(DD) {
-           this.result.lastPlugin = DD;
-           try {
-             if ("object" === typeof DD && DD.Once) {
-               if ("document" === this.result.root.type) {
-                 let ED = this.result.root.nodes.map((ED => DD.Once(ED, this.helpers)));
-                 return yD(ED[0]) ? Promise.all(ED) : ED
-               }
-               return DD.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof DD) return DD(this.result.root, this.result)
-           } catch (ED) {
-             throw this.handleError(ED)
-           }
+         set wheelZMoveScene(UU) {
+           null === UU && this._wheelZAction !== PU.MoveScene || (this._wheelZAction = PU.MoveScene, this._wheelZActionCoordinate = UU)
```

#### 166. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2947-L2975` → after: `L2062-L2063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2062-L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2062-L2063) · [Before (L2947-L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2947-L2975)

```diff
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let DD = this.result.opts,
-             ED = cD;
-           DD.syntax && (ED = DD.syntax.stringify), DD.stringifier && (ED = DD.stringifier), ED.stringify && (ED = ED.stringify);
-           let mD = new aD(ED, this.result.root, this.result.opts).generate();
-           return this.result.css = mD[0], this.result.map = mD[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let DD of this.plugins) {
-             if (yD(this.runOnRoot(DD))) throw this.getAsyncError()
- ... (13 more removed lines; see GitHub link above)
+         get wheelZMoveScene() {
+           return this._wheelZAction !== PU.MoveScene ? null : this._wheelZActionCoordinate
```

#### 167. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2977-L2978` → after: `L2065-L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2065-L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2065-L2071) · [Before (L2977-L2978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2977-L2978)

```diff
-         toString() {
-           return this.css
+         checkInputs() {
+           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
+           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.CpU().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const UU = XU.e.Zero();
+           this.camera.getViewMatrix().invertToRef(UU);
+           const pU = XU.t.Zero();
+           XU.t.TransformNormalToRef(this._moveRelative, UU, pU), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(pU), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 168. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2980-L2991` → after: `L2073-L2074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2073-L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2073-L2074) · [Before (L2980-L2991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2980-L2991)

```diff
-         visitSync(DD, ED) {
-           for (let [cD, mD] of DD) {
-             let DD;
-             this.result.lastPlugin = cD;
-             try {
-               DD = mD(ED, this.helpers)
-             } catch (aD) {
-               throw this.handleError(aD, ED.proxyOf)
-             }
-             if ("root" !== ED.type && "document" !== ED.type && !ED.parent) return !0;
-             if (yD(DD)) throw this.getAsyncError()
-           }
+         _updateCamera() {
+           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
```

#### 169. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2993-L3013` → after: `L2076-L2088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2076-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2076-L2088) · [Before (L2993-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L2993-L3013)

```diff
-         visitTick(ED) {
-           let aD = ED[ED.length - 1],
-             {
-               node: cD,
-               visitors: mD
-             } = aD;
-           if ("root" !== cD.type && "document" !== cD.type && !cD.parent) return void ED.pop();
-           if (mD.length > 0 && aD.visitorIndex < mD.length) {
-             let [DD, ED] = mD[aD.visitorIndex];
-             aD.visitorIndex += 1, aD.visitorIndex === mD.length && (aD.visitors = [], aD.visitorIndex = 0), this.result.lastPlugin = DD;
-             try {
-               return ED(cD.toProxy(), this.helpers)
-             } catch (TD) {
-               throw this.handleError(TD, cD)
-             }
-           }
- ... (5 more removed lines; see GitHub link above)
+         _updateCameraProperty(UU, pU, aU) {
+           if (0 === UU) return;
+           if (null === pU || null === aU) return;
+           let EU = null;
+           switch (pU) {
+             case PU.MoveRelative:
+               EU = this._moveRelative;
+               break;
+             case PU.RotateRelative:
+               EU = this._rotateRelative;
+               break;
+             case PU.MoveScene:
+               EU = this._moveScene
```

#### 170. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3015-L3019` → after: `L2090-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2090-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2090-L2098) · [Before (L3015-L3019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3015-L3019)

```diff
-           let kD = aD.events;
-           for (; aD.eventIndex < kD.length;) {
-             let ED = kD[aD.eventIndex];
-             if (aD.eventIndex += 1, 0 === ED) return void(cD.nodes && cD.nodes.length && (cD[DD] = !0, aD.iterator = cD.getIterator()));
-             if (this.listeners[ED]) return void(aD.visitors = this.listeners[ED])
+           switch (aU) {
+             case 0:
+               EU.set(UU, 0, 0);
+               break;
+             case 1:
+               EU.set(0, UU, 0);
+               break;
+             case 2:
+               EU.set(0, 0, UU)
```

#### 171. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3035-L3106` → after: `L2101-L2111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2101-L2111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2101-L2111) · [Before (L3035-L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3035-L3106)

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
- ... (56 more removed lines; see GitHub link above)
+       }, (() => {
+         const XU = "function" === typeof Symbol && Symbol.metadata ? Object.create(nU[Symbol.metadata] ?? null) : void 0;
+         pU = [(0, cU.H)()], aU = [(0, cU.H)()], dU = [(0, cU.H)()], HU = [(0, cU.H)()], sU = [(0, cU.H)()], hU = [(0, cU.H)()], DU = [(0, cU.H)()], vU = [(0, cU.H)()], AU = [(0, cU.H)()], (0, EU.h)(UU, null, pU, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXMoveRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelXMoveRelative = pU
```

#### 172. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3108-L3109` → after: `L2113-L2123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2113-L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2113-L2123) · [Before (L3108-L3109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3108-L3109)

```diff
-             toString() {
-               return this._css
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, aU, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYMoveRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelYMoveRelative = pU
```

#### 173. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3111-L3112` → after: `L2125-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2125-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2125-L2135) · [Before (L3111-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3111-L3112)

```diff
-             warnings() {
-               return []
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, dU, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZMoveRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelZMoveRelative = pU
```

#### 174. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3114-L3115` → after: `L2137-L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2137-L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2137-L2147) · [Before (L3114-L3115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3114-L3115)

```diff
-             get content() {
-               return this.result.css
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, HU, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXRotateRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelXRotateRelative = pU
```

#### 175. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3117-L3118` → after: `L2149-L2159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2149-L2159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2149-L2159) · [Before (L3117-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3117-L3118)

```diff
-             get css() {
-               return this.result.css
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, sU, {
+           kind: "setter",
+           name: "wheelYRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYRotateRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelYRotateRelative = pU
```

#### 176. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3120-L3121` → after: `L2161-L2171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2161-L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2161-L2171) · [Before (L3120-L3121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3120-L3121)

```diff
-             get map() {
-               return this.result.map
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, hU, {
+           kind: "setter",
+           name: "wheelZRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZRotateRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelZRotateRelative = pU
```

#### 177. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3123-L3124` → after: `L2173-L2183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2173-L2183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2173-L2183) · [Before (L3123-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3123-L3124)

```diff
-             get messages() {
-               return []
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, DU, {
+           kind: "setter",
+           name: "wheelXMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXMoveScene" in UU,
+             set: (UU, pU) => {
+               UU.wheelXMoveScene = pU
```

#### 178. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3126-L3127` → after: `L2185-L2195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2185-L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2185-L2195) · [Before (L3126-L3127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3126-L3127)

```diff
-             get opts() {
-               return this.result.opts
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, vU, {
+           kind: "setter",
+           name: "wheelYMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYMoveScene" in UU,
+             set: (UU, pU) => {
+               UU.wheelYMoveScene = pU
```

#### 179. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3129-L3130` → after: `L2197-L2207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2197-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2197-L2207) · [Before (L3129-L3130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3129-L3130)

```diff
-             get processor() {
-               return this.result.processor
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, AU, {
+           kind: "setter",
+           name: "wheelZMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZMoveScene" in UU,
+             set: (UU, pU) => {
+               UU.wheelZMoveScene = pU
```

#### 180. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3132-L3138` → after: `L2209-L2255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2209-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2209-L2255) · [Before (L3132-L3138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3132-L3138)

```diff
-             get root() {
-               if (this._root) return this._root;
-               let DD, ED = aD;
-               try {
-                 DD = ED(this._css, this._opts)
-               } catch (cD) {
-                 this.error = cD
+           },
+           metadata: XU
+         }, null, MU), XU && Object.defineProperty(UU, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: XU
+         })
+       })(), UU
+     })();
+     bU.FreeCameraMouseWheelInput = IU;
+     let ZU = (() => {
+       var UU;
+       let pU, aU, dU = [],
+         HU = [],
+         sU = [],
+ ... (31 more added lines; see GitHub link above)
```
