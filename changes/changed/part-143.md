# Changed — Bundle Modifications Report (Part 143 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `143 / 210` (**262** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 142](part-142.md) · [Part 144 →](part-144.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (551 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 482. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10652-L10653` → after: `L9843-L9906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9843-L9906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9843-L9906) · [Before (L10652-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L10652-L10653)

```diff
-           set ditheringIntensity(mm) {
-             this._ditheringIntensity !== mm && (this._ditheringIntensity = mm, this._updateParameters())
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

#### 483. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10655-L10656` → after: `L9908-L9987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9908-L9987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9908-L9987) · [Before (L10655-L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L10655-L10656)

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

#### 484. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10658-L10659` → after: `L9989-L10008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9989-L10008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9989-L10008) · [Before (L10658-L10659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L10658-L10659)

```diff
-           set skipFinalColorClamp(mm) {
-             this._skipFinalColorClamp !== mm && (this._skipFinalColorClamp = mm, this._updateParameters())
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

#### 485. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10661-L10662` → after: `L10010-L10068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10010-L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10010-L10068) · [Before (L10661-L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L10661-L10662)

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

#### 486. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10664-L10665` → after: `L10070-L10073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10070-L10073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10070-L10073) · [Before (L10664-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L10664-L10665)

```diff
-           set applyByPostProcess(mm) {
-             this._applyByPostProcess !== mm && (this._applyByPostProcess = mm, this._updateParameters())
+           try {
+             UU(XU)
+           } catch (UU) {
+             aU._logger.error("Early access feature callback failed", UU)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10667-L10714` → after: `L10075-L10097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10075-L10097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10075-L10097) · [Before (L10667-L10714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L10667-L10714)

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
-           prepareDefines(xm) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return xm.WHITEBALANCE = !1, xm.VIGNETTE = !1, xm.TONEMAPPING = 0, xm.CONTRAST = !1, xm.EXPOSURE = !1, xm.COLORCURVES = !1, xm.COLORGRADING = !1, xm. … [truncated]
-             if (xm.WHITEBALANCE = this._whiteBalanceEnabled, xm.VIGNETTE = this.vignetteEnabled, xm.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === mm._VIGNETTEMODE_MULTIPLY, xm.VIGNETTEBLENDMODEOPAQUE = !xm.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case mm.TONEMAPPING_KHR_PBR_NEUTRAL:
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

#### 488. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10716-L11098` → after: `L10099-L10145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10099-L10145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10099-L10145) · [Before (L10716-L11098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L10716-L11098)

```diff
-           clone() {
-             return Am.d.Clone((() => new mm), this)
-           }
-           serialize() {
-             return Am.d.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           xm = [(0, Xm.h)()], Qm = [(0, Xm.D)()], cm = [(0, Xm.z)("colorGradingTexture")], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], Vm = [(0, Xm.D)()], um = [(0, Xm.D)()], Zm = [(0, Xm.D)()], dm = [(0, Xm.D)()], sm = [(0, Xm.D)()], Gm = [(0, Xm.D)()], fm = [(0, Xm.D)()], hm = [(0, … [truncated]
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

#### 489. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11100-L11107` → after: `L10147-L10208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10147-L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10147-L10208) · [Before (L11100-L11107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11100-L11107)

```diff
-         })(), mm.TONEMAPPING_STANDARD = 0, mm.TONEMAPPING_ACES = 1, mm.TONEMAPPING_KHR_PBR_NEUTRAL = 2, mm.PrepareUniforms = Tm, mm.PrepareSamplers = rm, mm._VIGNETTEMODE_MULTIPLY = 0, mm._VIGNETTEMODE_OPAQUE = 1, mm
-       })(),
-       Gm = !1;
- 
-     function fm(mm) {
-       const xm = Am.d.Parse((() => new sm), mm, null, null);
-       return void 0 !== mm.vignetteCentreX && (xm.vignetteCenterX = mm.vignetteCentreX), void 0 !== mm.vignetteCentreY && (xm.vignetteCenterY = mm.vignetteCentreY), xm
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

#### 490. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11109-L11217` → after: `L10210-L10292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10210-L10292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10210-L10292) · [Before (L11109-L11217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11109-L11217)

```diff
-     function hm() {
-       Gm || (Gm = !0, sm.Parse = fm, Am.d._ImageProcessingConfigurationParser = fm, (0, dm.g)("BABYLON.ImageProcessingConfiguration", sm))
-     }
-   },
-   44146: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Pm
-     });
-     var am = Qm(43914),
-       Xm = Qm(43921),
-       Om = Qm(44001),
-       nm = Qm(43736),
-       gm = Qm(43742),
-       Ym = Qm(44150),
-       cm = Qm(44022),
-       Km = Qm(43756),
- ... (93 more removed lines; see GitHub link above)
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
+ ... (67 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11219-L11220` → after: `L10294-L10389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10294-L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10294-L10389) · [Before (L11219-L11220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11219-L11220)

```diff
-         parse(mm, xm, Qm) {
-           Fm.d.Parse((() => this), mm, xm, Qm)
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
+ ... (80 more added lines; see GitHub link above)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11222-L11321` → after: `L10391-L10497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10391-L10497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10391-L10497) · [Before (L11222-L11321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11222-L11321)

```diff
-       }, (() => {
-         const Fm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], Om = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], bm = [(0, Xm.D)()], Vm = [(0, Xm.D)()], (0, am.i)(mm, null, xm, {
-           kind: "getter",
-           name: "func",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "func" in mm,
-             get: mm => mm.func
-           },
-           metadata: Fm
-         }, null, Dm), (0, am.i)(mm, null, Qm, {
-           kind: "getter",
-           name: "backFunc",
-           static: !1,
- ... (84 more removed lines; see GitHub link above)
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
+ ... (91 more added lines; see GitHub link above)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11323-L11331` → after: `L10499-L10500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10499-L10500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10499-L10500) · [Before (L11323-L11331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11323-L11331)

```diff
-           metadata: Fm
-         }, null, Dm), (0, am.i)(mm, null, bm, {
-           kind: "getter",
-           name: "mask",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "mask" in mm,
-             get: mm => mm.mask
+           get optedOut() {
+             return !aU.canCapture
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11333-L11341` → after: `L10502-L10504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10502-L10504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10502-L10504) · [Before (L11333-L11341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11333-L11341)

```diff
-           metadata: Fm
-         }, null, Dm), (0, am.i)(mm, null, Vm, {
-           kind: "getter",
-           name: "enabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "enabled" in mm,
-             get: mm => mm.enabled
+           getPersistedProperty: pU => pU === ha.LogsQueue ? UU() : void 0,
+           setPersistedProperty(UU, aU) {
+             UU === ha.LogsQueue && pU(null != aU ? aU : [])
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11343-L11431` → after: `L10506-L10508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10506-L10508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10506-L10508) · [Before (L11343-L11431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11343-L11431)

```diff
-           metadata: Fm
-         }, null, Dm), Fm && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Fm
-         })
-       })(), mm
-     })();
-     var Vm = Qm(44171),
-       Dm = Qm(43822),
-       um = Qm(43785);
-     let Pm = (() => {
-       var mm;
-       let xm, Qm, um, Pm, tm, Jm, Am, Zm, km, om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm, wm, Im, Em, Bm, pm, lm, Mm, im, Wm, jm = [],
-         qm = [],
- ... (73 more removed lines; see GitHub link above)
+           _sendLogsBatch: UU => this._sendLogsBatch(UU),
+           getLibraryId: () => aU.library.name,
+           getLibraryVersion: () => aU.library.version
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11433-L11434` → after: `L10510-L10603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10510-L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10510-L10603) · [Before (L11433-L11434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11433-L11434)

```diff
-         set backFaceCulling(xm) {
-           this._backFaceCulling !== xm && (this._backFaceCulling = xm, this.markAsDirty(mm.TextureDirtyFlag))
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

#### 497. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11436-L11437` → after: `L10605-L10651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10605-L10651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10605-L10651) · [Before (L11436-L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11436-L11437)

```diff
-         get backFaceCulling() {
-           return this._backFaceCulling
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

#### 498. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11439-L11441` → after: `L10653-L10667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10653-L10667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10653-L10667) · [Before (L11439-L11441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11439-L11441)

```diff
-         set textureRepetitionMode(xm) {
-           const Qm = Math.max(0, Math.min(0 | xm, 4));
-           this._textureRepetitionMode !== Qm && (this._textureRepetitionMode = Qm, this.markAsDirty(mm.TextureDirtyFlag))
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

#### 499. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11443-L11456` → after: `L10669-L10705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10669-L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10669-L10705) · [Before (L11443-L11456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11443-L11456)

```diff
-         get textureRepetitionMode() {
-           return this._textureRepetitionMode
-         }
-         set cullBackFaces(xm) {
-           this._cullBackFaces !== xm && (this._cullBackFaces = xm, this.markAsDirty(mm.TextureDirtyFlag))
-         }
-         get cullBackFaces() {
-           return this._cullBackFaces
-         }
-         get blockDirtyMechanism() {
-           return this._blockDirtyMechanism
-         }
-         set blockDirtyMechanism(mm) {
-           this._blockDirtyMechanism !== mm && (this._blockDirtyMechanism = mm, mm || this.markDirty())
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

#### 500. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11458-L11463` → after: `L10707-L10757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10707-L10757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10707-L10757) · [Before (L11458-L11463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11458-L11463)

```diff
-         atomicMaterialsUpdate(mm) {
-           this.blockDirtyMechanism = !0;
-           try {
-             mm(this)
-           } finally {
-             this.blockDirtyMechanism = !1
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

#### 501. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11465-L11518` → after: `L10759-L10760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10759-L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10759-L10760) · [Before (L11465-L11518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11465-L11518)

```diff
-         }
-         get hasRenderTargetTextures() {
-           return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
-         }
-         set onDispose(mm) {
-           this._onDisposeObserver && this.Dxm.remove(this._onDisposeObserver), this._onDisposeObserver = this.Dxm.add(mm)
-         }
-         get onBindObservable() {
-           return this._onBindObservable || (this._onBindObservable = new nm.b), this._onBindObservable
-         }
-         set onBind(mm) {
-           this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(mm)
-         }
-         get onUnBindObservable() {
-           return this._onUnBindObservable || (this._onUnBindObservable = new nm.b), this._onUnBindObservable
-         }
- ... (38 more removed lines; see GitHub link above)
+           get _crossTabPersistence() {
+             return this._instance.persistence
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11520-L11529` → after: `L10762-L10763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10762-L10763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10762-L10763) · [Before (L11520-L11529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11520-L11529)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(xm) {
-           this.fillMode = xm ? mm.WireFrameFillMode : mm.TriangleFillMode
-         }
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case mm.PointFillMode:
-             case mm.PointListDrawMode:
-               return !0
+           updateConfig(UU, pU) {
+             this._mutableConfigSource.update(UU, pU), this._onConfigUpdated()
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11608-L11678` → after: `L10766-L10770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10766-L10770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10766-L10770) · [Before (L11608-L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11608-L11678)

```diff
-         set transparencyMode(mm) {
-           this._transparencyMode = mm
-         }
-         get _hasTransparencyMode() {
-           return null != this._transparencyMode
-         }
-         get _transparencyModeIsBlend() {
-           return this._transparencyMode === mm.MATERIAL_ALPHABLEND || this._transparencyMode === mm.MATERIAL_ALPHATESTANDBLEND
-         }
-         get _transparencyModeIsTest() {
-           return this._transparencyMode === mm.MATERIAL_ALPHATEST || this._transparencyMode === mm.MATERIAL_ALPHATESTANDBLEND
-         }
-         get _disableAlphaBlending() {
-           return this._transparencyMode === mm.MATERIAL_OPAQUE || this._transparencyMode === mm.MATERIAL_ALPHATEST
-         }
-         needAlphaBlending() {
- ... (55 more removed lines; see GitHub link above)
+       },
+       Gn = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11680-L11682` → after: `L10772-L10773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10772-L10773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10772-L10773) · [Before (L11680-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const mm = this._scene.mD();
-             this._cachedColorWriteState = mm.getColorWrite(), mm.setColorWrite(!1)
+           get _persistence() {
+             return this._instance.persistence
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11684-L11686` → after: `L10775-L10797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10775-L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10775-L10797) · [Before (L11684-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const mm = this._scene.mD();
-             this._cachedDepthFunctionState = mm.getDepthFunction() || 0, mm.setDepthFunction(this.depthFunction)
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

#### 506. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11688-L11691` → after: `L10799-L10804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10799-L10804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10799-L10804) · [Before (L11688-L11691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11688-L11691)

```diff
-         }
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.mD().setDepthFunction(this._cachedDepthFunctionState)
+           dispose() {
+             let {
+               discardBufferedEvents: UU = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var pU;
+             this._sessionRecordingDisposed = !0, null == Ua || null === (pU = Ua.removeEventListener) || void 0 === pU || pU.call(Ua, "visibilitychange", this._onVisibilityChange), UU ? this._discardRecording(!0) : this.stopRecording()
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11693-L11694` → after: `L10806-L10811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10806-L10811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10806-L10811) · [Before (L11693-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.mD().setDepthWrite(this._cachedDepthWriteState)
+           get _isRecordingEnabled() {
+             var UU;
+             const pU = !!(null === (UU = this._instance.get_property("$session_recording_remote_config")) || void 0 === UU ? void 0 : UU.enabled),
+               aU = !this._config.disable_session_recording,
+               EU = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return mp && pU && aU && !EU
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11696-L11697` → after: `L10813-L10833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10813-L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10813-L10833) · [Before (L11696-L11697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.mD().setColorWrite(this._cachedColorWriteState)
+           startIfEnabledOrStop(UU) {
+             var pU;
+             if (this._sessionRecordingDisposed) return;
+             if (this._isRecordingEnabled && (null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU ? void 0 : pU.isStarted)) return;
+             const aU = !la(Object.assign) && !la(Array.from);
+             this._isRecordingEnabled && aU ? (this._lazyLoadAndStart(UU), rA.info("starting")) : (this._recordingStatus = bA, this.stopRecording())
+           }
+           _lazyLoadAndStart(UU) {
+             var pU, aU;
+             if (this._isRecordingEnabled)
+               if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = CA), (null == sa || null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.rrweb) || void 0 === pU ? void 0 : pU.record) … [truncated]
+               else {
+                 var EU, cU;
+                 const pU = this._instance.sessionManager;
+                 null === (EU = sa.__PosthogExtensions__) || void 0 === EU || null === (cU = EU.loadExternalDependency) || void 0 === cU || cU.call(EU, this._instance, this._scriptName, (aU => {
+                   if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === pU) return aU ? (this._instance.register_for_session({
+ ... (5 more added lines; see GitHub link above)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11699-L11717` → after: `L10835-L10892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10835-L10892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10835-L10892) · [Before (L11699-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11699-L11717)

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
-         _clonePlugins(xm, Qm) {
-           const am = {};
-           if (this._serializePlugins(am), mm._ParsePlugins(am, xm, this._scene, Qm), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           stopRecording() {
+             var UU, pU;
+             null === (UU = this._persistFlagsOnSessionListener) || void 0 === UU || UU.call(this), this._persistFlagsOnSessionListener = void 0, null === (pU = this._lazyLoadedSessionRecording) || void 0 === pU || pU.stop()
+           }
+           _discardRecording() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             var pU, aU;
+             null === (pU = this._persistFlagsOnSessionListener) || void 0 === pU || pU.call(this), this._persistFlagsOnSessionListener = void 0, null === (aU = this._lazyLoadedSessionRecording) || void 0 === aU || aU.discard({
+               discardProducerEvents: UU
+             })
+           }
+           _resetSampling() {
+             var UU, pU;
+             null === (UU = this._persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (pU = this._persistence) || void 0 === pU || pU.unregister("$replay_sample_rate")
+           }
+           _validateSampleRate(UU, pU) {
+ ... (42 more added lines; see GitHub link above)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11719-L11725` → after: `L10894-L10964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10894-L10964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10894-L10964) · [Before (L11719-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const mm = [];
-             for (const xm in this.meshMap) {
-               const Qm = this.meshMap[xm];
-               Qm && mm.push(Qm)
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

#### 511. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11727` → after: `L10966-L10976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10966-L10976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10966-L10976) · [Before (L11727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11727)

```diff
-             return mm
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

#### 512. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11820-L11827` → after: `L10979-L11015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10979-L11015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L10979-L11015) · [Before (L11820-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11820-L11827)

```diff
-         _checkScenePerformancePriority() {
-           if (0 !== this._scene.performancePriority) {
-             this.checkReadyOnlyOnce = !0;
-             const mm = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
-               this.checkReadyOnlyOnce = !1
-             }));
-             this.Dxm.add((() => {
-               this._scene.onScenePerformancePriorityChangedObservable.remove(mm)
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

#### 513. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11830-L11949` → after: `L11018-L11023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11018-L11023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11018-L11023) · [Before (L11830-L11949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11830-L11949)

```diff
-         }
-         setPrePassRenderer(mm) {
-           return !1
-         }
-         dispose(mm, xm, Qm) {
-           const am = this.Vxm();
-           if (am.stopAnimation(this), am.freeProcessedMaterials(), am.removeMaterial(this), this._eventInfo.forceDisposeTextures = xm, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const mm = this._parentContainer.materials.indexOf(this);
-             mm > -1 && this._parentContainer.materials.splice(mm, 1), this._parentContainer = null
-           }
-           if (!0 !== Qm)
-             if (this.meshMap)
-               for (const Xm in this.meshMap) {
-                 const mm = this.meshMap[Xm];
-                 this._disposeMeshResources(mm)
-               } else {
- ... (104 more removed lines; see GitHub link above)
+           _getCurrentLocation() {
+             const UU = null == mp ? void 0 : mp.location;
+             if (null == UU ? void 0 : UU.pathname) return {
+               pathname: UU.pathname,
+               search: UU.search,
+               hash: UU.hash
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11951-L11988` → after: `L11025-L11054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11025-L11054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11025-L11054) · [Before (L11951-L11988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11951-L11988)

```diff
-           },
-           metadata: Om
-         }, qm, zm), (0, am.i)(null, null, Qm, {
-           kind: "field",
-           name: "uniqueId",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "uniqueId" in mm,
-             get: mm => mm.uniqueId,
-             set: (mm, xm) => {
-               mm.uniqueId = xm
-             }
-           },
-           metadata: Om
-         }, Lm, Cm), (0, am.i)(null, null, um, {
- ... (22 more removed lines; see GitHub link above)
+           }
+           _getCaptureOptions() {
+             const UU = this._instance.config.capture_pageview;
+             return "history_change" === UU ? {
+               path: !0
+             } : Wa(UU) ? UU : {}
+           }
+           _shouldCaptureHashChanges() {
+             return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
+           }
+           _hasLocationChanged(UU) {
+             const pU = this._getCaptureOptions(),
+               aU = this._lastLocation;
+             return !(!aU || !(pU.path && UU.pathname !== aU.pathname || pU.search && UU.search !== aU.search || this._shouldCaptureHashChanges(pU) && UU.hash !== aU.hash))
+           }
+           _capturePageview(UU) {
+ ... (14 more added lines; see GitHub link above)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11990-L12001` → after: `L11056-L11072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11056-L11072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11056-L11072) · [Before (L11990-L12001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L11990-L12001)

```diff
-           },
-           metadata: Om
-         }, mx, xx), (0, am.i)(null, null, tm, {
-           kind: "field",
-           name: "checkReadyOnEveryCall",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "checkReadyOnEveryCall" in mm,
-             get: mm => mm.checkReadyOnEveryCall,
-             set: (mm, xm) => {
-               mm.checkReadyOnEveryCall = xm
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
+                 Sd.error("Error capturing deferred pageview", UU)
+               } finally {
+                 this._isFlushingPageview = !1
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12003-L12014` → after: `L11074-L11081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11074-L11081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11074-L11081) · [Before (L12003-L12014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L12003-L12014)

```diff
-           },
-           metadata: Om
-         }, Qx, ax), (0, am.i)(null, null, Jm, {
-           kind: "field",
-           name: "checkReadyOnlyOnce",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "checkReadyOnlyOnce" in mm,
-             get: mm => mm.checkReadyOnlyOnce,
-             set: (mm, xm) => {
-               mm.checkReadyOnlyOnce = xm
+           }
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const UU = () => {
+               this._capturePageview("popstate")
+             };
+             wd(mp, "popstate", UU), this._popstateListener = () => {
+               mp && mp.removeEventListener("popstate", UU)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12016-L12027` → after: `L11083-L11090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11083-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11083-L11090) · [Before (L12016-L12027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L12016-L12027)

```diff
-           },
-           metadata: Om
-         }, Xx, Ox), (0, am.i)(null, null, Am, {
-           kind: "field",
-           name: "state",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "state" in mm,
-             get: mm => mm.state,
-             set: (mm, xm) => {
-               mm.state = xm
+           }
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const UU = () => {
+               this._capturePageview("hashchange")
+             };
+             wd(mp, "hashchange", UU), this._hashchangeListener = () => {
+               mp && mp.removeEventListener("hashchange", UU)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12029-L12040` → after: `L11092-L11118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11092-L11118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11092-L11118) · [Before (L12029-L12040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L12029-L12040)

```diff
-           },
-           metadata: Om
-         }, nx, gx), (0, am.i)(null, null, Zm, {
-           kind: "field",
-           name: "_alpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_alpha" in mm,
-             get: mm => mm._alpha,
-             set: (mm, xm) => {
-               mm._alpha = xm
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

#### 519. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30368-L30370` → after: `L11121-L11128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11121-L11128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11121-L11128) · [Before (L30368-L30370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30368-L30370)

```diff
-           const Om = am.hasThinInstances || "InstancedMesh" === am.getClassName() || "InstancedLinesMesh" === am.getClassName() || Qm.getCaps().instancedArrays && am.instances.length > 0;
-           for (let mm = 0, xm = this._isReadyForMeshStage; mm < xm.length; mm++) {
-             xm[mm].action(am, Om) || (Xm = !1)
+           onRemoteConfig(UU) {
+             if (!UU.ok) return;
+             const pU = UU.config;
+             if (!("heatmaps" in pU)) return;
+             const aU = !!pU.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [YU]: aU
+             }), this._enabledServerSide = aU, this.startIfEnabled()
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30372-L30383` → after: `L11130-L11132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11130-L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11130-L11132) · [Before (L30372-L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30372-L30383)

```diff
-           if (!xm) continue;
-           const nm = am.material || this.defaultMaterial;
-           if (nm)
-             if (nm._storeEffectOnSubMeshes)
-               for (const mm of am.uxm) {
-                 const xm = mm.fxm();
-                 xm && xm.hasRenderTargetTextures && null != xm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(xm) && (this._processedMaterials.push(xm), this._materialsRenderTargets.concatWithNoDuplicate(xm.getRenderTargetTextures()))
-               } else nm.hasRenderTargetTextures && null != nm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(nm) && (this._processedMaterials.push(nm), this._materialsRenderTargets.concatWithNoDuplicate(nm.getRenderTargetTextures()))
-         }
-         if (xm) {
-           for (mm = 0; mm < this._materialsRenderTargets.length; ++mm) {
-             this._materialsRenderTargets.data[mm].isReadyForRendering() || (Xm = !1)
+           getAndClearBuffer() {
+             const UU = this._buffer;
+             return this._buffer = void 0, UU
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30385-L30386` → after: `L11134-L11135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11134-L11135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11134-L11135) · [Before (L30385-L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30385-L30386)

```diff
-           for (mm = 0; mm < this.customRenderTargets.length; ++mm) {
-             this.customRenderTargets[mm].isReadyForRendering() || (Xm = !1)
+           _onDeadClick(UU) {
+             WA(UU.originalEvent) && this._onClick(UU.originalEvent, "deadclick")
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30388-L30543` → after: `L11137-L11138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11137-L11138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11137-L11138) · [Before (L30388-L30543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30388-L30543)

```diff
-         }
-         for (mm = 0; mm < this.geometries.length; mm++) {
-           2 === this.geometries[mm].delayLoadState && (Xm = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const Om of this.activeCameras) Om.isReady(!0) || (Xm = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (Xm = !1));
-         for (const Om of this.particleSystems) Om.isReady() || (Xm = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const Om of this.proceduralTextures) Om.isReady() || (Xm = !1);
-         if (this.layers)
-           for (const Om of this.layers) Om.isReady() || (Xm = !1);
-         if (this.effectLayers)
-           for (const Om of this.effectLayers) Om.isLayerReady() || (Xm = !1);
-         for (const Om of this._isReadyChecks) Om.isReady() || (Xm = !1);
-         return Qm.areAllEffectsReady() || (Xm = !1), Qm.currentRenderPassId = am, Xm
- ... (140 more removed lines; see GitHub link above)
+           _onVisibilityChange() {
+             this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Ua ? void 0 : Ua.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30545-L30594` → after: `L11140-L11145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11140-L11145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11140-L11145) · [Before (L30545-L30594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30545-L30594)

```diff
-           mm._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), mm.parent || mm._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(mm), xm
-       }
-       removeSkeleton(mm) {
-         const xm = this.skeletons.indexOf(mm);
-         return -1 !== xm && (this.skeletons.splice(xm, 1), this.onSkeletonRemovedObservable.notifyObservers(mm), this._executeActiveContainerCleanup(this._activeSkeletons)), xm
-       }
-       removeMorphTargetManager(mm) {
-         const xm = this.morphTargetManagers.indexOf(mm);
-         return -1 !== xm && this.morphTargetManagers.splice(xm, 1), xm
-       }
-       removeLight(mm) {
-         const xm = this.lights.indexOf(mm);
-         if (-1 !== xm) {
-           for (const xm of this.meshes) xm._removeLightSource(mm, !1);
- ... (34 more removed lines; see GitHub link above)
+           _setupListeners() {
+             mp && Ua && (this._flushHandler = this._flush.bind(this), wd(mp, Jp, this._flushHandler), this._onClickHandler = UU => this._onClick(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "click", this._onClickHandler, {
+               capture: !0
+             }), this._onMouseMoveHandler = UU => this._onMouseMove(UU || (null == mp ? void 0 : mp.event)), wd(Ua, "mousemove", this._onMouseMoveHandler, {
+               capture: !0
+             }), this._deadClicksCapture = new ls(this.instance, Ws, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wd(Ua, fU, this._onVisibilityChange_handler), this._initializ … [truncated]
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30596-L30726` → after: `L11147-L11347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11147-L11347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11147-L11347) · [Before (L30596-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30596-L30726)

```diff
-           mm._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(mm), xm
-       }
-       removeActionManager(mm) {
-         const xm = this.actionManagers.indexOf(mm);
-         return -1 !== xm && this.actionManagers.splice(xm, 1), xm
-       }
-       removeTexture(mm) {
-         const xm = this.textures.indexOf(mm);
-         return -1 !== xm && this.textures.splice(xm, 1), this.onTextureRemovedObservable.notifyObservers(mm), xm
-       }
-       removeFrameGraph(mm) {
-         const xm = this.frameGraphs.indexOf(mm);
-         return -1 !== xm && this.frameGraphs.splice(xm, 1), this.onFrameGraphRemovedObservable.notifyObservers(mm), xm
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

#### 525. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30849-L30907` → after: `L11350-L11694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11350-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11350-L11694) · [Before (L30849-L30907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30849-L30907)

```diff
-         return this._geometriesByUniqueId && (this._geometriesByUniqueId[mm.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(mm), !0
-       }
-       getGeometries() {
-         return this.geometries
-       }
-       getMeshById(mm) {
-         for (let xm = 0; xm < this.meshes.length; xm++)
-           if (this.meshes[xm].id === mm) return this.meshes[xm];
-         return null
-       }
-       getMeshesById(mm) {
-         return this.meshes.filter((function(xm) {
-           return xm.id === mm
-         }))
-       }
-       getTransformNodeById(mm) {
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

#### 526. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30909-L30975` → after: `L11696-L11811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11696-L11811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11696-L11811) · [Before (L30909-L30975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(mm) {
-         const xm = this.getMeshById(mm);
-         if (xm) return xm;
-         const Qm = this.getTransformNodeById(mm);
-         if (Qm) return Qm;
-         const am = this.getLightById(mm);
-         if (am) return am;
-         const Xm = this.getCameraById(mm);
-         if (Xm) return Xm;
-         const Om = this.getBoneById(mm);
-         return Om || null
-       }
-       getNodeByName(mm) {
-         const xm = this.getMeshByName(mm);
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

#### 527. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30978-L30985` → after: `L11814-L12022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11814-L12022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L11814-L12022) · [Before (L30978-L30985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(mm) {
-         for (let xm = 0; xm < this.morphTargetManagers.length; ++xm) {
-           const Qm = this.morphTargetManagers[xm];
-           for (let xm = 0; xm < Qm.numTargets; ++xm) {
-             const am = Qm.getTarget(xm);
-             if (am.name === mm) return am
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

#### 528. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30988-L30993` → after: `L12025-L12059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12025-L12059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12025-L12059) · [Before (L30988-L30993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(mm) {
-         for (let xm = 0; xm < this.postProcesses.length; ++xm) {
-           const Qm = this.postProcesses[xm];
-           if (Qm.name === mm) return Qm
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

#### 529. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30995-L31018` → after: `L12061-L12089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12061-L12089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12061-L12089) · [Before (L30995-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(mm) {
-         return -1 !== this._activeMeshes.indexOf(mm)
-       }
-       get uid() {
-         return this._uid || (this._uid = am.f.RandomId()), this._uid
-       }
-       addExternalData(mm, xm) {
-         return this._externalData || (this._externalData = new Ym), this._externalData.add(mm, xm)
-       }
-       getExternalData(mm) {
-         return this._externalData ? this._externalData.get(mm) : null
-       }
-       getOrAddExternalDataWithFactory(mm, xm) {
-         return this._externalData || (this._externalData = new Ym), this._externalData.getOrAddWithFactory(mm, xm)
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

#### 530. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31023-L31037` → after: `L12092-L12096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12092-L12096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12092-L12096) · [Before (L31023-L31037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31023-L31037)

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
-             const xm = this.activeCameras[mm];
-             xm && xm._activeMeshes && xm._activeMeshes.dispose()
+       }, Ln),
+       yn = {
+         toolbar: class {
+           constructor(UU) {
+             this.instance = UU
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31039-L31044` → after: `L12098-L12099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12098-L12099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12098-L12099) · [Before (L31039-L31044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let mm = 0; mm < this.textures.length; mm++) {
-             const xm = this.textures[mm];
-             xm && xm.renderList && xm.freeRenderingGroups()
+           _setToolbarState(UU) {
+             sa.ph_toolbar_state = UU
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31046-L31078` → after: `L12101-L12158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12101-L12158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12101-L12158) · [Before (L31046-L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31046-L31078)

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
-           xm = arguments.length > 1 ? arguments[1] : void 0,
-           Qm = arguments.length > 2 ? arguments[2] : void 0,
-           am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const nm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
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

#### 533. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31080-L31093` → after: `L12160-L12170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12160-L12170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12160-L12170) · [Before (L31080-L31093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Om, this._skipEvaluateActiveMeshesCompletely = mm, am)
-               for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
-             xm && xm()
-           } else Qm && Qm("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const xm = this.meshes[mm];
-           xm._internalAbstractMeshDataInfo && (xm._internalAbstractMeshDataInfo._isActive = !1)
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

#### 534. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31095-L31111` → after: `L12172-L12213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12172-L12213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12172-L12213) · [Before (L31095-L31111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const mm = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const xm of mm) xm.objectRenderer._unfreezeActiveMeshes()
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
-             for (let xm = 0; xm < mm; xm++) {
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

#### 535. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31114-L31141` → after: `L12216-L12254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12216-L12254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12216-L12254) · [Before (L31114-L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const mm = this._activeParticleSystems.length;
-             for (let xm = 0; xm < mm; xm++) this._activeParticleSystems.data[xm].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let Xm = 0, Om = this._beforeEvaluateActiveMeshStage; Xm < Om.length; Xm++) {
-           Om[Xm].action()
-         }
-         const mm = this.getActiveMeshCandidates(),
-           xm = mm.length,
-           Qm = Wm.e.Enabled,
-           am = this.customLODSelector;
-         for (let Xm = 0; Xm < xm; Xm++) {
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

#### 536. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31144-L31151` → after: `L12258-L12293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12258-L12293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12258-L12293) · [Before (L31144-L31151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let mm = 0; mm < this.particleSystems.length; mm++) {
-             const xm = this.particleSystems[mm];
-             if (!xm.isStarted() || !xm.emitter) continue;
-             const Qm = xm.emitter;
-             Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate(), this._renderingManager.dispatchParticles(xm))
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

#### 537. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31155-L31168` → after: `L12296-L12398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12296-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12296-L12398) · [Before (L31155-L31168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(mm) {
-         this._skeletonsEnabled && mm.skeleton && (this._activeSkeletons.pushNoDuplicate(mm.skeleton) && (mm.skeleton.prepare(), this._activeBones.addCount(mm.skeleton.bones.length, !1)), mm.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(mm) && this.frameG … [truncated]
-       }
-       _activeMesh(mm, xm) {
-         this._prepareSkeleton(xm);
-         let Qm = mm.hasInstances || mm.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || xm.Jw;
-         if (xm && xm.uxm && xm.uxm.length > 0) {
-           const am = this.getActiveSubMeshCandidates(xm),
-             Xm = am.length;
-           Qm = Qm || 1 === Xm;
-           for (let Om = 0; Om < Xm; Om++) {
-             const Xm = am.data[Om];
-             this._evaluateSubMesh(Xm, xm, mm, Qm)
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

#### 538. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31170-L31224` → after: `L12400-L12404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12400-L12404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12400-L12404) · [Before (L31170-L31224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(mm) {
-         const xm = this.activeCamera;
-         if (xm)
-           if (xm._renderingMultiview) {
-             const Qm = xm._rigCameras[0],
-               am = xm._rigCameras[1];
-             this.setTransformMatrix(Qm.getViewMatrix(), Qm.getProjectionMatrix(mm), am.getViewMatrix(), am.getProjectionMatrix(mm))
-           } else this.setTransformMatrix(xm.getViewMatrix(), xm.getProjectionMatrix(mm))
-       }
-       _bindFrameBuffer(mm) {
-         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (mm && mm._multiviewTexture ? mm._multiviewTexture._bindFrameBuffer() : mm && mm.outputRenderTarget ? mm.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(mm) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var UU = this;
+             return ta((function*() {
+               return UU._conversationsManager ? UU._conversationsManager.restoreFromUrlToken() : (sn.warn(hn), null)
+             }))()
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31226-L31232` → after: `L12406-L12408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12406-L12408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12406-L12408) · [Before (L31226-L31232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const xm = this.getBoundingBoxRenderer?.();
-             xm && !mm && (mm = xm.renderList.length > 0 ? xm.renderList.data.slice() : [], mm.length = xm.renderList.length);
-             for (let mm = 0, Qm = this._cameraDrawRenderTargetStage; mm < Qm.length; mm++) {
-               Om = Qm[mm].action(this.activeCamera) || Om
-             }
-             xm && mm && (xm.renderList.data = mm, xm.renderList.length = mm.length)
+           getCurrentTicketId() {
+             var UU, pU;
+             return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getCurrentTicketId()) && void 0 !== UU ? UU : null
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31234-L31308` → after: `L12410-L12412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12410-L12412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12410-L12412) · [Before (L31234-L31308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         Om && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || mm._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let am = 0, gm = this._beforeCameraDrawStage; am < gm.length; am++) {
-           gm[am].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const nm = Xm.snapshotRendering && 1 === Xm.snapshotRenderingMode;
-         nm && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !nm), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let am = 0, gm = this._afterCameraDrawStage; am < gm.length; am++) {
-           gm[am].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !mm._multiviewTexture) {
-           const xm = mm.outputRenderTarget ? mm.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(mm.isIntermediate, xm)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var UU, pU;
+             return null !== (UU = null === (pU = this._conversationsManager) || void 0 === pU ? void 0 : pU.getWidgetSessionId()) && void 0 !== UU ? UU : null
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31310-L31337` → after: `L12414-L12420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12414-L12420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12414-L12420) · [Before (L31310-L31337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(mm) {
-         if (this.meshes)
-           for (const xm of this.meshes) xm.resetDrawCache(mm)
-       }
-       _renderWithFrameGraph() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           xm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, mm)
-           for (const Qm of this.cameras)
-             if (Qm.update(), 0 !== Qm.cameraRigMode)
-               for (let mm = 0; mm < Qm._rigCameras.length; mm++) Qm._rigCameras[mm].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(xm)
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

#### 542. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31345-L31353` → after: `L12423-L12435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12423-L12435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12423-L12435) · [Before (L31345-L31353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const xm = this.getActiveMeshCandidates(),
-             Qm = xm.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let mm = 0; mm < Qm; mm++) {
-                 const Qm = xm.data[mm];
-                 Qm._internalAbstractMeshDataInfo._wasActiveLastFrame && Qm.computeWorldMatrix()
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

#### 543. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31355-L31370` → after: `L12437-L12451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12437-L12451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12437-L12451) · [Before (L31355-L31370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const mm = this._activeParticleSystems.length;
-               for (let xm = 0; xm < mm; xm++) this._activeParticleSystems.data[xm].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let am = 0; am < Qm; am++) {
-               const Qm = xm.data[am];
-               Qm._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Qm.isBlocked || (this._totalVertices.addCount(Qm.getTotalVertices(), !1), Qm.isReady() && Qm.isEnabled() && !Qm.Vy.hasAZeroComponent && (Qm.computeWorldMatrix(mm), Qm.actionManager && Qm.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let mm = 0; mm < this.particleSystems.length; mm++) {
-                 const xm = this.particleSystems[mm];
-                 if (!xm.isStarted() || !xm.emitter) continue;
-                 const Qm = xm.emitter;
-                 Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate())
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

#### 544. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31374-L31420` → after: `L12479-L12539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12479-L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12479-L12539) · [Before (L31374-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, mm._shouldRender()) {
-           if (this._renderId++, this.activeCamera = xm, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), mm.render(Qm, am)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.Pxm) return;
-         const Qm = this._renderingMeshEvaluationDepth;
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

#### 545. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31422` → after: `L12541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12541) · [Before (L31422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31422)

```diff
-             am.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((UU => this._logger.error("PostHog metrics flush failed:", UU)))
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31424-L31426` → after: `L12543-L12545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12543-L12545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12543-L12545) · [Before (L31424-L31426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = mm?.renderPassId ?? 0, this.activeCamera = mm, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let xm = 0, Qm = this._beforeClearStage; xm < Qm.length; xm++) {
-             Qm[xm].action()
+           reset() {
+             var UU;
+             null === (UU = this._core) || void 0 === UU || UU.reset()
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31428-L31430` → after: `L12547-L12549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12547-L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12547-L12549) · [Before (L31428-L31430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let xm = 0, Qm = this._gatherRenderTargetsStage; xm < Qm.length; xm++) {
-             Qm[xm].action(this._renderTargets)
+           dispose() {
+             var UU, pU;
+             this._disposed = !0, null === (UU = this._stopNetworkMetrics) || void 0 === UU || UU.call(this), this._stopNetworkMetrics = void 0, null === (pU = this._core) || void 0 === pU || pU.reset()
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31432-L31436` → after: `L12551-L12564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12551-L12564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12551-L12564) · [Before (L31432-L31436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let xm = 0; xm < this.activeCameras.length; xm++) this._processSubCameras(this.activeCameras[xm], xm > 0);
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

#### 549. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31438-L31446` → after: `L12566-L12610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12566-L12610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12566-L12610) · [Before (L31438-L31446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let Qm = 0, am = this._afterRenderStage; Qm < am.length; Qm++) {
-           am[Qm].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let mm = 0; mm < this._toBeDisposed.length; mm++) {
-             const xm = this._toBeDisposed[mm];
-             xm && xm.dispose()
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

#### 550. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31473-L31488` → after: `L12613-L12771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12613-L12771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12613-L12771) · [Before (L31473-L31488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31473-L31488)

```diff
-         this.detachControl();
-         const xm = this._engine.getInputElement?.();
-         if (xm)
-           for (let Om = 0; Om < this.cameras.length; Om++) this.cameras[Om].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (mm => mm.dispose(!0))), this._disp … [truncated]
-         const Qm = this.cameras;
-         this._disposeList(Qm), this._disposeList(this.particleSystems), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo &&  … [truncated]
-         let am = this._engine.scenes.indexOf(this);
-         if (am > -1 && this._engine.scenes.splice(am, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Dm.i)(), Jm.b._LastCreatedScene === this) {
-           Jm.b._LastCreatedScene = null;
-           let mm = Jm.b.Instances.length - 1;
-           for (; mm >= 0;) {
-             const xm = Jm.b.Instances[mm];
-             if (xm.scenes.length > 0) {
-               Jm.b._LastCreatedScene = xm.scenes[this._engine.scenes.length - 1];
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

#### 551. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L31493-L31852` → after: `L12775-L12789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12775-L12789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L12775-L12789) · [Before (L31493-L31852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/340.js#L31493-L31852)

```diff
-         am = this._engine._virtualScenes.indexOf(this), am > -1 && this._engine._virtualScenes.splice(am, 1), this._engine.wipeCaches(!0), this.Dxm.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(mm, xm) {
-         const Qm = mm.slice(0);
-         xm = xm ?? (mm => mm.dispose());
-         for (const am of Qm) xm(am);
-         mm.length = 0
-       }
-       get Pxm() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let mm = 0; mm < this.meshes.length; mm++) {
-           const xm = this.meshes[mm].geometry;
-           xm && xm.clearCachedData()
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L4)

```diff
-   44276: (mm, xm, Qm) => {
+   43982: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L6)

```diff
-       default: () => EQ
+       playDocsSound: () => sU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L8-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L36) · [Before (L8-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L281)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm);
-     const nm = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       gm = 3e3;
- 
-     function Ym(mm) {
-       return mm.down && mm.inPlay && !mm.bound
-     }
- 
-     function cm(mm, xm) {
-       let Qm = 0,
-         am = mm.length;
-       for (; Qm < am;) {
-         const Xm = Qm + am >> 1;
-         mm[Xm].atMs <= xm ? Qm = Xm + 1 : am = Xm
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L38-L39) · [Before (L283-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L283-L284)

```diff
-         onPointerUp: mm => {
-           null !== rm.current && (xm.seekToPosition(Im(mm.clientX).positionMs), rm.current = null)
+         VU = () => {
+           hU.onPlay(nU())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L41-L42) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           rm.current = null, Tm(null)
+         bU = () => {
+           KU(!1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L44-L45) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           Tm(null)
+         CU = (pU, aU) => {
+           console.error(`Could not play docs sound ${UU}`, aU), KU(!0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L48) · [Before (L573-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L573-L577)

```diff
-           const Qm = Xm[mm];
-           void 0 !== Qm && (am.push({
-             startMs: Qm.sinceMs,
-             endMs: Math.min(xm, Qm.sinceMs + 6e4)
-           }), delete Xm[mm])
+           pU || HU.get(UU) !== DU || (HU.delete(UU), DU.unload()), CU(aU, EU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L50-L52) · [Before (L579-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L579-L1154)

```diff
-       let nm = 0;
-       const gm = mm => {
-         for (; nm < Qm.length && Qm[nm].startMs <= mm; nm++) Om("mouse", Qm[nm].startMs), Om("touch", Qm[nm].startMs)
-       };
-       for (const Ym of mm) {
-         const mm = xm.toEpoch(Ym.timestamp);
-         gm(mm);
-         for (const xm of ["mouse", "touch"]) void 0 !== Xm[xm] && mm - Xm[xm].sinceMs > 6e4 && Om(xm, mm);
-         if (mx(Ym)) Om("touch", mm);
-         else {
-           const xm = Hm(Ym),
-             Qm = null === xm ? void 0 : Xm[xm.kind];
-           1 === (null === xm || void 0 === xm ? void 0 : xm.change) && void 0 === Qm ? Xm[xm.kind] = {
-             count: 1,
-             sinceMs: mm
-           } : null !== xm && void 0 !== Qm && (Qm.count += xm.change, 0 === Qm.count && Om(xm.kind, mm))
- ... (560 more removed lines; see GitHub link above)
+       return DU.on("play", VU, AU), DU.once("end", bU, AU), DU.once("loaderror", rU), DU.once("playerror", CU, AU), {
+         pause: () => {
+           DU.pause(AU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L54-L55) · [Before (L1156-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       wx = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       Ix = "(min-width: 0px)",
-       Ex = "(not (min-width: 0px))",
-       Bx = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           DU.play(AU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L57-L60) · [Before (L1437-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L1437-L2253)

```diff
-         Om = mm => Xm(mm) * 2 ** 24 + 65536 * Xm(mm + 1) + 256 * Xm(mm + 2) + Xm(mm + 3);
-       let nm = 0,
-         gm = !1,
-         Ym = !1,
-         cm = 0;
-       for (; nm + 8 <= Qm;) {
-         const mm = String.fromCharCode(Xm(nm + 4), Xm(nm + 5), Xm(nm + 6), Xm(nm + 7));
-         let xm = Om(nm);
-         if (1 === xm) {
-           if (nm + 16 > Qm) break;
-           xm = Om(nm + 8) * 2 ** 32 + Om(nm + 12)
-         } else 0 === xm && (xm = Qm - nm);
-         if (xm < 8 || nm + xm > Qm) break;
-         nm += xm, "moov" === mm ? gm = !0 : "moof" === mm ? Ym = !0 : "mdat" === mm && Ym ? (Ym = !1, cm = nm) : !Ym && cm > 0 && (cm = nm)
-       }
-       return gm && cm > 0 ? cm : null
- ... (801 more removed lines; see GitHub link above)
+         seek: UU => {
+           const pU = nU(),
+             aU = Math.max(UU, 0);
+           DU.seek(pU > 0 ? Math.min(aU, pU) : aU, AU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L2255-L2395` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L62-L64) · [Before (L2255-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L2255-L2395)

```diff
-         children: [(0, Dm.jsxs)("div", {
-           ref: Ym,
-           className: "brv-viewport",
-           "data-click-sound": "on",
-           onClick: () => {
-             null === Fm || void 0 === Fm || Fm.togglePlay()
-           },
-           children: [null !== Vm && null !== Vm.notice && (0, Dm.jsx)("div", {
-             className: "brv-overlay",
-             children: nm[Vm.notice]
-           }), null !== Fm && tm && km && (0, Dm.jsx)(tQ, {
-             controller: Fm,
-             labels: nm
-           })]
-         }), null !== Fm && null !== Vm && (0, Dm.jsxs)(Dm.Fragment, {
-           children: [(0, Dm.jsx)(Zm, {
- ... (125 more removed lines; see GitHub link above)
+         uC: () => {
+           const UU = DU.seek(AU);
+           return "number" === typeof UU ? Math.max(0, UU) : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L2397-L2434` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/341.js#L66-L71) · [Before (L2397-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/341.js#L2397-L2434)

```diff
-         telemetryUrls: {
-           load: async mm => (await TQ.c.getReplaySegmentUrls(Xm, xm, Qm, [], mm)).telemetrySegments,
-           maxSequences: fm.j
-         }
-       })), [xm, Qm]);
-       return (0, am.useEffect)((() => {
-         let mm = !1;
-         return Ym({
-           status: "loading"
-         }), (0, sm.B)({
-           getReplay: () => TQ.c.getReplay(Xm, xm, Qm),
-           loadDomEvents: sm.v,
-           onPreparing: () => {
-             Ym({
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (576 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L5)

```diff
-   44278: (mm, xm, Qm) => {
+   44612: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L6) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L7-L8)

```diff
-       b: () => dn,
-       e: () => sn,
+       d: () => HU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L8) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L10)

```diff
-       h: () => KY
+       k: () => sU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L10-L16) · [Before (L12-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L12-L67)

```diff
-     var am, Xm = Object.defineProperty,
-       Om = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? Xm(mm, xm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qm
-       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
-       nm = Object.defineProperty,
-       gm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? nm(mm, xm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qm
-       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
-       Ym = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Ym || {});
-     const cm = {
- ... (40 more removed lines; see GitHub link above)
+     var EU = aU(44396),
+       cU = aU(44317),
+       XU = aU(44549),
+       dU = aU(44444);
+     class HU {
+       get fpU() {
+         return this._isDisposed
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L18-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L18-L55) · [Before (L69-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L69-L157)

```diff
-     }
-     const bm = {};
- 
-     function Vm(mm, xm, Qm) {
-       var am, Xm;
-       const Om = null == (am = bm[mm]) ? void 0 : am[Qm];
-       if (Om) return Om.call(xm);
-       const nm = Fm(mm),
-         gm = null == (Xm = Object.getOwnPropertyDescriptor(nm, Qm)) ? void 0 : Xm.get;
-       return gm ? ((bm[mm] || (bm[mm] = {}))[Qm] = gm, gm.call(xm)) : xm[Qm]
-     }
-     const Dm = {};
- 
-     function um(mm, xm, Qm) {
-       const am = `${mm}.${String(Qm)}`;
-       if (Dm[am]) return Dm[am].bind(xm);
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L58-L59) · [Before (L160-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L160-L184)

```diff
-     };
- 
-     function Jm(mm) {
-       return mm.nodeType === mm.ELEMENT_NODE
-     }
- 
-     function Am(mm) {
-       const xm = mm && "host" in mm && "mode" in mm && tm.host(mm) || null;
-       return Boolean(xm && "shadowRoot" in xm && tm.shadowRoot(xm) === mm)
-     }
- 
-     function Zm(mm) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(mm)
-     }
- 
-     function km(mm) {
- ... (9 more removed lines; see GitHub link above)
+       update(UU) {
+         this.create(UU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L61-L69) · [Before (L186-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L186-L214)

```diff
-       var xm
-     }
- 
-     function om(mm, xm) {
-       if (function(mm) {
-           return "styleSheet" in mm
-         }(mm)) {
-         let xm;
-         try {
-           xm = km(mm.styleSheet) || function(mm) {
-             const {
-               cssText: xm
-             } = mm;
-             if (xm.split('"').length < 3) return xm;
-             const Qm = ["@import", `url(${JSON.stringify(mm.href)})`];
-             return "" === mm.layerName ? Qm.push("layer") : mm.layerName && Qm.push(`layer(${mm.layerName})`), mm.supportsText && Qm.push(`supports(${mm.supportsText})`), mm.media.length && Qm.push(mm.media.mediaText), Qm.join(" ") + ";"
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L73-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L73-L119) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L218-L219)

```diff
-       constructor() {
-         gm(this, "idNodeMap", new Map), gm(this, "nodeMetaMap", new WeakMap)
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L121-L122) · [Before (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L221-L224)

```diff
-       getId(mm) {
-         var xm;
-         if (!mm) return -1;
-         return (null == (xm = this.getMeta(mm)) ? void 0 : xm.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (sU._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L124-L125) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L226-L227)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L127-L128) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L130-L131) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L232-L233)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L133-L134) · [Before (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L235-L237)

```diff
-       removeNodeFromMap(mm) {
-         const xm = this.getId(mm);
-         this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       getData() {
+         return this._buffer.getData()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L136-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L136-L138) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L239-L240)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       getFloatData(UU, pU) {
+         const aU = this.getData();
+         return aU ? (0, XU.e)(aU, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, UU, pU) : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L140-L141) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L242-L243)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L143-L144) · [Before (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L245-L247)

```diff
-       add(mm, xm) {
-         const Qm = xm.id;
-         this.idNodeMap.set(Qm, mm), this.nodeMetaMap.set(mm, xm)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L146-L147) · [Before (L249-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L249-L255)

```diff
-       replace(mm, xm) {
-         const Qm = this.getNode(mm);
-         if (Qm) {
-           const mm = this.nodeMetaMap.get(Qm);
-           mm && this.nodeMetaMap.set(xm, mm)
-         }
-         this.idNodeMap.set(mm, xm)
+       getStrideSize() {
+         return this.byteStride / (0, XU.h)(this.type)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L149-L150) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       xpU() {
+         return this.byteOffset / (0, XU.h)(this.type)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L260-L276` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L152-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L152-L179) · [Before (L260-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L260-L276)

```diff
-     }
- 
-     function Tm() {
-       return new Sm
-     }
- 
-     function rm(mm) {
-       let {
-         element: xm,
-         maskInputOptions: Qm,
-         tagName: am,
-         type: Xm,
-         value: Om,
-         maskInputFn: nm
-       } = mm, gm = Om || "";
-       const Ym = Xm && dm(Xm);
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L280` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L183-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L183-L204) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L280)

```diff
-       return mm.toLowerCase()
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L285-L286` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L208) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L285-L286)

```diff
-       const xm = mm.type;
-       return mm.hasAttribute("data-rr-is-password") ? "password" : xm ? dm(xm) : null
+       return UU instanceof Int8Array ? sU.BYTE : UU instanceof Uint8Array ? sU.UNSIGNED_BYTE : UU instanceof Int16Array ? sU.SHORT : UU instanceof Uint16Array ? sU.UNSIGNED_SHORT : UU instanceof Int32Array ? sU.INT : UU instanceof Uint32Array ? sU.UNSIGNED_INT : sU.FLOAT
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L289-L294` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L224-L251) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L289-L294)

```diff
-     function fm(mm, xm) {
-       let Qm;
-       try {
-         Qm = new URL(mm, xm ?? window.location.href)
-       } catch (Xm) {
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L304-L319` → after: `L255-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L255-L283) · [Before (L304-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L304-L319)

```diff
-     function Im(mm, xm) {
-       return (mm || "").replace(hm, ((mm, Qm, am, Xm, Om, nm) => {
-         const gm = am || Om || nm,
-           Ym = Qm || Xm || "";
-         if (!gm) return mm;
-         if (Um.test(gm) || Nm.test(gm)) return `url(${Ym}${gm}${Ym})`;
-         if (wm.test(gm)) return `url(${Ym}${gm}${Ym})`;
-         if ("/" === gm[0]) return `url(${Ym}${function(mm){let xm="";return xm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],xm=xm.split("?")[0],xm}(xm)+gm}${Ym})`;
-         const cm = gm.split("#")[0],
-           Km = gm.substring(cm.length),
-           ym = xm.split("#")[0].split("/"),
-           em = cm.split("/");
-         ym.pop();
-         for (const xm of em) "." !== xm && (".." === xm ? ym.pop() : ym.push(xm));
-         return `url(${Ym}${ym.join("/")}${Km}${Ym})`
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L326-L392` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L287-L301) · [Before (L326-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L326-L392)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.replace(pm, "") : mm.replace(Bm, "$1")
-     }
- 
-     function Mm(mm, xm) {
-       return function(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const am = Array.from(xm.childNodes),
-           Xm = [];
-         let Om = 0;
-         if (am.length > 1 && mm && "string" === typeof mm) {
-           let xm = lm(mm, Qm);
-           const nm = xm.length / mm.length;
-           for (let gm = 1; gm < am.length; gm++)
-             if (am[gm].textContent && "string" === typeof am[gm].textContent) {
-               const Ym = lm(am[gm].textContent, Qm),
-                 cm = 100;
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

#### 25. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L396-L404` → after: `L305-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L305-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L305-L323) · [Before (L396-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L396-L404)

```diff
-       return Boolean("svg" === mm.tagName || mm.ownerSVGElement)
-     }
- 
-     function xx(mm, xm) {
-       let Qm = Rm.get(mm);
-       if (Qm || (Qm = mm.createElement("a"), Rm.set(mm, Qm)), xm) {
-         if (xm.startsWith("blob:") || xm.startsWith("data:")) return xm
-       } else xm = "";
-       return Qm.setAttribute("href", xm), Qm.href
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L407-L415` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L326-L336) · [Before (L407-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L407-L415)

```diff
-     function Qx(mm, xm, Qm, am) {
-       return am ? "src" === Qm || "href" === Qm && ("use" !== xm || "#" !== am[0]) || "xlink:href" === Qm && "#" !== am[0] || "background" === Qm && ["table", "td", "th"].includes(xm) ? Hm(mm, am) : "srcset" === Qm ? function(mm, xm) {
-         if ("" === xm.trim()) return xm;
-         let Qm = 0;
- 
-         function am(mm) {
-           let am;
-           const Xm = mm.exec(xm.substring(Qm));
-           return Xm ? (am = Xm[0], Qm += am.length, am) : ""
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L417-L441` → after: `L338-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L338-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L338-L345) · [Before (L417-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L417-L441)

```diff
-         const Xm = [];
-         for (; am(Cm), !(Qm >= xm.length);) {
-           let Om = am(Lm);
-           if ("," === Om.slice(-1)) Om = Hm(mm, Om.substring(0, Om.length - 1)), Xm.push(Om);
-           else {
-             let am = "";
-             Om = Hm(mm, Om);
-             let nm = !1;
-             for (;;) {
-               const mm = xm.charAt(Qm);
-               if ("" === mm) {
-                 Xm.push((Om + am).trim());
-                 break
-               }
-               if (nm) ")" === mm && (nm = !1);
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L461-L467` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L350-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L350-L357) · [Before (L461-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L461-L467)

```diff
-     function Ox(mm, xm, Qm, am) {
-       let Xm;
-       if (Jm(mm)) {
-         if (Xm = mm, !tm.childNodes(Xm).length) return !1
-       } else {
-         if (null === tm.parentElement(mm)) return !1;
-         Xm = tm.parentElement(mm)
+     function DU(UU, pU, aU, cU, XU, dU, sU, DU) {
+       const vU = pU * HU(aU),
+         AU = sU * pU;
+       if (5126 !== aU || XU !== vU) {
+         const EU = new Float32Array(AU);
+         return hU(UU, cU, XU, pU, aU, AU, dU, ((UU, aU) => {
+           for (let cU = 0; cU < pU; cU++) EU[aU + cU] = UU[cU]
+         })), EU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L469-L480` → after: `L359-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L359-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L359-L370) · [Before (L469-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L469-L480)

```diff
-       try {
-         if ("string" === typeof xm) {
-           if (am) {
-             if (Xm.closest(`.${xm}`)) return !0
-           } else if (Xm.classList.contains(xm)) return !0
-         } else if (Xx(Xm, xm, am)) return !0;
-         if (Qm)
-           if (am) {
-             if (Xm.closest(Qm)) return !0
-           } else if (Xm.matches(Qm)) return !0
-       } catch (Om) {}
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

#### 30. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L483-L694` → after: `L373-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L373-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L373-L402) · [Before (L483-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L483-L694)

```diff
-     function nx(mm, xm) {
-       const {
-         doc: Qm,
-         mirror: am,
-         blockClass: Xm,
-         blockSelector: Om,
-         needsMask: nm,
-         inlineStylesheet: gm,
-         maskInputOptions: cm = {},
-         maskTextFn: Km,
-         maskInputFn: ym,
-         dataURLOptions: em = {},
-         inlineImages: Fm,
-         recordCanvas: bm,
-         keepIframeSrcFn: Vm,
-         newlyAddedElement: Dm = !1,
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L698-L699` → after: `L407-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L407-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L407-L425) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L698-L699)

```diff
-     function gx(mm) {
-       return void 0 === mm || null === mm ? "" : mm.toLowerCase()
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L703-L715` → after: `L429-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L429-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L429-L432) · [Before (L703-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L703-L715)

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
+       const pU = UU.buffer;
+       if (pU instanceof ArrayBuffer) return UU;
+       const aU = new ArrayBuffer(UU.byteLength);
+       return new Uint8Array(aU).set(new Uint8Array(pU, UU.byteOffset, UU.byteLength)), aU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L717-L839` → after: `L434-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L434-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L434-L444) · [Before (L717-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L717-L839)

```diff
- 
-     function vx(mm, xm) {
-       const {
-         doc: Qm,
-         mirror: am,
-         blockClass: Xm,
-         blockSelector: Om,
-         maskTextClass: nm,
-         maskTextSelector: gm,
-         skipChild: cm = !1,
-         inlineStylesheet: Km = !0,
-         maskInputOptions: ym = {},
-         maskTextFn: em,
-         maskInputFn: Fm,
-         slimDOMOptions: bm,
-         dataURLOptions: Vm = {},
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

#### 34. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L937-L957` → after: `L447-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L447-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L447-L495) · [Before (L937-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L937-L957)

```diff
-     const cx = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       Kx = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(mm) {
-             mm.params.match(cx) && (mm.params = mm.params.replace(cx, "$1-$2"))
-           }
-         })
-       },
-       yx = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const mm = [];
-           return {
-             Rule: function(xm) {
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L959-L1070` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L497-L498) · [Before (L959-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L959-L1070)

```diff
-       };
- 
-     function ex(mm) {
-       return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
-     }
- 
-     function Fx(mm) {
-       if (mm.__esModule) return mm;
-       var xm = mm.default;
-       if ("function" == typeof xm) {
-         var Qm = function mm() {
-           return this instanceof mm ? Reflect.construct(xm, arguments, this.constructor) : xm.apply(this, arguments)
-         };
-         Qm.prototype = xm.prototype
-       } else Qm = {};
-       return Object.defineProperty(Qm, "__esModule", {
- ... (96 more removed lines; see GitHub link above)
+         set position(UU) {
+           this._position = UU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1072-L1074` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L500-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L500-L501) · [Before (L1072-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1072-L1074)

```diff
-         toString() {
-           let mm = this.showSourceCode();
-           return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
+         set upVector(UU) {
+           this._upVector = UU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1076-L1104` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L503-L504) · [Before (L1076-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1076-L1104)

```diff
-       }
-       return Px = Qm, Qm.default = Qm, Px
-     }
-     var Ax, Zx, kx, ox, Sx, Tx, rx, dx, sx, Gx, fx, hx, Ux, Nx, wx, Ix, Ex, Bx, px, lx, Mx, ix, Wx, jx, qx, zx, Lx, Cx, Rx, Hx, mQ, xQ, QQ, aQ, XQ, OQ, nQ, gQ, YQ, vQ, cQ, KQ, yQ, eQ, FQ, bQ, VQ, DQ, uQ, PQ, tQ, JQ, AQ, ZQ = {};
- 
-     function kQ() {
-       return Ax || (Ax = 1, ZQ.isClean = Symbol("isClean"), ZQ.my = Symbol("my")), ZQ
-     }
- 
-     function oQ() {
-       if (kx) return Zx;
-       kx = 1;
-       const mm = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get upVector() {
+           return this._upVector
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1106-L1109` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L506-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L506-L508) · [Before (L1106-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1106-L1109)

```diff
-         atrule(mm, xm) {
-           let Qm = "@" + mm.name,
-             am = mm.params ? this.rawValue(mm, "params") : "";
-           if ("undefined" !== typeof mm.raws.afterName ? Qm += mm.raws.afterName : am && (Qm += " "), mm.nodes) this.block(mm, Qm + am);
+         get screenArea() {
+           let pU, aU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) this.fovMode === UU.FOVMODE_VERTICAL_FIXED ? (aU = 2 * this.minZ * Math.tan(this.fov / 2), pU = this.KV().getAspectRatio(this) * aU) : (pU = 2 * this.minZ * Math.tan(this.fov / 2), aU = pU / this.KV().getAspectRatio(this));
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1111-L1124` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L510-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L510-L512) · [Before (L1111-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1111-L1124)

```diff
-             let Xm = (mm.raws.between || "") + (xm ? ";" : "");
-             this.builder(Qm + am + Xm, mm)
-           }
-         }
-         beforeAfter(mm, xm) {
-           let Qm;
-           Qm = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === xm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
-           let am = mm.parent,
-             Xm = 0;
-           for (; am && "root" !== am.type;) Xm += 1, am = am.parent;
-           if (Qm.includes("\n")) {
-             let xm = this.raw(mm, null, "indent");
-             if (xm.length)
-               for (let mm = 0; mm < Xm; mm++) Qm += xm
+             const UU = this.KV().getRenderWidth() / 2,
+               EU = this.KV().getRenderHeight() / 2;
+             pU = (this.orthoRight ?? UU) - (this.orthoLeft ?? -UU), aU = (this.orthoTop ?? EU) - (this.orthoBottom ?? -EU)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1126` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L514) · [Before (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1126)

```diff
-           return Qm
+           return pU * aU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1128-L1130` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L516-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L516-L518) · [Before (L1128-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1128-L1130)

```diff
-         block(mm, xm) {
-           let Qm, am = this.raw(mm, "between", "beforeOpen");
-           this.builder(xm + am + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Qm = this.raw(mm, "after")) : Qm = this.raw(mm, "after", "emptyBody"), Qm && this.builder(Qm), this.builder("}", mm, "end")
+         set orthoLeft(UU) {
+           this._orthoLeft = UU;
+           for (const pU of this._rigCameras) pU.orthoLeft = UU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1132-L1140` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L520-L521) · [Before (L1132-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1132-L1140)

```diff
-         body(mm) {
-           let xm = mm.nodes.length - 1;
-           for (; xm > 0 && "comment" === mm.nodes[xm].type;) xm -= 1;
-           let Qm = this.raw(mm, "semicolon");
-           for (let am = 0; am < mm.nodes.length; am++) {
-             let Xm = mm.nodes[am],
-               Om = this.raw(Xm, "before");
-             Om && this.builder(Om), this.stringify(Xm, xm !== am || Qm)
-           }
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1142-L1145` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L523-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L523-L525) · [Before (L1142-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1142-L1145)

```diff
-         comment(mm) {
-           let xm = this.raw(mm, "left", "commentLeft"),
-             Qm = this.raw(mm, "right", "commentRight");
-           this.builder("/*" + xm + mm.text + Qm + "*/", mm)
+         set orthoRight(UU) {
+           this._orthoRight = UU;
+           for (const pU of this._rigCameras) pU.orthoRight = UU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1147-L1150` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L527-L528) · [Before (L1147-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1147-L1150)

```diff
-         decl(mm, xm) {
-           let Qm = this.raw(mm, "between", "colon"),
-             am = mm.prop + Qm + this.rawValue(mm, "value");
-           mm.important && (am += mm.raws.important || " !important"), xm && (am += ";"), this.builder(am, mm)
+         get orthoRight() {
+           return this._orthoRight
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1152-L1153` → after: `L530-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L530-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L530-L532) · [Before (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1152-L1153)

```diff
-         document(mm) {
-           this.body(mm)
+         set orthoBottom(UU) {
+           this._orthoBottom = UU;
+           for (const pU of this._rigCameras) pU.orthoBottom = UU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1155-L1174` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L534-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L534-L535) · [Before (L1155-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1155-L1174)

```diff
-         raw(xm, Qm, am) {
-           let Xm;
-           if (am || (am = Qm), Qm && (Xm = xm.raws[Qm], "undefined" !== typeof Xm)) return Xm;
-           let Om = xm.parent;
-           if ("before" === am) {
-             if (!Om || "root" === Om.type && Om.first === xm) return "";
-             if (Om && "document" === Om.type) return ""
-           }
-           if (!Om) return mm[am];
-           let nm = xm.root();
-           if (nm.rawCache || (nm.rawCache = {}), "undefined" !== typeof nm.rawCache[am]) return nm.rawCache[am];
-           if ("before" === am || "after" === am) return this.beforeAfter(xm, am);
-           {
-             let mm = "raw" + ((gm = am)[0].toUpperCase() + gm.slice(1));
-             this[mm] ? Xm = this[mm](nm, xm) : nm.walk((mm => {
-               if (Xm = mm.raws[Qm], "undefined" !== typeof Xm) return !1
- ... (4 more removed lines; see GitHub link above)
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1176-L1180` → after: `L537-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L537-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L537-L539) · [Before (L1176-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1176-L1180)

```diff
-         rawBeforeClose(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return xm = mm.raws.after, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
-           })), xm && (xm = xm.replace(/\S/g, "")), xm
+         set orthoTop(UU) {
+           this._orthoTop = UU;
+           for (const pU of this._rigCameras) pU.orthoTop = UU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1182-L1186` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L541-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L541-L542) · [Before (L1182-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1182-L1186)

```diff
-         rawBeforeComment(mm, xm) {
-           let Qm;
-           return mm.walkComments((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeDecl") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
+         get orthoTop() {
+           return this._orthoTop
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1188-L1192` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L544-L546) · [Before (L1188-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1188-L1192)

```diff
-         rawBeforeDecl(mm, xm) {
-           let Qm;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeRule") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
+         setFocalLength(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(pU / (2 * UU))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1194-L1198` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L548-L549) · [Before (L1194-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1194-L1198)

```diff
-         rawBeforeOpen(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if ("decl" !== mm.type && (xm = mm.raws.between, "undefined" !== typeof xm)) return !1
-           })), xm
+         get inertia() {
+           return this._baseInertia
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1200-L1204` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L551-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L551-L552) · [Before (L1200-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1200-L1204)

```diff
-         rawBeforeRule(mm) {
-           let xm;
-           return mm.walk((Qm => {
-             if (Qm.nodes && (Qm.parent !== mm || mm.first !== Qm) && "undefined" !== typeof Qm.raws.before) return xm = Qm.raws.before, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
-           })), xm && (xm = xm.replace(/\S/g, "")), xm
+         set inertia(UU) {
+           this._baseInertia = UU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1206-L1210` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L554-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L554-L556) · [Before (L1206-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1206-L1210)

```diff
-         rawColon(mm) {
-           let xm;
-           return mm.walkDecls((mm => {
-             if ("undefined" !== typeof mm.raws.between) return xm = mm.raws.between.replace(/[^\s:]/g, ""), !1
-           })), xm
+         set mode(UU) {
+           this._mode = UU;
+           for (const pU of this._rigCameras) pU.mode = UU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1212-L1216` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L558-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L558-L559) · [Before (L1212-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1212-L1216)

```diff
-         rawEmptyBody(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && 0 === mm.nodes.length && (xm = mm.raws.after, "undefined" !== typeof xm)) return !1
-           })), xm
+         get mode() {
+           return this._mode
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1218-L1227` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L561-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L561-L562) · [Before (L1218-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1218-L1227)

```diff
-         rawIndent(mm) {
-           if (mm.raws.indent) return mm.raws.indent;
-           let xm;
-           return mm.walk((Qm => {
-             let am = Qm.parent;
-             if (am && am !== mm && am.parent && am.parent === mm && "undefined" !== typeof Qm.raws.before) {
-               let mm = Qm.raws.before.split("\n");
-               return xm = mm[mm.length - 1], xm = xm.replace(/\S/g, ""), !1
-             }
-           })), xm
+         get hasMoved() {
+           return this._hasMoved
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1229-L1233` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L564-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L564-L566) · [Before (L1229-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1229-L1233)

```diff
-         rawSemicolon(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (xm = mm.raws.semicolon, "undefined" !== typeof xm)) return !1
-           })), xm
+         constructor(pU, aU, cU) {
+           let sU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, nU.b)(), super(pU, cU, !1), this.inputs = (0, EU.j)(this, BU), this._position = (0, EU.j)(this, uU, HU.t.Zero()), this._upVector = ((0, EU.j)(this, YU), (0, EU.j)(this, NU, HU.t.Up())), this.oblique = ((0, EU.j)(this, LU), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1235-L1238` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L568-L569) · [Before (L1235-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1235-L1238)

```diff
-         rawValue(mm, xm) {
-           let Qm = mm[xm],
-             am = mm.raws[xm];
-           return am && am.value === Qm ? am.raw : Qm
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1240-L1241` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L571-L572) · [Before (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1240-L1241)

```diff
-         root(mm) {
-           this.body(mm), mm.raws.after && this.builder(mm.raws.after)
+         hasStateStored() {
+           return !!this._stateStored
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1243-L1244` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L574-L575) · [Before (L1243-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1243-L1244)

```diff
-         rule(mm) {
-           this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1246-L1248` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L577-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L577-L578) · [Before (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1246-L1248)

```diff
-         stringify(mm, xm) {
-           if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
-           this[mm.type](mm, xm)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1250-L1280` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L580-L581) · [Before (L1250-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1250-L1280)

```diff
-       }
-       return Zx = xm, xm.default = xm, Zx
-     }
- 
-     function SQ() {
-       if (Sx) return ox;
-       Sx = 1;
-       let mm = oQ();
- 
-       function xm(xm, Qm) {
-         new mm(Qm).stringify(xm)
-       }
-       return ox = xm, xm.default = xm, ox
-     }
- 
-     function TQ() {
- ... (15 more removed lines; see GitHub link above)
+         getClassName() {
+           return "uM"
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1282-L1298` → after: `L583-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L583-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L583-L586) · [Before (L1282-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1282-L1298)

```diff
-         return Qm
-       }
-       class nm {
-         constructor() {
-           let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[mm] = !1, this[xm] = !0;
-           for (let mm in Qm)
-             if ("nodes" === mm) {
-               this.nodes = [];
-               for (let xm of Qm[mm]) "function" === typeof xm.clone ? this.append(xm.clone()) : this.append(xm)
-             } else this[mm] = Qm[mm]
-         }
-         addToError(mm) {
-           if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
-             let xm = this.source;
-             mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${xm.input.from}:${xm.start.line}:${xm.start.column}$&`)
- ... (1 more removed lines; see GitHub link above)
+         toString(UU) {
+           let pU = "Name: " + this.name;
+           if (pU += ", type: " + this.getClassName(), this.animations)
+             for (let aU = 0; aU < this.animations.length; aU++) pU += ", animation[0]: " + this.animations[aU].toString(UU);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1301-L1302` → after: `L589-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L589-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L589-L591) · [Before (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1301-L1302)

```diff
-         after(mm) {
-           return this.parent.insertAfter(this, mm), this
+         applyVerticalCorrection() {
+           const UU = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -UU.x : UU.x
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1304-L1307` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L593-L594) · [Before (L1304-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1304-L1307)

```diff
-         assign() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let xm in mm) this[xm] = mm[xm];
-           return this
+         get globalPosition() {
+           return this._globalPosition
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1309-L1310` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L596-L597) · [Before (L1309-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1309-L1310)

```diff
-         before(mm) {
-           return this.parent.insertBefore(this, mm), this
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1312-L1313` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L599-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L599-L600) · [Before (L1312-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1312-L1313)

```diff
-         cleanRaws(mm) {
-           delete this.raws.before, delete this.raws.after, mm || delete this.raws.between
+         isActiveMesh(UU) {
+           return -1 !== this._activeMeshes.indexOf(UU)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1315-L1319` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L602-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L602-L607) · [Before (L1315-L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1315-L1319)

```diff
-         clone() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             xm = Om(this);
-           for (let Qm in mm) xm[Qm] = mm[Qm];
-           return xm
+         isReady() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (UU)
+             for (const pU of this._postProcesses)
+               if (pU && !pU.isReady()) return !1;
+           return super.isReady(UU)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1321-L1346` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L609-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L609-L610) · [Before (L1321-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1321-L1346)

```diff
-         cloneAfter() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             xm = this.clone(mm);
-           return this.parent.insertAfter(this, xm), xm
-         }
-         cloneBefore() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             xm = this.clone(mm);
-           return this.parent.insertBefore(this, xm), xm
-         }
-         error(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: Qm,
-               start: am
- ... (10 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = new HU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new HU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1348-L1352` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L612-L613) · [Before (L1348-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (mm, xm) => "proxyOf" === xm ? mm : "root" === xm ? () => mm.root().toProxy() : mm[xm],
-             set: (mm, xm, Qm) => (mm[xm] === Qm || (mm[xm] = Qm, "prop" !== xm && "value" !== xm && "name" !== xm && "params" !== xm && "important" !== xm && "text" !== xm || mm.markDirty()), !0)
-           }
+         _updateCache(UU) {
+           UU || super._updateCache(), this._cache.position.qUU(this.position), this._cache.upVector.qUU(this.upVector)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1354-L1359` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L615-L616) · [Before (L1354-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1354-L1359)

```diff
-         markDirty() {
-           if (this[mm]) {
-             this[mm] = !1;
-             let xm = this;
-             for (; xm = xm.parent;) xm[mm] = !1
-           }
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1361-L1364` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L618-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L618-L619) · [Before (L1361-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm + 1]
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1366-L1372` → after: `L621-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L621-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L621-L626) · [Before (L1366-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1366-L1372)

```diff
-         positionBy(mm, xm) {
-           let Qm = this.source.start;
-           if (mm.index) Qm = this.positionInside(mm.index, xm);
-           else if (mm.word) {
-             let am = (xm = this.toString()).indexOf(mm.word); - 1 !== am && (Qm = this.positionInside(am, xm))
-           }
-           return Qm
+         _isSynchronizedProjectionMatrix() {
+           const pU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let aU = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === pU;
+           if (!aU) return !1;
+           const EU = this.KV();
+           return this.mode === UU.PERSPECTIVE_CAMERA ? aU = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === EU.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (aU = this._cache.orthoLeft == … [truncated]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1374-L1382` → after: `L628-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L628-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L628-L631) · [Before (L1374-L1382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1374-L1382)

```diff
-         positionInside(mm, xm) {
-           let Qm = xm || this.toString(),
-             am = this.source.start.column,
-             Xm = this.source.start.line;
-           for (let Om = 0; Om < mm; Om++) "\n" === Qm[Om] ? (am = 1, Xm += 1) : am += 1;
-           return {
-             column: am,
-             line: Xm
-           }
+         attachControl(UU, pU) {}
+         detachControl(UU) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== UU.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1384-L1387` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L633-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L633-L634) · [Before (L1384-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1384-L1387)

```diff
-         prev() {
-           if (!this.parent) return;
-           let mm = this.parent.index(this);
-           return this.parent.nodes[mm - 1]
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1389-L1417` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L636-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L636-L637) · [Before (L1389-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1389-L1417)

```diff
-         rangeBy(mm) {
-           let xm = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             Qm = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: xm.column + 1,
-               line: xm.line
-             };
-           if (mm.word) {
-             let am = this.toString(),
-               Xm = am.indexOf(mm.word); - 1 !== Xm && (xm = this.positionInside(Xm, am), Qm = this.positionInside(Xm + mm.word.length, am))
-           } else mm.start ? xm = {
- ... (13 more removed lines; see GitHub link above)
+         get rigCameras() {
+           return this._rigCameras
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1419-L1420` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L639-L640) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1419-L1420)

```diff
-         raw(mm, xm) {
-           return (new am).raw(this, mm, xm)
+         get rigPostProcess() {
+           return this._rigPostProcess
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1422-L1423` → after: `L642-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L642-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L642-L645) · [Before (L1422-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         _getFirstPostProcess() {
+           for (let UU = 0; UU < this._postProcesses.length; UU++)
+             if (null !== this._postProcesses[UU]) return this._postProcesses[UU];
+           return null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1425-L1431` → after: `L647-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L647-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L647-L655) · [Before (L1425-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1425-L1431)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let am = this,
-               Xm = !1;
-             for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-             for (let mm of xm) mm === this ? Xm = !0 : Xm ? (this.parent.insertAfter(am, mm), am = mm) : this.parent.insertBefore(am, mm);
-             Xm || this.remove()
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

#### 78. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1435-L1438` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L658-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L658-L660) · [Before (L1435-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1435-L1438)

```diff
-         root() {
-           let mm = this;
-           for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
-           return mm
+         attachPostProcess(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !UU.isReusable() && this._postProcesses.indexOf(UU) > -1 ? (hU.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == pU || pU < 0 ? this._postProcesses.push(UU) : null === this._postProcesses[pU] ? this._postProcesses[pU] = UU : … [truncated]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1440-L1463` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L662-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L662-L663) · [Before (L1440-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1440-L1463)

```diff
-         toJSON(mm, xm) {
-           let Qm = {},
-             am = null == xm;
-           xm = xm || new Map;
-           let Xm = 0;
-           for (let Om in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Om)) continue;
-             if ("parent" === Om || "proxyCache" === Om) continue;
-             let mm = this[Om];
-             if (Array.isArray(mm)) Qm[Om] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, xm) : mm));
-             else if ("object" === typeof mm && mm.toJSON) Qm[Om] = mm.toJSON(null, xm);
-             else if ("source" === Om) {
-               let am = xm.get(mm.input);
-               null == am && (am = Xm, xm.set(mm.input, Xm), Xm++), Qm[Om] = {
-                 end: mm.end,
-                 inputId: am,
- ... (8 more removed lines; see GitHub link above)
+         detachPostProcess(UU) {
+           const pU = this._postProcesses.indexOf(UU); - 1 !== pU && (this._postProcesses[pU] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1465-L1471` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L665-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L665-L666) · [Before (L1465-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1465-L1471)

```diff
-         toString() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm;
-           mm.stringify && (mm = mm.stringify);
-           let xm = "";
-           return mm(this, (mm => {
-             xm += mm
-           })), xm
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1473-L1478` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L668-L669) · [Before (L1473-L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1473-L1478)

```diff
-         warn(mm, xm, Qm) {
-           let am = {
-             node: this
-           };
-           for (let Xm in Qm) am[Xm] = Qm[Xm];
-           return mm.warn(xm, am)
+         _getViewMatrix() {
+           return HU.e.Identity()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1480-L1481` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L671-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L671-L672) · [Before (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         getViewMatrix(UU) {
+           return !UU && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.CpU().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1483-L1496` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L674-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L674-L675) · [Before (L1483-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1483-L1496)

```diff
-       }
-       return Tx = nm, nm.default = nm, Tx
-     }
- 
-     function rQ() {
-       if (sx) return dx;
-       sx = 1;
-       let mm = TQ();
-       class xm extends mm {
-         constructor(mm) {
-           mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
-             ...mm,
-             value: String(mm.value)
-           }), super(mm), this.type = "decl"
+         freezeProjectionMatrix(UU) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== UU && (this._projectionMatrix = UU)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1498-L1499` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L677-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L677-L678) · [Before (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1501-L1521` → after: `L680-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L680-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L680-L693) · [Before (L1501-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1501-L1521)

```diff
-       }
-       return dx = xm, xm.default = xm, dx
-     }
- 
-     function dQ() {
-       if (fx) return Gx;
-       fx = 1;
-       return Gx = {
-         nanoid: function() {
-           let mm = "",
-             xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; xm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return mm
-         },
-         customAlphabet: function(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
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

#### 86. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1524-L1559` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L697-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L697-L698) · [Before (L1524-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1524-L1559)

```diff
-       }, Gx
-     }
- 
-     function sQ() {
-       if (Ux) return hx;
-       Ux = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = ux, {
-         existsSync: Qm,
-         readFileSync: am
-       } = ux, {
-         dirname: Xm,
-         join: Om
-       } = ux;
- ... (20 more removed lines; see GitHub link above)
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1561-L1569` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L700-L701) · [Before (L1561-L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1561-L1569)

```diff
-         isMap(mm) {
-           return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
-         }
-         loadAnnotation(mm) {
-           let xm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!xm) return;
-           let Qm = mm.lastIndexOf(xm.pop()),
-             am = mm.indexOf("*/", Qm);
-           Qm > -1 && am > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Qm, am)))
+         _computeObliqueDistance(UU) {
+           return (this.radius || (this.target ? HU.t.Distance(this.position, this.target) : this.position.length())) + UU
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1571-L1572` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L703-L704) · [Before (L1571-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1571-L1572)

```diff
-         loadFile(mm) {
-           if (this.root = Xm(mm), Qm(mm)) return this.mapFile = mm, am(mm, "utf-8").toString().trim()
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? AU.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = AU.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1574-L1596` → after: `L706-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L706-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L706-L711) · [Before (L1574-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1574-L1596)

```diff
-         loadMap(Qm, am) {
-           if (!1 === am) return !1;
-           if (am) {
-             if ("string" === typeof am) return am;
-             if ("function" !== typeof am) {
-               if (am instanceof mm) return xm.fromSourceMap(am).toString();
-               if (am instanceof xm) return am.toString();
-               if (this.isMap(am)) return JSON.stringify(am);
-               throw new Error("Unsupported previous source map format: " + am.toString())
-             } {
-               let mm = am(Qm);
-               if (mm) {
-                 let xm = this.loadFile(mm);
-                 if (!xm) throw new Error("Unable to load previous source map: " + mm.toString());
-                 return xm
-               }
- ... (7 more removed lines; see GitHub link above)
+         isInFrustum(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), pU && this.rigCameras.length > 0) {
+             let pU = !1;
+             for (const aU of this.rigCameras) aU._updateFrustumPlanes(), pU = pU || UU.isInFrustum(aU._frustumPlanes);
+             return pU
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1599-L1600` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L715-L716) · [Before (L1599-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1599-L1600)

```diff
-         startWith(mm, xm) {
-           return !!mm && mm.substr(0, xm.length) === xm
+         isCompletelyInFrustum(UU) {
+           return this._updateFrustumPlanes(), UU.isCompletelyInFrustum(this._frustumPlanes)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1602-L1603` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L718-L719) · [Before (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         getForwardRay() {
+           throw (0, DU.g)("Ray")
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1605-L1636` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L721-L722) · [Before (L1605-L1636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1605-L1636)

```diff
-       }
-       return hx = nm, nm.default = nm, hx
-     }
- 
-     function GQ() {
-       if (wx) return Nx;
-       wx = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = ux, {
-         fileURLToPath: Qm,
-         pathToFileURL: am
-       } = ux, {
-         isAbsolute: Xm,
-         resolve: Om
- ... (16 more removed lines; see GitHub link above)
+         getForwardRayToRef(UU) {
+           throw (0, DU.g)("Ray")
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1638-L1684` → after: `L724-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L724-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L724-L728) · [Before (L1638-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1638-L1684)

```diff
-         error(mm, xm, Qm) {
-           let Xm, Om, nm, gm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (xm && "object" === typeof xm) {
-             let mm = xm,
-               am = Qm;
-             if ("number" === typeof mm.offset) {
-               let am = this.fromOffset(mm.offset);
-               xm = am.line, Qm = am.col
-             } else xm = mm.line, Qm = mm.column;
-             if ("number" === typeof am.offset) {
-               let mm = this.fromOffset(am.offset);
-               Om = mm.line, nm = mm.col
-             } else Om = am.line, nm = am.column
-           } else if (!Qm) {
-             let mm = this.fromOffset(xm);
-             xm = mm.line, Qm = mm.col
- ... (31 more removed lines; see GitHub link above)
+         dispose(pU) {
+           let aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.CpU().stopAnimation(this), this.CpU().removeCame … [truncated]
+             const UU = this._rigCameras.pop();
+             UU && UU.dispose()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1686-L1699` → after: `L730-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L730-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L730-L732) · [Before (L1686-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1686-L1699)

```diff
-           xm = Qm[Qm.length - 1];
-           let am = 0;
-           if (mm >= xm) am = Qm.length - 1;
-           else {
-             let xm, Xm = Qm.length - 2;
-             for (; am < Xm;)
-               if (xm = am + (Xm - am >> 1), mm < Qm[xm]) Xm = xm - 1;
-               else {
-                 if (!(mm >= Qm[xm + 1])) {
-                   am = xm;
-                   break
-                 }
-                 am = xm + 1
-               }
+           if (this._parentContainer) {
+             const UU = this._parentContainer.cameras.indexOf(this);
+             UU > -1 && this._parentContainer.cameras.splice(UU, 1), this._parentContainer = null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1701-L1703` → after: `L734-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L734-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L734-L741) · [Before (L1701-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1701-L1703)

```diff
-           return {
-             col: mm - Qm[am] + 1,
-             line: am + 1
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== UU.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let UU = this._postProcesses.length;
+             for (; --UU >= 0;) {
+               const pU = this._postProcesses[UU];
+               pU && pU.dispose(this)
+             }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1706-L1707` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L747-L748) · [Before (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1706-L1707)

```diff
-         mapResolve(mm) {
-           return /^\w+:\/\//.test(mm) ? mm : Om(this.map.consumer().sourceRoot || this.map.root || ".", mm)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1709-L1733` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L750-L751) · [Before (L1709-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1709-L1733)

```diff
-         origin(mm, xm, Om, nm) {
-           if (!this.map) return !1;
-           let gm, Ym, cm = this.map.consumer(),
-             Km = cm.originalPositionFor({
-               column: xm,
-               line: mm
-             });
-           if (!Km.source) return !1;
-           "number" === typeof Om && (gm = cm.originalPositionFor({
-             column: nm,
-             line: Om
-           })), Ym = Xm(Km.source) ? am(Km.source) : new URL(Km.source, this.map.consumer().sourceRoot || am(this.map.mapFile));
-           let ym = {
-             column: Km.column,
-             endColumn: gm && gm.column,
-             endLine: gm && gm.line,
- ... (9 more removed lines; see GitHub link above)
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1735-L1740` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L753-L754) · [Before (L1735-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1735-L1740)

```diff
-         toJSON() {
-           let mm = {};
-           for (let xm of ["hasBOM", "css", "file", "id"]) null != this[xm] && (mm[xm] = this[xm]);
-           return this.map && (mm.map = {
-             ...this.map
-           }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1742-L1743` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L756-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L756-L757) · [Before (L1742-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1745-L1765` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L759-L760) · [Before (L1745-L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1745-L1765)

```diff
-       }
-       return Nx = Fm, Fm.default = Fm, gm && gm.registerInput && gm.registerInput(Fm), Nx
-     }
- 
-     function fQ() {
-       if (Ex) return Ix;
-       Ex = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = ux, {
-         dirname: Qm,
-         relative: am,
-         resolve: Xm,
-         sep: Om
-       } = ux, {
- ... (5 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1767-L1771` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L762-L763) · [Before (L1767-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1767-L1771)

```diff
-         addAnnotation() {
-           let mm;
-           mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let xm = "\n";
-           this.css.includes("\r\n") && (xm = "\r\n"), this.css += xm + "/*# sourceMappingURL=" + mm + " */"
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1773-L1777` → after: `L765-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L765-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L765-L777) · [Before (L1773-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1773-L1777)

```diff
-         applyPrevMaps() {
-           for (let xm of this.previous()) {
-             let am, Xm = this.toUrl(this.path(xm.file)),
-               Om = xm.root || Qm(xm.file);
-             !1 === this.mapOpts.sourcesContent ? (am = new mm(xm.text), am.sourcesContent && (am.sourcesContent = null)) : am = xm.consumer(), this.map.applySourceMap(am, Xm, this.toUrl(this.path(Om)))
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

#### 103. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1780-L1794` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L780-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L780-L782) · [Before (L1780-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let mm;
-               for (let xm = this.root.nodes.length - 1; xm >= 0; xm--) mm = this.root.nodes[xm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(xm)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), cm && Ym && this.isMap()) return this.generateMap();
-           {
-             let mm = "";
-             return this.stringify(this.root, (xm => {
-               mm += xm
-             })), [mm]
-           }
+         _setRigMode(UU) {}
+         _getVRProjectionMatrix() {
+           return HU.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.KV().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1796-L1817` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L784-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L784-L785) · [Before (L1796-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1796-L1817)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let mm = this.previous()[0].consumer();
-             mm.file = this.outputFile(), this.map = xm.fromSourceMap(mm, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new xm({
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

#### 105. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1819-L1845` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L787-L788) · [Before (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1819-L1845)

```diff
-         generateString() {
-           this.css = "", this.map = new xm({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           });
-           let mm, Qm, am = 1,
-             Xm = 1,
-             Om = "<no source>",
-             nm = {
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

#### 106. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1847-L1886` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L790-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L790-L792) · [Before (L1847-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1847-L1886)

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
+           for (let UU = 0; UU < this._rigCameras.length; UU++) this._rigCameras[UU].minZ = this.minZ, this._rigCameras[UU].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[UU].fov = this.fov, this._rigCameras[UU].upVector.qUU(this.upVector);
+           this.cameraRigMode === UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1888-L1903` → after: `L794-L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L794-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L794-L797) · [Before (L1888-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1888-L1903)

```diff
-         setSourcesContent() {
-           let mm = {};
-           if (this.root) this.root.walk((xm => {
-             if (xm.source) {
-               let Qm = xm.source.input.from;
-               if (Qm && !mm[Qm]) {
-                 mm[Qm] = !0;
-                 let am = this.usesFileUrls ? this.toFileUrl(Qm) : this.toUrl(this.path(Qm));
-                 this.map.setSourceContent(am, xm.source.input.css)
-               }
-             }
-           }));
-           else if (this.css) {
-             let mm = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(mm, this.css)
-           }
+         _setupInputs() {}
+         serialize() {
+           const UU = MU.c.Serialize(this);
+           return UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), this.parent && this.parent._serializeAsParent(UU), this.inputs && this.inputs.serialize(UU), MU.c.AppendSerializedAnimations(this, UU), UU.LA = this.serializeAnimationRanges(), UU.isEnabled = this.isEnab … [truncated]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1905-L1906` → after: `L799-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L799-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L799-L802) · [Before (L1905-L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1905-L1906)

```diff
-         sourcePath(mm) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(mm.source.input.from) : this.toUrl(this.path(mm.source.input.from))
+         clone(pU) {
+           let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const EU = MU.c.Clone(UU.GetConstructorFromName(this.getClassName(), pU, this.CpU(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return EU.name = pU, EU.parent = aU, this.onClonedObservable.notifyObservers(EU), EU
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1908-L1909` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L804-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L804-L806) · [Before (L1908-L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1908-L1909)

```diff
-         toBase64(mm) {
-           return Buffer ? Buffer.from(mm).toString("base64") : window.btoa(unescape(encodeURIComponent(mm)))
+         getDirection(UU) {
+           const pU = HU.t.Zero();
+           return this.getDirectionToRef(UU, pU), pU
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1911-L1918` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L808-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L808-L809) · [Before (L1911-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1911-L1918)

```diff
-         toFileUrl(mm) {
-           let xm = this.memoizedFileURLs.get(mm);
-           if (xm) return xm;
-           if (nm) {
-             let xm = nm(mm).toString();
-             return this.memoizedFileURLs.set(mm, xm), xm
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1920-L1936` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L811-L812) · [Before (L1920-L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1920-L1936)

```diff
-         toUrl(mm) {
-           let xm = this.memoizedURLs.get(mm);
-           if (xm) return xm;
-           "\\" === Om && (mm = mm.replace(/\\/g, "/"));
-           let Qm = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(mm, Qm), Qm
-         }
-       }
-     }
- 
-     function hQ() {
-       if (px) return Bx;
-       px = 1;
-       let mm = TQ();
-       class xm extends mm {
-         constructor(mm) {
- ... (1 more removed lines; see GitHub link above)
+         getDirectionToRef(UU, pU) {
+           HU.t.TransformNormalToRef(UU, this.getWorldMatrix(), pU)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1941-L1954` → after: `L1119-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1119-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1119-L1121) · [Before (L1941-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1941-L1954)

```diff
- 
-     function UQ() {
-       if (Mx) return lx;
-       Mx = 1;
-       let mm, xm, Qm, am, {
-           isClean: Xm,
-           my: Om
-         } = kQ(),
-         nm = rQ(),
-         gm = hQ(),
-         Ym = TQ();
- 
-       function cm(mm) {
-         return mm.map((mm => (mm.nodes && (mm.nodes = cm(mm.nodes)), delete mm.source, mm)))
+     class DU {
+       constructor(UU, pU) {
+         this.inputMap = [], this.handlers = UU, this._createDefaultEntries = pU, this.resetInputMap()
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1956-L1959` → after: `L1123-L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1123-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1123-L1126) · [Before (L1956-L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1956-L1959)

```diff
- 
-       function Km(mm) {
-         if (mm[Xm] = !1, mm.proxyOf.nodes)
-           for (let xm of mm.proxyOf.nodes) Km(xm)
+       resolveInteraction(UU, pU) {
+         for (const aU of this.inputMap)
+           if (aU.source === UU && this._entryMatches(aU, pU)) return aU;
+         return null
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1961-L2056` → after: `L1128-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1128-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1128-L1135) · [Before (L1961-L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L1961-L2056)

```diff
-       class ym extends Ym {
-         append() {
-           for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-           for (let am of xm) {
-             let mm = this.normalize(am, this.last);
-             for (let xm of mm) this.proxyOf.nodes.push(xm)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(mm) {
-           if (super.cleanRaws(mm), this.nodes)
-             for (let xm of this.nodes) xm.cleanRaws(mm)
-         }
-         each(mm) {
-           if (!this.proxyOf.nodes) return;
-           let xm, Qm, am = this.getIterator();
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

#### 115. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2058-L2062` → after: `L1137-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1137-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1137-L1143) · [Before (L2058-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2058-L2062)

```diff
-         removeChild(mm) {
-           let xm;
-           mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
-           for (let Qm in this.indexes) xm = this.indexes[Qm], xm >= mm && (this.indexes[Qm] = xm - 1);
-           return this.markDirty(), this
+       }
+       getEntries(UU, pU, aU) {
+         const EU = [],
+           cU = this.inputMap;
+         for (let XU = 0; XU < cU.length; XU++) {
+           const dU = cU[XU];
+           dU.source === UU && dU.interaction === pU && this._entryConditionsMatch(dU, aU) && EU.push(dU)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2064-L2067` → after: `L1145-L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1145-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1145-L1174) · [Before (L2064-L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2064-L2067)

```diff
-         replaceValues(mm, xm, Qm) {
-           return Qm || (Qm = xm, xm = {}), this.walkDecls((am => {
-             xm.props && !xm.props.includes(am.prop) || xm.fast && !am.value.includes(xm.fast) || (am.value = am.value.replace(mm, Qm))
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

#### 117. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2069-L2070` → after: `L1176-L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1176-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1176-L1183) · [Before (L2069-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2069-L2070)

```diff
-         some(mm) {
-           return this.nodes.some(mm)
+         return !0
+       }
+       setInteractions(UU, pU, aU) {
+         let EU = 0;
+         const cU = this.inputMap;
+         for (let XU = 0; XU < cU.length; XU++) {
+           const dU = cU[XU];
+           dU.source === UU && this._entryMatches(dU, pU) && (dU.interaction = aU, EU++)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2072-L2078` → after: `L1185-L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1185-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1185-L1211) · [Before (L2072-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2072-L2078)

```diff
-         walk(mm) {
-           return this.each(((xm, Qm) => {
-             let am;
-             try {
-               am = mm(xm, Qm)
-             } catch (Xm) {
-               throw xm.addToError(Xm)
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

#### 119. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2080-L2119` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1213) · [Before (L2080-L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2080-L2119)

```diff
-             return !1 !== am && xm.walk && (am = xm.walk(mm)), am
-           }))
-         }
-         walkAtRules(mm, xm) {
-           return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
-             if ("atrule" === Qm.type && mm.test(Qm.name)) return xm(Qm, am)
-           })) : this.walk(((Qm, am) => {
-             if ("atrule" === Qm.type && Qm.name === mm) return xm(Qm, am)
-           })) : (xm = mm, this.walk(((mm, Qm) => {
-             if ("atrule" === mm.type) return xm(mm, Qm)
-           })))
-         }
-         walkComments(mm) {
-           return this.walk(((xm, Qm) => {
-             if ("comment" === xm.type) return mm(xm, Qm)
-           }))
- ... (24 more removed lines; see GitHub link above)
+             return !("modifiers" in pU) || this._entryModifiersMatch(UU.modifiers, pU.modifiers)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2122-L2151` → after: `L1216-L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1216-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1216-L1218) · [Before (L2122-L2151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2122-L2151)

```diff
-       return ym.registerParse = xm => {
-         mm = xm
-       }, ym.registerRule = mm => {
-         xm = mm
-       }, ym.registerAtRule = mm => {
-         Qm = mm
-       }, ym.registerRoot = mm => {
-         am = mm
-       }, lx = ym, ym.default = ym, ym.rebuild = mm => {
-         "atrule" === mm.type ? Object.setPrototypeOf(mm, Qm.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, xm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, nm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, gm.prototype) : "root" === mm.t … [truncated]
-           ym.rebuild(mm)
-         }))
-       }, lx
-     }
- 
-     function NQ() {
- ... (14 more removed lines; see GitHub link above)
+       _entrySpecificity(UU) {
+         let pU = 0;
+         return "button" in UU && void 0 !== UU.button && pU++, "key" in UU && void 0 !== UU.key && pU++, "touchCount" in UU && void 0 !== UU.touchCount && pU++, "modifiers" in UU && UU.modifiers && pU++, pU
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2153-L2165` → after: `L1220-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1220-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1220-L1225) · [Before (L2153-L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2153-L2165)

```diff
-       return am.registerLazyResult = xm => {
-         mm = xm
-       }, am.registerProcessor = mm => {
-         xm = mm
-       }, ix = am, am.default = am, ix
-     }
- 
-     function wQ() {
-       if (qx) return jx;
-       qx = 1;
-       let mm = {};
-       return jx = function(xm) {
-         mm[xm] || (mm[xm] = !0, "undefined" !== typeof console && console.warn && console.warn(xm))
+       _matchModifiers(UU, pU) {
+         return !UU || (void 0 === UU.ctrl || UU.ctrl === (pU?.ctrl ?? !1)) && ((void 0 === UU.shift || UU.shift === (pU?.shift ?? !1)) && (void 0 === UU.alt || UU.alt === (pU?.alt ?? !1)))
+       }
+       _entryModifiersMatch(UU, pU) {
+         if (!pU) return !UU;
+         return void 0 !== pU.ctrl || void 0 !== pU.shift || void 0 !== pU.alt ? (void 0 === pU.ctrl || UU?.ctrl === pU.ctrl) && ((void 0 === pU.shift || UU?.shift === pU.shift) && (void 0 === pU.alt || UU?.alt === pU.alt)) : !UU || void 0 === UU.ctrl && void 0 === UU.shift && voi … [truncated]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2168-L2177` → after: `L1228-L1235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1228-L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1228-L1235) · [Before (L2168-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2168-L2177)

```diff
- 
-     function IQ() {
-       if (Lx) return zx;
-       Lx = 1;
-       class mm {
-         constructor(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = mm, xm.node && xm.node.source) {
-             let mm = xm.node.rangeBy(xm);
-             this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
+     class vU extends hU {
+       constructor(UU, pU, aU) {
+         super(UU, pU, aU), this.input = new DU({
+           translate: (UU, pU, aU) => {
+             this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += pU, this.panAccumulatedPixels.z += aU
+           },
+           rotate: (UU, pU) => {
+             this.rotationAccumulatedPixels.x += UU, this.rotationAccumulatedPixels.y += pU
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2179-L2187` → after: `L1237-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1237-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1237-L1255) · [Before (L2179-L2187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2179-L2187)

```diff
-           for (let Qm in xm) this[Qm] = xm[Qm]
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

#### 124. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2191-L2198` → after: `L1258-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1258-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1258-L1273) · [Before (L2191-L2198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2191-L2198)

```diff
- 
-     function EQ() {
-       if (Rx) return Cx;
-       Rx = 1;
-       let mm = IQ();
-       class xm {
-         constructor(mm, xm, Qm) {
-           this.processor = mm, this.messages = [], this.root = xm, this.opts = Qm, this.css = void 0, this.map = void 0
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

#### 125. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2200-L2201` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1275-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1275-L1276) · [Before (L2200-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         set inertia(UU) {
+           this._targetInertia = UU, this.movement && (this.movement.panInertia = UU, this.movement.rotationInertia = UU)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2203-L2207` → after: `L1278-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1278-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1278-L1357) · [Before (L2203-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2203-L2207)

```diff
-         warn(xm) {
-           let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Qm.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Qm.plugin = this.lastPlugin.postcssPlugin);
-           let am = new mm(xm, Qm);
-           return this.messages.push(am), am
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

#### 127. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2209-L2210` → after: `L1359-L1360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1359-L1360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1359-L1360) · [Before (L2209-L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((mm => "warning" === mm.type))
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : XU.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2212-L2213` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1362-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1362-L1363) · [Before (L2212-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return XU.t.TransformNormalToRef(XU.t.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2215-L2225` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1365-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1365-L1366) · [Before (L2215-L2225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2215-L2225)

```diff
-       }
-       return Cx = xm, xm.default = xm, Cx
-     }
- 
-     function BQ() {
-       if (QQ) return xQ;
-       QQ = 1;
-       let mm = UQ();
-       class xm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "atrule"
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2227-L2228` → after: `L1368-L1372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1368-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1368-L1372) · [Before (L2227-L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2227-L2228)

```diff
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         _computeViewMatrix(UU, pU, aU) {
+           if (this.CpU().useRightHandedSystem ? XU.e.LookAtRHToRef(UU, pU, aU, this._viewMatrix) : XU.e.LookAtLHToRef(UU, pU, aU, this._viewMatrix), this.parent) {
+             const UU = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(UU, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2230-L2231` → after: `L1374-L1379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1374-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1374-L1379) · [Before (L2230-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2230-L2231)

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

#### 132. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2234-L2255` → after: `L1477-L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1477-L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1477-L1484) · [Before (L2234-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2234-L2255)

```diff
-       return xQ = xm, xm.default = xm, mm.registerAtRule(xm), xQ
-     }
- 
-     function pQ() {
-       if (XQ) return aQ;
-       XQ = 1;
-       let mm, xm, Qm = UQ();
-       class am extends Qm {
-         constructor(mm) {
-           super(mm), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(mm, xm, Qm) {
-           let am = super.normalize(mm);
-           if (xm)
-             if ("prepend" === Qm) this.nodes.length > 1 ? xm.raws.before = this.nodes[1].raws.before : delete xm.raws.before;
-             else if (this.first !== xm)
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

#### 133. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2257-L2259` → after: `L1486-L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1486-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1486-L1490) · [Before (L2257-L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2257-L2259)

```diff
-         toResult() {
-           let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new mm(new xm, this, Qm).stringify()
+       }
+       removeByType(UU) {
+         for (const pU in this.attached) {
+           const aU = this.attached[pU];
+           aU.getClassName() === UU && (aU.detachControl(), aU.camera = null, delete this.attached[pU], this.rebuildInputCheck())
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2262-L2284` → after: `L1493-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1493-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1493-L1496) · [Before (L2262-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2262-L2284)

```diff
-       return am.registerLazyResult = xm => {
-         mm = xm
-       }, am.registerProcessor = mm => {
-         xm = mm
-       }, aQ = am, am.default = am, Qm.registerRoot(am), aQ
-     }
- 
-     function lQ() {
-       if (nQ) return OQ;
-       nQ = 1;
-       let mm = {
-         comma: xm => mm.split(xm, [","], !0),
-         space: xm => mm.split(xm, [" ", "\n", "\t"]),
-         split(mm, xm, Qm) {
-           let am = [],
-             Xm = "",
- ... (7 more removed lines; see GitHub link above)
+       _addCheckInputs(UU) {
+         const pU = this.checkInputs;
+         return () => {
+           pU(), UU()
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2286-L2297` → after: `L1498-L1506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1498-L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1498-L1506) · [Before (L2286-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2286-L2297)

```diff
-       };
-       return OQ = mm, mm.default = mm, OQ
-     }
- 
-     function MQ() {
-       if (YQ) return gQ;
-       YQ = 1;
-       let mm = UQ(),
-         xm = lQ();
-       class Qm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "rule", this.nodes || (this.nodes = [])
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

#### 136. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2299-L2300` → after: `L1508-L1518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1508-L1518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1508-L1518) · [Before (L2299-L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2299-L2300)

```diff
-         get selectors() {
-           return xm.comma(this.selector)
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

#### 137. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2302-L2305` → after: `L1520-L1529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1520-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1520-L1529) · [Before (L2302-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2302-L2305)

```diff
-         set selectors(mm) {
-           let xm = this.selector ? this.selector.match(/,\s*/) : null,
-             Qm = xm ? xm[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = mm.join(Qm)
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

#### 138. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2308-L2436` → after: `L1533-L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1533-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1533-L1542) · [Before (L2308-L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2308-L2436)

```diff
-       return gQ = Qm, Qm.default = Qm, mm.registerRule(Qm), gQ
-     }
- 
-     function iQ() {
-       if (cQ) return vQ;
-       cQ = 1;
-       let mm = rQ(),
-         xm = function() {
-           if (mQ) return Hx;
-           mQ = 1;
-           const mm = "'".charCodeAt(0),
-             xm = '"'.charCodeAt(0),
-             Qm = "\\".charCodeAt(0),
-             am = "/".charCodeAt(0),
-             Xm = "\n".charCodeAt(0),
-             Om = " ".charCodeAt(0),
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

#### 139. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2438-L2455` → after: `L1544-L1550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1544-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1544-L1550) · [Before (L2438-L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2438-L2455)

```diff
-           }, Hx
-         }(),
-         Qm = hQ(),
-         am = BQ(),
-         Xm = pQ(),
-         Om = MQ();
-       const nm = {
-         empty: !0,
-         space: !0
-       };
-       return vQ = class {
-         constructor(mm) {
-           this.input = mm, this.root = new Xm, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
-             input: mm,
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

#### 140. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2458-L2479` → after: `L1553-L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1553-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1553-L1593) · [Before (L2458-L2479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2458-L2479)

```diff
-         }
-         atrule(mm) {
-           let xm, Qm, Xm, Om = new am;
-           Om.name = mm[1].slice(1), "" === Om.name && this.unnamedAtrule(Om, mm), this.init(Om, mm[2]);
-           let nm = !1,
-             gm = !1,
-             Ym = [],
-             cm = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (xm = (mm = this.tokenizer.nextToken())[0], "(" === xm || "[" === xm ? cm.push("(" === xm ? ")" : "]") : "{" === xm && cm.length > 0 ? cm.push("}") : xm === cm[cm.length - 1] && cm.pop(), 0 === cm.length) {
-               if (";" === xm) {
-                 Om.source.end = this.gJ(mm[2]), Om.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === xm) {
-                 gm = !0;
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

#### 141. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2481-L2488` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1595-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1595-L1597) · [Before (L2481-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2481-L2488)

```diff
-                 this.end(mm);
-                 break
-               }
-               Ym.push(mm)
-             } else Ym.push(mm);
-             if (this.tokenizer.endOfFile()) {
-               nm = !0;
-               break
+               } else if (-1 !== this.keysUp.indexOf(aU.keyCode) || -1 !== this.keysDown.indexOf(aU.keyCode) || -1 !== this.keysLeft.indexOf(aU.keyCode) || -1 !== this.keysRight.indexOf(aU.keyCode) || -1 !== this.keysUpward.indexOf(aU.keyCode) || -1 !== this.keysDownward.indexOf(a … [truncated]
+               const pU = this._keys.indexOf(aU.keyCode);
+               pU >= 0 && this._keys.splice(pU, 1), UU || aU.preventDefault()
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2490-L2498` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1599) · [Before (L2490-L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2490-L2498)

```diff
-           }
-           Om.raws.between = this.spacesAndCommentsFromEnd(Ym), Ym.length ? (Om.raws.afterName = this.spacesAndCommentsFromStart(Ym), this.raw(Om, "params", Ym), nm && (mm = Ym[Ym.length - 1], Om.source.end = this.gJ(mm[3] || mm[2]), Om.source.end.offset++, this.spaces = Om.raws.b … [truncated]
-         }
-         checkMissedSemicolon(mm) {
-           let xm = this.colon(mm);
-           if (!1 === xm) return;
-           let Qm, am = 0;
-           for (let Xm = xm - 1; Xm >= 0 && (Qm = mm[Xm], "space" === Qm[0] || (am += 1, 2 !== am)); Xm--);
-           throw this.input.error("Missed semicolon", "word" === Qm[0] ? Qm[3] + 1 : Qm[2])
+           })))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2500-L2508` → after: `L1601-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1601-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1601-L1617) · [Before (L2500-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2500-L2508)

```diff
-         colon(mm) {
-           let xm, Qm, am, Xm = 0;
-           for (let [Om, nm] of mm.entries()) {
-             if (xm = nm, Qm = xm[0], "(" === Qm && (Xm += 1), ")" === Qm && (Xm -= 1), 0 === Xm && ":" === Qm) {
-               if (am) {
-                 if ("word" === am[0] && "progid" === am[1]) continue;
-                 return Om
-               }
-               this.doubleColon(xm)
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

#### 144. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2514-L2547` → after: `L1621-L1645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1621-L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1621-L1645) · [Before (L2514-L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2514-L2547)

```diff
-         comment(mm) {
-           let xm = new Qm;
-           this.init(xm, mm[2]), xm.source.end = this.gJ(mm[3] || mm[2]), xm.source.end.offset++;
-           let am = mm[1].slice(2, -2);
-           if (/^\s*$/.test(am)) xm.text = "", xm.raws.left = am, xm.raws.right = "";
-           else {
-             let mm = am.match(/^(\s*)([^]*\S)(\s*)$/);
-             xm.text = mm[2], xm.raws.left = mm[1], xm.raws.right = mm[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = xm(this.input)
-         }
-         decl(xm, Qm) {
-           let am = new mm;
-           this.init(am, xm[0][2]);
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

#### 145. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2549-L2560` → after: `L1647-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1647-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1647-L1658) · [Before (L2549-L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2549-L2560)

```diff
-             "word" === Xm[0] && /\w/.test(Xm[1]) && this.unknownWord([Xm]), am.raws.between += Xm[1]
-           }
-           "_" !== am.prop[0] && "*" !== am.prop[0] || (am.raws.before += am.prop[0], am.prop = am.prop.slice(1));
-           let nm, gm = [];
-           for (; xm.length && (nm = xm[0][0], "space" === nm || "comment" === nm);) gm.push(xm.shift());
-           this.precheckMissedSemicolon(xm);
-           for (let mm = xm.length - 1; mm >= 0; mm--) {
-             if (Xm = xm[mm], "!important" === Xm[1].toLowerCase()) {
-               am.important = !0;
-               let Qm = this.stringFrom(xm, mm);
-               Qm = this.spacesFromEnd(xm) + Qm, " !important" !== Qm && (am.raws.important = Qm);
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

#### 146. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2562-L2570` → after: `L1660-L1671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1660-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1660-L1671) · [Before (L2562-L2570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2562-L2570)

```diff
-             if ("important" === Xm[1].toLowerCase()) {
-               let Qm = xm.slice(0),
-                 Xm = "";
-               for (let xm = mm; xm > 0; xm--) {
-                 let mm = Qm[xm][0];
-                 if (0 === Xm.trim().indexOf("!") && "space" !== mm) break;
-                 Xm = Qm.pop()[1] + Xm
-               }
-               0 === Xm.trim().indexOf("!") && (am.important = !0, am.raws.important = Xm, xm = Qm)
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

#### 147. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2572-L2597` → after: `L1673-L1803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1673-L1803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1673-L1803) · [Before (L2572-L2597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2572-L2597)

```diff
-             if ("space" !== Xm[0] && "comment" !== Xm[0]) break
-           }
-           xm.some((mm => "space" !== mm[0] && "comment" !== mm[0])) && (am.raws.between += gm.map((mm => mm[1])).join(""), gm = []), this.raw(am, "value", gm.concat(xm), Qm), am.value.includes(":") && !Qm && this.checkMissedSemicolon(xm)
-         }
-         doubleColon(mm) {
-           throw this.input.error("Double colon", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + mm[1].length
-           })
-         }
-         emptyRule(mm) {
-           let xm = new Om;
-           this.init(xm, mm[2]), xm.selector = "", xm.raws.between = "", this.current = xm
-         }
-         end(mm) {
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

#### 148. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2599-L2604` → after: `L1805-L1863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1805-L1863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1805-L1863) · [Before (L2599-L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2599-L2604)

```diff
-         gJ(mm) {
-           let xm = this.input.fromOffset(mm);
-           return {
-             column: xm.col,
-             line: xm.line,
-             offset: mm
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

#### 149. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2607-L2643` → after: `L2008-L2009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2008-L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2008-L2009) · [Before (L2607-L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2607-L2643)

```diff
-         init(mm, xm) {
-           this.current.push(mm), mm.source = {
-             input: this.input,
-             start: this.gJ(xm)
-           }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
-         }
-         other(mm) {
-           let xm = !1,
-             Qm = null,
-             am = !1,
-             Xm = null,
-             Om = [],
-             nm = mm[1].startsWith("--"),
-             gm = [],
-             Ym = mm;
-           for (; Ym;) {
- ... (21 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2645-L2669` → after: `L2011-L2012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2011-L2012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2011-L2012) · [Before (L2645-L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2645-L2669)

```diff
-         parse() {
-           let mm;
-           for (; !this.tokenizer.endOfFile();) switch (mm = this.tokenizer.nextToken(), mm[0]) {
-             case "space":
-               this.spaces += mm[1];
-               break;
-             case ";":
-               this.freeSemicolon(mm);
-               break;
-             case "}":
-               this.end(mm);
-               break;
-             case "comment":
-               this.comment(mm);
-               break;
-             case "at-word":
- ... (9 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(UU) {
+           null === UU && this._wheelXAction !== PU.MoveRelative || (this._wheelXAction = PU.MoveRelative, this._wheelXActionCoordinate = UU)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2671-L2684` → after: `L2014-L2015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2014-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2014-L2015) · [Before (L2671-L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2671-L2684)

```diff
-         precheckMissedSemicolon() {}
-         raw(mm, xm, Qm, am) {
-           let Xm, Om, gm, Ym, cm = Qm.length,
-             Km = "",
-             ym = !0;
-           for (let em = 0; em < cm; em += 1) Xm = Qm[em], Om = Xm[0], "space" !== Om || em !== cm - 1 || am ? "comment" === Om ? (Ym = Qm[em - 1] ? Qm[em - 1][0] : "empty", gm = Qm[em + 1] ? Qm[em + 1][0] : "empty", nm[Ym] || nm[gm] || "," === Km.slice(-1) ? ym = !1 : Km += Xm[1] … [truncated]
-           if (!ym) {
-             let am = Qm.reduce(((mm, xm) => mm + xm[1]), "");
-             mm.raws[xm] = {
-               raw: am,
-               value: Km
-             }
-           }
-           mm[xm] = Km
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== PU.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2686-L2689` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2017-L2018) · [Before (L2686-L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2686-L2689)

```diff
-         rule(mm) {
-           mm.pop();
-           let xm = new Om;
-           this.init(xm, mm[0][2]), xm.raws.between = this.spacesAndCommentsFromEnd(mm), this.raw(xm, "selector", mm), this.current = xm
+         set wheelYMoveRelative(UU) {
+           null === UU && this._wheelYAction !== PU.MoveRelative || (this._wheelYAction = PU.MoveRelative, this._wheelYActionCoordinate = UU)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2691-L2694` → after: `L2020-L2021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2020-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2020-L2021) · [Before (L2691-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm || "comment" === xm);) Qm = mm.pop()[1] + Qm;
-           return Qm
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== PU.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2696-L2699` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2023-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2023-L2024) · [Before (L2696-L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2696-L2699)

```diff
-         spacesAndCommentsFromStart(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[0][0], "space" === xm || "comment" === xm);) Qm += mm.shift()[1];
-           return Qm
+         set wheelZMoveRelative(UU) {
+           null === UU && this._wheelZAction !== PU.MoveRelative || (this._wheelZAction = PU.MoveRelative, this._wheelZActionCoordinate = UU)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2701-L2704` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2026-L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2026-L2027) · [Before (L2701-L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2701-L2704)

```diff
-         spacesFromEnd(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm);) Qm = mm.pop()[1] + Qm;
-           return Qm
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== PU.MoveRelative ? null : this._wheelZActionCoordinate
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2706-L2720` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2029-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2029-L2030) · [Before (L2706-L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2706-L2720)

```diff
-         stringFrom(mm, xm) {
-           let Qm = "";
-           for (let am = xm; am < mm.length; am++) Qm += mm[am][1];
-           return mm.splice(xm, mm.length - xm), Qm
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
+         set wheelXRotateRelative(UU) {
+           null === UU && this._wheelXAction !== PU.RotateRelative || (this._wheelXAction = PU.RotateRelative, this._wheelXActionCoordinate = UU)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2722-L2727` → after: `L2032-L2033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2032-L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2032-L2033) · [Before (L2722-L2727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2722-L2727)

```diff
-         unexpectedClose(mm) {
-           throw this.input.error("Unexpected }", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + 1
-           })
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== PU.RotateRelative ? null : this._wheelXActionCoordinate
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2729-L2734` → after: `L2035-L2036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2035-L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2035-L2036) · [Before (L2729-L2734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2729-L2734)

```diff
-         unknownWord(mm) {
-           throw this.input.error("Unknown word", {
-             offset: mm[0][2]
-           }, {
-             offset: mm[0][2] + mm[0][1].length
-           })
+         set wheelYRotateRelative(UU) {
+           null === UU && this._wheelYAction !== PU.RotateRelative || (this._wheelYAction = PU.RotateRelative, this._wheelYActionCoordinate = UU)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2736-L2741` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2038-L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2038-L2039) · [Before (L2736-L2741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2736-L2741)

```diff
-         unnamedAtrule(mm, xm) {
-           throw this.input.error("At-rule without name", {
-             offset: xm[2]
-           }, {
-             offset: xm[2] + xm[1].length
-           })
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== PU.RotateRelative ? null : this._wheelYActionCoordinate
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2743-L2759` → after: `L2041-L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2041-L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2041-L2042) · [Before (L2743-L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2743-L2759)

```diff
-       }
-     }
- 
-     function WQ() {
-       if (yQ) return KQ;
-       yQ = 1;
-       let mm = UQ(),
-         xm = iQ(),
-         Qm = GQ();
- 
-       function am(mm, am) {
-         let Xm = new Qm(mm, am),
-           Om = new xm(Xm);
-         try {
-           Om.parse()
-         } catch (nm) {
- ... (1 more removed lines; see GitHub link above)
+         set wheelZRotateRelative(UU) {
+           null === UU && this._wheelZAction !== PU.RotateRelative || (this._wheelZAction = PU.RotateRelative, this._wheelZActionCoordinate = UU)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2761-L2823` → after: `L2044-L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2044-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2044-L2045) · [Before (L2761-L2823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2761-L2823)

```diff
-         return Om.root
-       }
-       return KQ = am, am.default = am, mm.registerParse(am), KQ
-     }
- 
-     function jQ() {
-       if (FQ) return eQ;
-       FQ = 1;
-       let {
-         isClean: mm,
-         my: xm
-       } = kQ(), Qm = fQ(), am = SQ(), Xm = UQ(), Om = NQ(), nm = (wQ(), EQ()), gm = WQ(), Ym = pQ();
-       const cm = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (47 more removed lines; see GitHub link above)
+         get wheelZRotateRelative() {
+           return this._wheelZAction !== PU.RotateRelative ? null : this._wheelZActionCoordinate
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2825-L2861` → after: `L2047-L2048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2047-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2047-L2048) · [Before (L2825-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2825-L2861)

```diff
-       }
- 
-       function Vm(xm) {
-         return xm[mm] = !1, xm.nodes && xm.nodes.forEach((mm => Vm(mm))), xm
-       }
-       let Dm = {};
-       class um {
-         constructor(mm, Qm, am) {
-           let Om;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Qm || null === Qm || "root" !== Qm.type && "document" !== Qm.type)
-             if (Qm instanceof um || Qm instanceof nm) Om = Vm(Qm.root), Qm.map && ("undefined" === typeof am.map && (am.map = {}), am.map.inline || (am.map.inline = !1), am.map.prev = Qm.map);
-             else {
-               let mm = gm;
-               am.syntax && (mm = am.syntax.parse), am.parser && (mm = am.parser), mm.parse && (mm = mm.parse);
-               try {
-                 Om = mm(Qm, am)
- ... (21 more removed lines; see GitHub link above)
+         set wheelXMoveScene(UU) {
+           null === UU && this._wheelXAction !== PU.MoveScene || (this._wheelXAction = PU.MoveScene, this._wheelXActionCoordinate = UU)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2863-L2864` → after: `L2050-L2051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2050-L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2050-L2051) · [Before (L2863-L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2863-L2864)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
+         get wheelXMoveScene() {
+           return this._wheelXAction !== PU.MoveScene ? null : this._wheelXActionCoordinate
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2866-L2873` → after: `L2053-L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2053-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2053-L2054) · [Before (L2866-L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2866-L2873)

```diff
-         handleError(mm, xm) {
-           let Qm = this.result.lastPlugin;
-           try {
-             xm && xm.addToError(mm), this.error = mm, "CssSyntaxError" !== mm.name || mm.plugin ? Qm.postcssVersion : (mm.plugin = Qm.postcssPlugin, mm.setMessage())
-           } catch (am) {
-             console && console.error && console.error(am)
-           }
-           return mm
+         set wheelYMoveScene(UU) {
+           null === UU && this._wheelYAction !== PU.MoveScene || (this._wheelYAction = PU.MoveScene, this._wheelYActionCoordinate = UU)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2875-L2930` → after: `L2056-L2057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2056-L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2056-L2057) · [Before (L2875-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2875-L2930)

```diff
-         prepareVisitors() {
-           this.listeners = {};
-           let mm = (mm, xm, Qm) => {
-             this.listeners[xm] || (this.listeners[xm] = []), this.listeners[xm].push([mm, Qm])
-           };
-           for (let xm of this.plugins)
-             if ("object" === typeof xm)
-               for (let Qm in xm) {
-                 if (!Km[Qm] && /^[A-Z]/.test(Qm)) throw new Error(`Unknown event ${Qm} in ${xm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!ym[Qm])
-                   if ("object" === typeof xm[Qm])
-                     for (let am in xm[Qm]) mm(xm, "*" === am ? Qm : Qm + "-" + am.toLowerCase(), xm[Qm][am]);
-                   else "function" === typeof xm[Qm] && mm(xm, Qm, xm[Qm])
-               }
-           this.hasListener = Object.keys(this.listeners).length > 0
-         }
- ... (40 more removed lines; see GitHub link above)
+         get wheelYMoveScene() {
+           return this._wheelYAction !== PU.MoveScene ? null : this._wheelYActionCoordinate
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2932-L2945` → after: `L2059-L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2059-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2059-L2060) · [Before (L2932-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2932-L2945)

```diff
-         runOnRoot(mm) {
-           this.result.lastPlugin = mm;
-           try {
-             if ("object" === typeof mm && mm.Once) {
-               if ("document" === this.result.root.type) {
-                 let xm = this.result.root.nodes.map((xm => mm.Once(xm, this.helpers)));
-                 return em(xm[0]) ? Promise.all(xm) : xm
-               }
-               return mm.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof mm) return mm(this.result.root, this.result)
-           } catch (xm) {
-             throw this.handleError(xm)
-           }
+         set wheelZMoveScene(UU) {
+           null === UU && this._wheelZAction !== PU.MoveScene || (this._wheelZAction = PU.MoveScene, this._wheelZActionCoordinate = UU)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2947-L2975` → after: `L2062-L2063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2062-L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2062-L2063) · [Before (L2947-L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2947-L2975)

```diff
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let mm = this.result.opts,
-             xm = am;
-           mm.syntax && (xm = mm.syntax.stringify), mm.stringifier && (xm = mm.stringifier), xm.stringify && (xm = xm.stringify);
-           let Xm = new Qm(xm, this.result.root, this.result.opts).generate();
-           return this.result.css = Xm[0], this.result.map = Xm[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let mm of this.plugins) {
-             if (em(this.runOnRoot(mm))) throw this.getAsyncError()
- ... (13 more removed lines; see GitHub link above)
+         get wheelZMoveScene() {
+           return this._wheelZAction !== PU.MoveScene ? null : this._wheelZActionCoordinate
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2977-L2978` → after: `L2065-L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2065-L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2065-L2071) · [Before (L2977-L2978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2977-L2978)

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

#### 169. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2980-L2991` → after: `L2073-L2074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2073-L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2073-L2074) · [Before (L2980-L2991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2980-L2991)

```diff
-         visitSync(mm, xm) {
-           for (let [am, Xm] of mm) {
-             let mm;
-             this.result.lastPlugin = am;
-             try {
-               mm = Xm(xm, this.helpers)
-             } catch (Qm) {
-               throw this.handleError(Qm, xm.proxyOf)
-             }
-             if ("root" !== xm.type && "document" !== xm.type && !xm.parent) return !0;
-             if (em(mm)) throw this.getAsyncError()
-           }
+         _updateCamera() {
+           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2993-L3013` → after: `L2076-L2088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2076-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2076-L2088) · [Before (L2993-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L2993-L3013)

```diff
-         visitTick(xm) {
-           let Qm = xm[xm.length - 1],
-             {
-               node: am,
-               visitors: Xm
-             } = Qm;
-           if ("root" !== am.type && "document" !== am.type && !am.parent) return void xm.pop();
-           if (Xm.length > 0 && Qm.visitorIndex < Xm.length) {
-             let [mm, xm] = Xm[Qm.visitorIndex];
-             Qm.visitorIndex += 1, Qm.visitorIndex === Xm.length && (Qm.visitors = [], Qm.visitorIndex = 0), this.result.lastPlugin = mm;
-             try {
-               return xm(am.toProxy(), this.helpers)
-             } catch (nm) {
-               throw this.handleError(nm, am)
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

#### 171. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3015-L3019` → after: `L2090-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2090-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2090-L2098) · [Before (L3015-L3019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3015-L3019)

```diff
-           let Om = Qm.events;
-           for (; Qm.eventIndex < Om.length;) {
-             let xm = Om[Qm.eventIndex];
-             if (Qm.eventIndex += 1, 0 === xm) return void(am.nodes && am.nodes.length && (am[mm] = !0, Qm.iterator = am.getIterator()));
-             if (this.listeners[xm]) return void(Qm.visitors = this.listeners[xm])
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

#### 172. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3035-L3106` → after: `L2101-L2111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2101-L2111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2101-L2111) · [Before (L3035-L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3035-L3106)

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

#### 173. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3108-L3109` → after: `L2113-L2123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2113-L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2113-L2123) · [Before (L3108-L3109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3108-L3109)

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

#### 174. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3111-L3112` → after: `L2125-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2125-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2125-L2135) · [Before (L3111-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3111-L3112)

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

#### 175. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3114-L3115` → after: `L2137-L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2137-L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2137-L2147) · [Before (L3114-L3115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3114-L3115)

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

#### 176. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3117-L3118` → after: `L2149-L2159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2149-L2159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2149-L2159) · [Before (L3117-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3117-L3118)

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

#### 177. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3120-L3121` → after: `L2161-L2171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2161-L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2161-L2171) · [Before (L3120-L3121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3120-L3121)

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

#### 178. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3123-L3124` → after: `L2173-L2183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2173-L2183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2173-L2183) · [Before (L3123-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3123-L3124)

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

#### 179. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3126-L3127` → after: `L2185-L2195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2185-L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2185-L2195) · [Before (L3126-L3127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3126-L3127)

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

#### 180. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3129-L3130` → after: `L2197-L2207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2197-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2197-L2207) · [Before (L3129-L3130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/342.js#L3129-L3130)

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
