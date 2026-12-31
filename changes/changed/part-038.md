# Changed — Bundle Modifications Report (Part 038 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `38 / 210` (**267** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 037](part-037.md) · [Part 039 →](part-039.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (547 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 205. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4208-L4210` → after: `L4021-L4022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4021-L4022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4021-L4022) · [Before (L4208-L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4208-L4210)

```diff
-       _reportDrawCall() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         this._drawCalls?.addCount(DD, !1)
+       _markAllCrossTabFeatureFlagChangesPending() {
+         Mh.forEach((UU => this._pendingCrossTabFeatureFlagChanges.set(UU, !0)))
```

#### 206. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4212-L4213` → after: `L4024-L4039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4024-L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4024-L4039) · [Before (L4212-L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4212-L4213)

```diff
-       getFps() {
-         return this._fps
+       _markLoadedCrossTabFeatureFlagChangesPending() {
+         if (this._splitStorageEligible) try {
+           const UU = nH._get(this._name),
+             pU = rh(UU);
+           this._slotWriteState(nh).storageValue = UU, Mh.forEach((UU => {
+             var aU;
+             const EU = this._splitStorage ? null === (aU = Ys(UU)) || void 0 === aU ? void 0 : aU.storageGroup : void 0,
+               cU = EU ? nH._get(this._groupEntryName(EU)) : null;
+             if (EU) {
+               const UU = this._slotWriteState(EU);
+               UU.storageValue = cU, UU.persisted = !Pa(cU)
+             }
+             const XU = EU && !Pa(cU) ? rh(cU) : pU;
+             UU in this.props ? this._markPendingCrossTabFeatureFlagChanges(UU, XU[UU], this.props[UU]) : UU in XU && this._setCrossTabFeatureFlagChangesPending(UU, !0)
+           }))
+         } catch (EU) {}
```

#### 207. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4215-L4216` → after: `L4041-L4054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4041-L4054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4041-L4054) · [Before (L4215-L4216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4215-L4216)

```diff
-       getDeltaTime() {
-         return this._deltaTime
+       _mergePendingCrossTabFeatureFlagChanges(UU, pU) {
+         const aU = this._pendingCrossTabFeatureFlagChanges.get(UU);
+         if (!aU) return pU;
+         if (!0 === aU) return this.props[UU];
+         if ("$active_feature_flags" === UU) {
+           const EU = new Set(Ta(pU) ? pU : []),
+             cU = new Set(Ta(this.props[UU]) ? this.props[UU] : []);
+           return aU.forEach((UU => cU.has(UU) ? EU.add(UU) : EU.delete(UU))), Array.from(EU)
+         }
+         const EU = Wa(pU) ? rc({}, pU) : {},
+           cU = Wa(this.props[UU]) ? this.props[UU] : {};
+         return aU.forEach((UU => {
+           UU in cU ? EU[UU] = cU[UU] : delete EU[UU]
+         })), EU
```

#### 208. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4218-L4219` → after: `L4056-L4091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4056-L4091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4056-L4091) · [Before (L4218-L4219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4218-L4219)

```diff
-       isDeterministicLockStep() {
-         return this._deterministicLockstep
+       _markPendingCrossTabFeatureFlagChanges(UU, pU, aU) {
+         if (!Kh(UU)) return;
+         const EU = this._pendingCrossTabFeatureFlagChanges.get(UU);
+         if (!0 === EU) return;
+         let cU = pU;
+         if (this._splitStorageEligible) try {
+           var XU;
+           const pU = this._splitStorage ? null === (XU = Ys(UU)) || void 0 === XU ? void 0 : XU.storageGroup : void 0,
+             aU = pU ? this._groupEntryName(pU) : this._name;
+           cU = rh(nH._get(aU))[UU]
+         } catch (UU) {}
+         const dU = new Set(EU || []);
+         if ("$active_feature_flags" === UU) {
+           if (!la(pU) && !Ta(pU) || !la(cU) && !Ta(cU) || !Ta(aU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
+           const EU = new Set(pU || []),
+             XU = new Set(cU || []),
+ ... (20 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4221-L4222` → after: `L4093-L4109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4093-L4109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4093-L4109) · [Before (L4221-L4222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4221-L4222)

```diff
-       getLockstepMaxSteps() {
-         return this._lockstepMaxSteps
+       _saveDebounceMs() {
+         var UU;
+         const pU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
+         return Za(pU) && pU > 0 ? pU : 0
+       }
+       _rememberCurrentCookieProperties(UU) {
+         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
+           if (UU) try {
+             const pU = rH(UU, this._config.cookie_persisted_properties || []),
+               aU = fH(pU, this._config.cookie_persisted_properties || []),
+               EU = JSON.stringify(pU) + "|" + JSON.stringify(aU),
+               cU = vH._get(this._name) || void 0;
+             cU && qH(this._name, cU) === EU && (this._lastSeenCookiePropertiesFingerprint = EU, this._lastSeenMainCookieValue = cU)
+           } catch (UU) {} else try {
+             const UU = vH._get(this._name) || void 0;
+             this._lastSeenCookiePropertiesFingerprint = UU ? qH(this._name, UU) : void 0, this._lastSeenMainCookieValue = UU
+ ... (1 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4224-L4225` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4111-L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4111-L4112) · [Before (L4224-L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4224-L4225)

```diff
-       getTimeStep() {
-         return 1e3 * this._timeStep
+       syncCookieProperties() {
+         return this._syncCookieProperties(this._config)
```

#### 211. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4227-L4228` → after: `L4114-L4162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4114-L4162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4114-L4162) · [Before (L4227-L4228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4227-L4228)

```diff
-       _createImageBitmapFromSource(DD, ED) {
-         throw new Error("createImageBitmapFromSource is not implemented")
+       _syncCookieProperties(UU) {
+         let pU, aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._disabled && !aU || this._cookieSyncSuppressed || !UU.cookieWinsOnConflict || "localstorage+cookie" !== UU.persistence.toLowerCase()) return !1;
+         try {
+           pU = vH._get(this._name) || void 0
+         } catch (UU) {}
+         if (!pU || pU === this._lastSeenMainCookieValue) return !1;
+         const EU = qH(this._name, pU);
+         let cU;
+         try {
+           cU = CH(JSON.parse(pU))
+         } catch (UU) {
+           return !1
+         }
+         if ((vH._get(this._name) || void 0) !== pU) return !1;
+         this._lastSeenCookiePropertiesFingerprint = EU, this._lastSeenMainCookieValue = pU;
+ ... (33 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4230-L4231` → after: `L4164-L4165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4164-L4165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4164-L4165) · [Before (L4230-L4231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4230-L4231)

```diff
-       createImageBitmap(DD, ED) {
-         return createImageBitmap(DD, ED)
+       _publishSuppressedCookieSnapshot() {
+         this._cookieSyncSuppressed && (la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[nh], this._writeNow(!0))
```

#### 213. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4233-L4234` → after: `L4167-L4173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4167-L4173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4167-L4173) · [Before (L4233-L4234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4233-L4234)

```diff
-       resizeImageBitmap(DD, ED, aD) {
-         throw new Error("resizeImageBitmap is not implemented")
+       _endCookieSyncSuppression() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._cookieSyncSuppressed) try {
+           UU ? this._publishSuppressedCookieSnapshot() : la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
+         } finally {
+           this._cookieSyncSuppressed = !1
+         }
```

#### 214. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4236-L4237` → after: `L4175-L4176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4175-L4176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4175-L4176) · [Before (L4236-L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4236-L4237)

```diff
-       getFontOffset(DD) {
-         throw new Error("getFontOffset is not implemented")
+       isDisabled() {
+         return !!this._disabled
```

#### 215. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4239-L4242` → after: `L4178-L4253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4178-L4253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4178-L4253) · [Before (L4239-L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4239-L4242)

```diff
-       static _CreateCanvas(DD, ED) {
-         if ("undefined" === typeof document) return new OffscreenCanvas(DD, ED);
-         const aD = document.createElement("canvas");
-         return aD.width = DD, aD.height = ED, aD
+       _buildStorage(UU) {
+         -1 === Dh.indexOf(UU.persistence.toLowerCase()) && (Sd.critical("Unknown persistence type " + UU.persistence + "; falling back to localStorage+cookie"), UU.persistence = "localStorage+cookie");
+         const pU = function() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+             pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
+           const EU = [...KH, ...UU];
+           return rc(rc({}, nH), {}, {
+             _parse(UU) {
+               try {
+                 let XU, dU = {};
+                 try {
+                   XU = vH._get(UU) || void 0, dU = XU ? CH(JSON.parse(XU)) : {}
+                 } catch (UU) {}
+                 const HU = JSON.parse(nH._get(UU) || "{}");
+                 let sU;
+ ... (60 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4244-L4245` → after: `L4255-L4256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4255-L4256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4255-L4256) · [Before (L4244-L4245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4244-L4245)

```diff
-       createCanvas(DD, ED) {
-         return eD._CreateCanvas(DD, ED)
+       _groupEntryName(UU) {
+         return `${this._name}__${UU}`
```

#### 217. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4247-L4249` → after: `L4258-L4259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4258-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4258-L4259) · [Before (L4247-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4247-L4249)

```diff
-       static _FileToolsLoadImage(DD, ED, aD, cD, mD, kD, TD) {
-         if (!jD.b.loadImage) throw (0, SD.m)("FileTools");
-         return jD.b.loadImage(DD, ED, aD, cD, mD, kD, TD)
+       _resolveSplitStorage(UU) {
+         return this._splitStorageEligible && !!UU.split_storage
```

#### 218. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4251-L4254` → after: `L4261-L4269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4261-L4269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4261-L4269) · [Before (L4251-L4254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4251-L4254)

```diff
-       _loadFile(DD, ED, aD, cD, mD, kD) {
-         const TD = (0, jD.h)(DD, ED, aD, cD, mD, kD);
-         return this._activeRequests.push(TD), TD.onCompleteObservable.add((() => {
-           const DD = this._activeRequests.indexOf(TD); - 1 !== DD && this._activeRequests.splice(DD, 1)
+       properties() {
+         const UU = {};
+         return Qd(this.props, ((pU, aU) => {
+           const EU = Ys(aU);
+           if (!EU || "event" === EU.exposure) {
+             var cU;
+             if (null == EU || null === (cU = EU.shouldSkipFromEventProperties) || void 0 === cU ? void 0 : cU.call(EU, pU)) return;
+             UU[aU] = pU
+           }
```

#### 219. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4257-L4277` → after: `L4272-L4310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4272-L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4272-L4310) · [Before (L4257-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4257-L4277)

```diff
-       static _FileToolsLoadFile(DD, ED, aD, cD, mD, kD) {
-         if (jD.b.loadFile) return jD.b.loadFile(DD, ED, aD, cD, mD, kD);
-         throw (0, SD.m)("FileTools")
-       }
-       dispose() {
-         for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null),  … [truncated]
-         for (; this.scenes.length;) this.scenes[0].dispose();
-         for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
-         this.releaseComputeEffects?.(), mD.c.ResetCache();
-         for (const ED of this._activeRequests) ED.abort();
-         this._boundRenderFunction = null, this.OED.notifyObservers(this), this.OED.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
-         const DD = kD.b.Instances.indexOf(this);
-         DD >= 0 && kD.b.Instances.splice(DD, 1), kD.b.Instances.length || (kD.b.OnEnginesDisposedObservable.notifyObservers(this), kD.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
-       }
-       static DefaultLoadingScreenFactory(DD) {
-         throw (0, SD.m)("LoadingScreen")
- ... (5 more removed lines; see GitHub link above)
+       load() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled && !UU) return;
+         const pU = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
+           aU = pU ? nH._parse(this._name) : null;
+         let EU = {};
+         if (pU) try {
+           EU = CH(vH._parse(this._name)), Qd(EU, ((UU, pU) => {
+             (la(UU) || Pa(UU) || "" === UU) && delete EU[pU]
+           }))
+         } catch (UU) {}
+         const cU = this.ZpU._parse(this._name);
+         if (cU && (this.props = td({}, cU)), this._splitStorage && this._loadGroupEntries(), pU && cU) {
+           var XU, dU;
+           const UU = null == aU ? void 0 : aU[qU],
+             pU = null !== (XU = null == aU ? void 0 : aU.$user_state) && void 0 !== XU ? XU : ep,
+ ... (23 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4280-L4304` → after: `L4314-L4319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4314-L4319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4314-L4319) · [Before (L4280-L4304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4280-L4304)

```diff
-       static GetCompatibleTextureLoader(DD, ED) {
-         return null
-       }
-     }
-     eD._RenderPassIdCounter = 0, eD._RescalePostProcessFactory = null, eD.CollisionsEpsilon = .001, eD.QueueNewFrame = VD
-   },
-   44066: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => MD
-     });
-     var cD = aD(44072),
-       mD = aD(44084),
-       kD = aD(44092),
-       TD = aD(44177);
-     class vD {
-       constructor() {
- ... (9 more removed lines; see GitHub link above)
+       _loadGroupEntries() {
+         for (const UU of zs) {
+           const pU = nH._parse(this._groupEntryName(UU));
+           if (pU && !qa(pU)) {
+             const aU = this._slotWriteState(UU);
+             aU.persisted = !0, this._mainCarriesGroupKey(UU) || (aU.fingerprint = this._entryFingerprint(pU, UU)), this._groupEntryIsStale(UU, pU) || td(this.props, pU)
```

#### 221. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4309-L4319` → after: `L4323-L4327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4323-L4327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4323-L4327) · [Before (L4309-L4319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4309-L4319)

```diff
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
-       }
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
-       }
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
-       }
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
+       _mainCarriesGroupKey(UU) {
+         return Object.keys(this.props).some((pU => {
+           var aU;
+           return (null === (aU = Ys(pU)) || void 0 === aU ? void 0 : aU.storageGroup) === UU
+         }))
```

#### 222. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4321-L4323` → after: `L4329-L4334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4329-L4334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4329-L4334) · [Before (L4321-L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4321-L4323)

```diff
-       get instantaneousFPS() {
-         const DD = this._rollingFrameTime.history(0);
-         return 0 === DD ? 0 : 1e3 / DD
+       _groupEntryIsStale(UU, pU) {
+         const aU = hh[UU];
+         if (!aU) return !1;
+         const EU = pU[aU],
+           cU = this.props[aU];
+         return Za(EU) && Za(cU) && cU > EU
```

#### 223. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4325-L4326` → after: `L4336-L4349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4336-L4349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4336-L4349) · [Before (L4325-L4326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4325-L4326)

```diff
-       get isSaturated() {
-         return this._rollingFrameTime.isSaturated()
+       refreshKey(UU) {
+         var pU;
+         if (this._disabled) return;
+         if (this._metaIdentifierChangePending.has(UU)) return;
+         const aU = this._splitStorage ? null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup : void 0,
+           EU = aU ? nH._parse(this._groupEntryName(aU)) : this.ZpU._parse(this._name);
+         if (EU && UU in EU) this._setProp(UU, EU[UU], !1);
+         else {
+           if (aU) {
+             const pU = this.ZpU._parse(this._name);
+             if (pU && UU in pU) return void this._setProp(UU, pU[UU], !1)
+           }
+           this._deleteProp(UU, !1)
+         }
```

#### 224. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4328-L4329` → after: `L4351-L4356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4351-L4356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4351-L4356) · [Before (L4328-L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4328-L4329)

```diff
-       enable() {
-         this._enabled = !0
+       save() {
+         if (this._disabled) return;
+         const UU = this._saveDebounceMs();
+         UU > 0 ? la(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), UU)) : this._writeNow()
```

#### 225. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4331-L4332` → after: `L4358-L4359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4358-L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4358-L4359) · [Before (L4331-L4332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4331-L4332)

```diff
-       disable() {
-         this._enabled = !1, this._lastFrameTimeMs = null
+       flush() {
+         la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
```

#### 226. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4334-L4335` → after: `L4361-L4397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4361-L4397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4361-L4397) · [Before (L4334-L4335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4334-L4335)

```diff
-       get isEnabled() {
-         return this._enabled
+       _writeNow() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !UU) return;
+         UU || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Vh.forEach((UU => this.refreshKey(UU))));
+         const pU = !UU && !this._storageMigrationInProgress;
+         pU || (this._crossTabFeatureFlagIdentityMismatch = !1);
+         const aU = !!pU && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
+         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Sd.warn("skipping persistence write because storage belongs to a different distinct ID"));
+         if (this._splitStorage) return this._writeNowSplit(), void(aU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())));
+         const EU = this._writeEntry(this.ZpU, this._name, this.props, nh);
+         "written" === EU && this._rememberCurrentCookieProperties(this.props), "failed" !== EU && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), aU && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
+       }
+       _writeNowSplit() {
+         const {
+           main: UU,
+           groups: pU
+ ... (21 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4337-L4338` → after: `L4399-L4412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4399-L4412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4399-L4412) · [Before (L4337-L4338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4337-L4338)

```diff
-       reset() {
-         this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
+       _partitionProps() {
+         const UU = {},
+           pU = {
+             flags: {},
+             surveys: {}
+           };
+         return Qd(this.props, ((aU, EU) => {
+           var cU;
+           const XU = null === (cU = Ys(EU)) || void 0 === cU ? void 0 : cU.storageGroup;
+           XU ? pU[XU][EU] = aU : UU[EU] = aU
+         })), {
+           main: UU,
+           groups: pU
+         }
```

#### 228. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4340-L4343` → after: `L4414-L4420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4414-L4420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4414-L4420) · [Before (L4340-L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4340-L4343)

```diff
-     }
-     class nD {
-       constructor(DD) {
-         this._samples = new Array(DD), this.reset()
+       _entryFingerprint(UU, pU) {
+         if (pU === nh) return JSON.stringify(UU) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const aU = {};
+         return Qd(UU, ((UU, pU) => {
+           var EU;
+           aU[pU] = (null === (EU = Ys(pU)) || void 0 === EU ? void 0 : EU.volatile) ? "__volatile__" : UU
+         })), JSON.stringify(aU)
```

#### 229. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4345` → after: `L4422-L4424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4422-L4424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4422-L4424) · [Before (L4345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4345)

```diff
-       add(DD) {
+       _writeEntry(UU, pU, aU, EU) {
+         const cU = this._slotWriteState(EU);
+         if (EU !== nh && !cU.kF && !la(cU.fingerprint)) return "skipped";
```

#### 230. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4347-L4351` → after: `L4426-L4431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4426-L4431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4426-L4431) · [Before (L4347-L4351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4347-L4351)

```diff
-         if (this.isSaturated()) {
-           const DD = this._samples[this._pos];
-           ED = DD - this.average, this.average -= ED / (this._sampleCount - 1), this._m2 -= ED * (DD - this.average)
-         } else this._sampleCount++;
-         ED = DD - this.average, this.average += ED / this._sampleCount, this._m2 += ED * (DD - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = DD, this._pos++, this._pos %= this._samples.length
+         try {
+           if (XU = this._entryFingerprint(aU, EU), XU === cU.fingerprint) return cU.kF = !1, "skipped"
+         } catch (UU) {
+           XU = void 0
+         }
+         return UU._set(pU, aU, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (cU.kF = !1, EU !== nh && (cU.persisted = !0), la(XU) || (cU.fingerprint = XU), this._splitStorageEligible && (cU.storageValue = nH._get(pU)), "written") : (this._config.d … [truncated]
```

#### 231. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4353-L4356` → after: `L4433-L4439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4433-L4439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4433-L4439) · [Before (L4353-L4356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4353-L4356)

```diff
-       history(DD) {
-         if (DD >= this._sampleCount || DD >= this._samples.length) return 0;
-         const ED = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(ED - DD)]
+       remove() {
+         let {
+           keepGroupEntries: UU = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.ZpU._remove(this._name, !1), this.ZpU._remove(this._name, !0), !UU && this._ownsSplitStorage)
+           for (const pU of zs) nH._remove(this._groupEntryName(pU));
+         UU ? delete this._slotState[nh] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 232. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4358-L4359` → after: `L4441-L4442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4441-L4442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4441-L4442) · [Before (L4358-L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4358-L4359)

```diff
-       isSaturated() {
-         return this._sampleCount >= this._samples.length
+       clear() {
+         this.remove(), this.props = {}
```

#### 233. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4361-L4362` → after: `L4444-L4452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4444-L4452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4444-L4452) · [Before (L4361-L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4361-L4362)

```diff
-       reset() {
-         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
+       register_once(UU, pU, aU) {
+         if (Wa(UU)) {
+           this.syncCookieProperties(), la(pU) && (pU = "None"), this._expire_days = la(aU) ? this._default_expiry : aU;
+           let EU = !1;
+           if (Qd(UU, ((UU, aU) => {
+               this.props.hasOwnProperty(aU) && this.props[aU] !== pU || (this._setProp(aU, UU), EU = !0)
+             })), EU) return this.save(), !0
+         }
+         return !1
```

#### 234. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4364-L4366` → after: `L4454-L4462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4454-L4462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4454-L4462) · [Before (L4364-L4366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4364-L4366)

```diff
-       _wrapPosition(DD) {
-         const ED = this._samples.length;
-         return (DD % ED + ED) % ED
+       register(UU, pU) {
+         if (Wa(UU)) {
+           this.syncCookieProperties(), this._expire_days = la(pU) ? this._default_expiry : pU;
+           let aU = !1;
+           if (Qd(UU, ((pU, EU) => {
+               UU.hasOwnProperty(EU) && (this.props[EU] !== pU || Wa(pU) || Ta(pU)) && (this._setProp(EU, pU), aU = !0)
+             })), aU) return this.save(), !0
+         }
+         return !1
```

#### 235. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4368-L4388` → after: `L4464-L4518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4464-L4518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4464-L4518) · [Before (L4368-L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4368-L4388)

```diff
-     }
-     var sD = aD(44193),
-       ID = aD(44106),
-       uD = aD(44210),
-       yD = aD(44162),
-       SD = aD(44127);
- 
-     function CD(DD) {
-       const ED = function(DD) {
-         if (!(0, SD.f)() || !document.body) return null;
-         const ED = document.createElement("span");
-         ED.textContent = "Hg", ED.style.font = DD;
-         const aD = document.createElement("div");
-         aD.style.display = "inline-block", aD.style.width = "1px", aD.style.height = "0px", aD.style.verticalAlign = "bottom";
-         const cD = document.createElement("div");
-         let mD, kD;
- ... (5 more removed lines; see GitHub link above)
+       unregister(UU) {
+         this.syncCookieProperties();
+         const pU = "string" == typeof UU ? [UU] : UU;
+         let aU = !1;
+         for (const EU of pU) EU in this.props && (this._deleteProp(EU), aU = !0);
+         aU && this.save()
+       }
+       update_campaign_params() {
+         const UU = null == Ua ? void 0 : Ua.URL;
+         if (UU === this._campaign_params_url) return;
+         const pU = Os(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           aU = !qa(kd(pU));
+         return aU && this.register(pU), this._campaign_params_url = UU, aU ? pU : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (39 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4390-L4399` → after: `L4520-L4547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4520-L4547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4520-L4547) · [Before (L4390-L4399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4390-L4399)

```diff
-         const TD = {
-           ascent: mD,
-           height: kD,
-           descent: kD - mD
-         };
-         return FD(TD) ? TD : null
-       }(DD);
-       if (ED) return ED;
-       const aD = function(DD) {
-         let ED = null;
+         return UU
+       }
+       safe_merge(UU) {
+         return Qd(this.props, (function(pU, aU) {
+           aU in UU || (UU[aU] = pU)
+         })), UU
+       }
+       update_config(UU, pU, aU) {
+         const EU = UU.persistence !== pU.persistence,
+           cU = !((UU, pU) => {
+             if (UU.length !== pU.length) return !1;
+             const aU = [...UU].sort(),
+               EU = [...pU].sort();
+             return aU.every(((UU, pU) => UU === EU[pU]))
+           })(UU.cookie_persisted_properties || [], pU.cookie_persisted_properties || []),
+           XU = EU || cU,
+ ... (12 more added lines; see GitHub link above)
```

#### 237. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4401-L4415` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4549-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4549-L4552) · [Before (L4401-L4415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4401-L4415)

```diff
-           "undefined" !== typeof OffscreenCanvas ? ED = new OffscreenCanvas(64, 64) : (0, SD.f)() && "function" === typeof document.createElement && (ED = document.createElement("canvas"), ED.width = 64, ED.height = 64);
-           const aD = ED?.getContext("2d");
-           if (!aD) return null;
-           aD.font = DD;
-           const cD = aD.measureText("Hg"),
-             mD = Number(cD.actualBoundingBoxAscent ?? cD.fontBoundingBoxAscent),
-             kD = Number(cD.actualBoundingBoxDescent ?? cD.fontBoundingBoxDescent),
-             TD = {
-               ascent: mD,
-               height: mD + kD,
-               descent: kD
-             };
-           return FD(TD) ? TD : null
-         } catch {
-           return null
+           if (this._default_expiry = this._expire_days = UU.cookie_expiration, this.set_disabled(HU), this.set_cross_subdomain(UU.cross_subdomain_cookie), this.set_secure(UU.secure_cookie), vU) {
+             const UU = this.props;
+             this.clear(), this.ZpU = hU, this._splitStorage = DU, this.props = UU, this.save()
+           } else dU && (this.ZpU = hU, HU || (delete this._slotState[nh], this._writeNow()))
```

#### 238. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4417-L4418` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4554) · [Before (L4417-L4418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4417-L4418)

```diff
-           const DD = ED;
-           "function" === typeof DD?.dispose && DD.dispose()
+           this._storageMigrationInProgress = !1, AU && this._endCookieSyncSuppression()
```

#### 239. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4447-L4472` → after: `L4557-L4565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4557-L4565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4557-L4565) · [Before (L4447-L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4447-L4472)

```diff
-     }
-     var VD = aD(44220),
-       eD = aD(44153);
-     let bD = !1;
- 
-     function WD() {
-       bD || (bD = !0, yD.b.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, yD.b.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, yD.b.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, yD.b.prototype.getAspectRatio = function(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const aD = DD.viewport;
-         return this.getRenderWidth(ED) * aD.width / (this.getRenderHeight(ED) * aD.height)
- ... (10 more removed lines; see GitHub link above)
+       _truncateExistingPersonInfoForCookie() {
+         const UU = this.props[qp];
+         if (!this._storesIdentityInCookie || !Wa(UU) || "string" != typeof UU.r) return;
+         const pU = Ah(UU.r),
+           aU = "string" == typeof UU.u ? Ah(UU.u) : UU.u;
+         pU === UU.r && aU === UU.u || this._setProp(qp, rc(rc({}, UU), {}, {
+           r: pU,
+           u: aU
+         }))
```

#### 240. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4474-L4475` → after: `L4567-L4568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4567-L4568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4567-L4568) · [Before (L4474-L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4474-L4475)

```diff
-       static get Version() {
-         return yD.b.Version
+       set_disabled(UU) {
+         this._disabled = UU, this._disabled ? this.remove() : this.save()
```

#### 241. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4477-L4478` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4570-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4570-L4573) · [Before (L4477-L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4477-L4478)

```diff
-       static get Instances() {
-         return mD.b.Instances
+       set_cross_subdomain(UU) {
+         UU !== this._cross_subdomain && (this._cross_subdomain = UU, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 242. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4480-L4481` → after: `L4575-L4578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4575-L4578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4575-L4578) · [Before (L4480-L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4480-L4481)

```diff
-       static get LastCreatedEngine() {
-         return mD.b.LastCreatedEngine
+       set_secure(UU) {
+         UU !== this._secure && (this._secure = UU, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 243. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4483-L4484` → after: `L4580-L4582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4580-L4582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4580-L4582) · [Before (L4483-L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4483-L4484)

```diff
-       static get LastCreatedScene() {
-         return mD.b.LastCreatedScene
+       set_event_timer(UU, pU) {
+         const aU = this.props.__timers || {};
+         aU[UU] = pU, this._setProp(BU, aU), this.save()
```

#### 244. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4486-L4487` → after: `L4584-L4587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4584-L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4584-L4587) · [Before (L4486-L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4486-L4487)

```diff
-       static DefaultLoadingScreenFactory(DD) {
-         return yD.b.DefaultLoadingScreenFactory(DD)
+       remove_event_timer(UU) {
+         const pU = this.props.__timers || {},
+           aU = pU[UU];
+         return la(aU) || (delete pU[UU], this._setProp(BU, pU), this.save()), aU
```

#### 245. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4489-L4490` → after: `L4589-L4590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4589-L4590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4589-L4590) · [Before (L4489-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4489-L4490)

```diff
-       get _supportsHardwareTextureRescaling() {
-         return !!MD._RescalePostProcessFactory
+       get_property(UU) {
+         return this.props[UU]
```

#### 246. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4492-L4493` → after: `L4592-L4593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4592-L4593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4592-L4593) · [Before (L4492-L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4492-L4493)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+       set_property(UU, pU) {
+         this._setProp(UU, pU), this.save()
```

#### 247. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4495-L4496` → after: `L4595-L4599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4595-L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4595-L4599) · [Before (L4495-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4495-L4496)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       _setProp(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var EU;
+         const cU = this.props[UU];
+         this.props[UU] = pU, aU && ("distinct_id" !== UU && "$user_state" !== UU || cU === pU || (this._localIdentityChangePending = !0), bh(UU) && !Ch(cU, pU) && this._metaIdentifierChangePending.add(UU), this._markPendingCrossTabFeatureFlagChanges(UU, cU, pU), (null === (EU = Y … [truncated]
```

#### 248. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4498-L4552` → after: `L4601-L4603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4601-L4603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4601-L4603) · [Before (L4498-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4498-L4552)

```diff
-       constructor(DD, ED, aD) {
-         let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         WD(), (0, wD.d)(), super(DD, ED, aD, cD), this._performanceMonitor = new vD, this._drawCalls = new VD.b, DD && (this._features.supportRenderPasses = !0)
-       }
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
-       }
-       _sharedInit(DD) {
-         super._sharedInit(DD),
-           function(DD, ED, aD) {
-             DD._onCanvasFocus = () => {
-               DD.onCanvasFocusObservable.notifyObservers(DD)
-             }, DD._onCanvasBlur = () => {
-               DD.onCanvasBlurObservable.notifyObservers(DD)
-             }, DD._onCanvasContextMenu = ED => {
-               DD.disableContextMenu && ED.preventDefault()
- ... (39 more removed lines; see GitHub link above)
+       _deleteProp(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[UU], pU && (Kh(UU) && this._setCrossTabFeatureFlagChangesPending(UU, !0), bh(UU) && this._metaIdentifierChangePending.add(UU), this._markGroupDirty(UU))
```

#### 249. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4554-L4555` → after: `L4605-L4608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4605-L4608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4605-L4608) · [Before (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4554-L4555)

```diff
-       switchFullscreen(DD) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(DD)
+       _markGroupDirty(UU) {
+         var pU;
+         const aU = null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup;
+         aU && (this._slotWriteState(aU).kF = !0)
```

#### 250. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4557-L4561` → after: `L4610-L4611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4610-L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4610-L4611) · [Before (L4557-L4561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4557-L4561)

```diff
-       enterFullscreen(DD) {
-         this.isFullscreen || (this._pointerLockRequested = DD, this._renderingCanvas && function(DD) {
-           const ED = DD.requestFullscreen || DD.webkitRequestFullscreen;
-           ED && ED.call(DD)
-         }(this._renderingCanvas))
+       _slotWriteState(UU) {
+         return this._slotState[UU] || (this._slotState[UU] = {})
```

#### 251. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4563-L4567` → after: `L4613-L4641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4613-L4641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4613-L4641) · [Before (L4563-L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4563-L4567)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const DD = document;
-           document.exitFullscreen ? document.exitFullscreen() : DD.webkitCancelFullScreen && DD.webkitCancelFullScreen()
-         }()
+     };
+     const Wh = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       qh = "events",
+       lh = "cancelEvents",
+       Rh = "popover",
+       Fh = "api",
+       Ph = "widget",
+       Ih = "survey shown",
+       Zh = "survey dismissed",
+       xh = "survey sent",
+       zh = "$survey_id",
+       Bh = "$survey_iteration",
+       uh = "$survey_last_seen_date",
+ ... (13 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4569-L4570` → after: `L4643-L4661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4643-L4661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4643-L4661) · [Before (L4569-L4570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4569-L4570)

```diff
-       setDitheringState(DD) {
-         DD ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
+     }
+     const Gh = "product tour shown",
+       Sh = "$product_tour_last_seen_date",
+       ih = "$product_tour_type",
+       jh = jd("[RateLimiter]");
+     var eh = class {
+       constructor(UU) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = UU => {
+           const pU = UU.text;
+           if (pU && pU.length) try {
+             (JSON.parse(pU).quota_limited || []).forEach((UU => {
+               jh.info(`${UU||"events"} is quota limited.`), this.serverLimits[UU] = (new Date).getTime() + 6e4
+             }))
+           } catch (UU) {
+             return void jh.warn(`could not rate limit - continuing. Error: "${null==UU?void 0:UU.message}"`, {
+               text: pU
+ ... (3 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4572-L4573` → after: `L4663-L4665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4663-L4665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4663-L4665) · [Before (L4572-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4572-L4573)

```diff
-       setRasterizerState(DD) {
-         DD ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       get captureEventsPerSecond() {
+         var UU;
+         return (null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_per_second) || 10
```

#### 254. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4575-L4577` → after: `L4667-L4669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4667-L4669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4667-L4669) · [Before (L4575-L4577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4575-L4577)

```diff
-       setDirectViewport(DD, ED, aD, cD) {
-         const mD = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(DD, ED, aD, cD), mD
+       get captureEventsBurstLimit() {
+         var UU;
+         return Math.max((null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 255. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4579-L4580` → after: `L4671-L4690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4671-L4690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4671-L4690) · [Before (L4579-L4580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4579-L4580)

```diff
-       scissorClear(DD, ED, aD, cD, mD) {
-         this.enableScissor(DD, ED, aD, cD), this.clear(mD, !0, !0, !0), this.disableScissor()
+       clientRateLimitContext() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var pU, aU, EU;
+         const {
+           captureEventsBurstLimit: cU,
+           captureEventsPerSecond: XU
+         } = this, dU = (new Date).getTime(), HU = null !== (pU = null === (aU = this.instance.persistence) || void 0 === aU ? void 0 : aU.get_property("$capture_rate_limit")) && void 0 !== pU ? pU : {
+           tokens: cU,
+           last: dU
+         };
+         HU.tokens += (dU - HU.last) / 1e3 * XU, HU.last = dU, HU.tokens > cU && (HU.tokens = cU);
+         const sU = 1 > HU.tokens;
+         if (sU || UU || (HU.tokens = Math.max(0, HU.tokens - 1)), sU && !UU) {
+           const UU = (Za(HU.dropped) ? HU.dropped : 0) + 1;
+           HU.dropped = UU, !this.lastEventRateLimited && this._captureWarning(UU) && (HU.dropped = 0)
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4582-L4584` → after: `L4692-L4694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4692-L4694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4692-L4694) · [Before (L4582-L4584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4582-L4584)

```diff
-       getVertexShaderSource(DD) {
-         const ED = this._gl.getAttachedShaders(DD);
-         return ED ? this._gl.getShaderSource(ED[0]) : null
+       _isPropertyAllowed(UU) {
+         const pU = this.instance.config.property_denylist;
+         return !Ta(pU) || !pU.includes(UU)
```

#### 257. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4586-L4588` → after: `L4696-L4698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4696-L4698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4696-L4698) · [Before (L4586-L4588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4586-L4588)

```diff
-       getFragmentShaderSource(DD) {
-         const ED = this._gl.getAttachedShaders(DD);
-         return ED ? this._gl.getShaderSource(ED[1]) : null
+       _triggeringPage() {
+         var UU;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == pa ? void 0 : pa.pathname)) return `${null!==(UU=pa.origin)&&void 0!==UU?UU:""}${pa.pathname}`
```

#### 258. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4590-L4591` → after: `L4700-L4710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4700-L4710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4700-L4710) · [Before (L4590-L4591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4590-L4591)

```diff
-       set framebufferDimensionsObject(DD) {
-         this._framebufferDimensionsObject = DD, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
+       _captureWarning(UU) {
+         var pU, aU;
+         const {
+           captureEventsBurstLimit: EU,
+           captureEventsPerSecond: cU
+         } = this, XU = this._triggeringPage(), dU = this._isPropertyAllowed("$session_id") ? null === (pU = (aU = this.instance).get_session_id) || void 0 === pU ? void 0 : pU.call(aU) : void 0, HU = [`${UU} event(s) dropped since the last warning`, XU ? `triggered on ${XU}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${HU}. Config is set to ${cU} events per second and ${EU} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 259. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4593-L4596` → after: `L4712-L4714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4712-L4714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4712-L4714) · [Before (L4593-L4596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4593-L4596)

```diff
-       _rebuildBuffers() {
-         for (const DD of this.scenes) DD.resetCachedMaterial(), DD._rebuildGeometries();
-         for (const DD of this._virtualScenes) DD.resetCachedMaterial(), DD._rebuildGeometries();
-         super._rebuildBuffers()
+       isServerRateLimited(UU) {
+         const pU = this.serverLimits[UU || "events"] || !1;
+         return !1 !== pU && (new Date).getTime() < pU
```

#### 260. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4598-L4599` → after: `L4716-L4720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4716-L4720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4716-L4720) · [Before (L4598-L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4598-L4599)

```diff
-       getFontOffset(DD) {
-         return CD(DD)
+     };
+     const Qh = jd("[RemoteConfig]");
+     var th = class {
+       constructor(UU) {
+         this._instance = UU
```

#### 261. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4601-L4602` → after: `L4722-L4724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4722-L4724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4722-L4724) · [Before (L4601-L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4601-L4602)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && jD(this._renderingCanvas)
+       get remoteConfig() {
+         var UU;
+         return null === (UU = sa._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.config
```

#### 262. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4604-L4605` → after: `L4726-L4728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4726-L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4726-L4728) · [Before (L4604-L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4604-L4605)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
+       _loadRemoteConfigJs(UU) {
+         var pU, aU, EU;
+         (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.loadExternalDependency) ? null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "remote-config", (() = … [truncated]
```

#### 263. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4607-L4608` → after: `L4730-L4735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4730-L4735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4730-L4735) · [Before (L4607-L4608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4607-L4608)

```diff
-       beginFrame() {
-         this._measureFps(), super.beginFrame()
+       _loadRemoteConfigJSON(UU) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: UU
+         })
```

#### 264. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4610-L4664` → after: `L4737-L4745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4737-L4745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4737-L4745) · [Before (L4610-L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4610-L4664)

```diff
-       _deletePipelineContext(DD) {
-         const ED = DD;
-         ED && ED.program && ED.transformFeedback && (this.deleteTransformFeedback(ED.transformFeedback), ED.transformFeedback = null), super._deletePipelineContext(DD)
-       }
-       createShaderProgram(DD, ED, aD, cD, mD) {
-         let kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         mD = mD || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const TD = super.createShaderProgram(DD, ED, aD, cD, mD, kD);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), TD
-       }
-       _createShaderProgram(DD, ED, aD, cD) {
-         let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const kD = cD.createProgram();
-         if (DD.program = kD, !kD) throw new Error("Unable to create program");
-         if (cD.attachShader(kD, ED), cD.attachShader(kD, aD), this.webGLVersion > 1 && mD) {
-           const ED = this.createTransformFeedback();
- ... (39 more removed lines; see GitHub link above)
+       load() {
+         try {
+           if (this.remoteConfig) return Qh.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void Qh.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((UU => {
+             if (!UU) return Qh.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((UU => {
+               this._onRemoteConfig(UU.json, UU)
+             }));
+             this._onRemoteConfig(UU)
```

#### 265. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4668-L4695` → after: `L4751-L4761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4751-L4761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4751-L4761) · [Before (L4668-L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4668-L4695)

```diff
-       wrapWebGLTexture(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const TD = new uD.c(DD, this._gl),
-           vD = new cD.d(this, 15, !0);
-         return vD._hardwareTexture = TD, vD.baseWidth = mD, vD.baseHeight = kD, vD.width = mD, vD.height = kD, vD.isReady = !0, vD.useMipMaps = ED, this.updateTextureSamplingMode(aD, vD), vD
-       }
-       updateWrappedWebGLTexture(DD, ED) {
-         if (15 !== DD.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const cD of this._renderTargetWrapperCache)
-           if (cD.textures?.includes(DD)) {
-             if (cD.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (cD._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } DD._hardwareTexture = new uD.c(ED, this._gl), DD.isReady = !0, DD._cachedCoordinatesMode = null, DD._cachedWrapU = null, DD._cachedWrapV = null, DD._cachedWrapR = null, DD._cachedAnisotropicFilteringLevel = null;
- ... (12 more removed lines; see GitHub link above)
+       _onRemoteConfig(UU, pU) {
+         !UU && pU && (0 === pU.statusCode ? pU.error || Qh.warn("Failed to fetch remote config from PostHog.") : Qh.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(UU ? {
+             ok: !0,
+             config: UU
+           } : {
+             ok: !1
+           })
+         } catch (UU) {
+           Qh.error("Error applying remote config", UU)
```

#### 266. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4697-L4761` → after: `L4763-L4767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4763-L4767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4763-L4767) · [Before (L4697-L4761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4697-L4761)

```diff
-       }
-       _uploadImageToTexture(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const mD = this._gl,
-           kD = this._getWebGLTextureType(DD.type),
-           TD = this._getInternalFormat(DD.format),
-           vD = this._getRGBABufferInternalSizedFormat(DD.type, TD),
-           nD = DD.isCube ? mD.TEXTURE_CUBE_MAP : mD.TEXTURE_2D;
-         this._bindTextureDirectly(nD, DD, !0), this._unpackFlipY(DD.invertY);
-         let sD = mD.TEXTURE_2D;
-         DD.isCube && (sD = mD.TEXTURE_CUBE_MAP_POSITIVE_X + aD), mD.texImage2D(sD, cD, vD, TD, kD, ED), this._bindTextureDirectly(nD, null, !0)
-       }
-       updateTextureComparisonFunction(DD, ED) {
-         if (1 === this.webGLVersion) return void ID.b.Error("WebGL 1 does not support texture comparison.");
-         const aD = this._gl;
- ... (49 more removed lines; see GitHub link above)
+         if (!1 !== (null == UU ? void 0 : UU.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var aU;
+           null === (aU = this._instance.featureFlags) || void 0 === aU || aU.ensureFlagsLoaded()
+         } catch (UU) {
+           Qh.error("Error loading feature flags", UU)
```

#### 267. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4765-L4799` → after: `L4770-L4802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4770-L4802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4770-L4802) · [Before (L4765-L4799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4765-L4799)

```diff
-       const cD = 0 === DD;
-       this._alphaState.setAlphaBlend(!cD, aD), this._alphaState.setAlphaMode(DD, aD), ED || (this.depthCullingState.depthMask = cD), this._alphaMode[aD] = DD
-     });
-     let PD = !1;
-     ! function() {
-       if (PD) return;
-       PD = !0;
-       const DD = new WeakMap,
-         ED = new WeakMap,
-         aD = new WeakMap,
-         cD = new WeakMap;
-       kD.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return DD.get(this) ?? !1
-       }, kD.ThinEngine.prototype.setAlphaToCoverage = function(aD) {
-         (DD.get(this) !== aD || this._gl && ED.get(this) !== this._gl) && (DD.set(this, aD), this._gl && (aD ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), ED.set(this, this._gl)))
-       }, Object.defineProperty(kD.ThinEngine.prototype, "currentSampleCount", {
- ... (19 more removed lines; see GitHub link above)
+     };
+     var Jh = Uint8Array,
+       yh = Uint16Array,
+       kh = Uint32Array,
+       oh = new Jh([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       gh = new Jh([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       mh = new Jh([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       wh = function(UU, pU) {
+         for (var aU = new yh(31), EU = 0; 31 > EU; ++EU) aU[EU] = pU += 1 << UU[EU - 1];
+         var cU = new kh(aU[30]);
+         for (EU = 1; 30 > EU; ++EU)
+           for (var XU = aU[EU]; aU[EU + 1] > XU; ++XU) cU[XU] = XU - aU[EU] << 5 | EU;
+         return [aU, cU]
+       },
+       Oh = wh(oh, 2),
+       UD = Oh[1];
+ ... (17 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4801-L4812` → after: `L4804-L4888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4804-L4888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4804-L4888) · [Before (L4801-L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4801-L4812)

```diff
-       }
- 
-       function ED(DD) {
-         return function(ED, aD, mD, kD, TD, vD, nD, sD) {
-           let ID = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             uD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const yD = DD ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             SD = DD ? 10 : 11,
-             CD = new cD.d(this, SD);
-           CD.baseWidth = aD, CD.baseHeight = mD, CD.baseDepth = kD, CD.width = aD, CD.height = mD, CD.depth = kD, CD.format = TD, CD.type = uD, CD.generateMipMaps = vD, CD.samplingMode = sD, DD ? CD.is3D = !0 : CD.is2DArray = !0, this._doNotHandleContextLost || (CD._bufferView =  … [truncated]
-           const FD = this._getSamplingParameters(sD, vD);
-           return this._gl.texParameteri(yD, this._gl.TEXTURE_MAG_FILTER, FD.mag), this._gl.texParameteri(yD, this._gl.TEXTURE_MIN_FILTER, FD.min), vD && this._gl.generateMipmap(yD), this._bindTextureDirectly(yD, null), this._internalTexturesCache.push(CD), CD
+       },
+       dD = new Jh(288);
+     for (ED = 0; 144 > ED; ++ED) dD[ED] = 8;
+     for (ED = 144; 256 > ED; ++ED) dD[ED] = 9;
+     for (ED = 256; 280 > ED; ++ED) dD[ED] = 7;
+     for (ED = 280; 288 > ED; ++ED) dD[ED] = 8;
+     var HD = new Jh(32);
+     for (ED = 0; 32 > ED; ++ED) HD[ED] = 5;
+     var sD = XD(dD, 9, 0),
+       hD = XD(HD, 5, 0),
+       DD = function(UU) {
+         return (UU / 8 | 0) + (7 & UU && 1)
+       },
+       vD = function(UU, pU, aU) {
+         (null == pU || 0 > pU) && (pU = 0), (null == aU || aU > UU.length) && (aU = UU.length);
+         var EU = new(UU instanceof yh ? yh : UU instanceof kh ? kh : Jh)(aU - pU);
+ ... (69 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4814-L4857` → after: `L4890-L4981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4890-L4981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4890-L4981) · [Before (L4814-L4857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4814-L4857)

```diff
-       }
- 
-       function aD(DD) {
-         return function(ED, aD, cD, mD) {
-           let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const vD = DD ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             nD = this._getWebGLTextureType(TD),
-             sD = this._getInternalFormat(cD),
-             ID = this._getRGBABufferInternalSizedFormat(TD, cD);
-           this._bindTextureDirectly(vD, ED, !0), this._unpackFlipY(void 0 === mD || !!mD), this._doNotHandleContextLost || (ED._bufferView = aD, ED.format = cD, ED.invertY = mD, ED._compression = kD), ED.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), kD && … [truncated]
-         }
-       }
-       GD || (GD = !0, kD.ThinEngine.prototype.updateRawTexture = function(DD, ED, aD, cD) {
-         let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
- ... (28 more removed lines; see GitHub link above)
+         return [new Jh(nU), MU]
+       },
+       KD = function(UU, pU, aU) {
+         return -1 == UU.s ? Math.max(KD(UU.l, pU, aU + 1), KD(UU.r, pU, aU + 1)) : pU[UU.s] = aU
+       },
+       VD = function(UU) {
+         for (var pU = UU.length; pU && !UU[--pU];);
+         for (var aU = new yh(++pU), EU = 0, cU = UU[0], XU = 1, dU = function(UU) {
+             aU[EU++] = UU
+           }, HU = 1; pU >= HU; ++HU)
+           if (UU[HU] == cU && HU != pU) ++XU;
+           else {
+             if (!cU && XU > 2) {
+               for (; XU > 138; XU -= 138) dU(32754);
+               XU > 2 && (dU(XU > 10 ? XU - 11 << 5 | 28690 : XU - 3 << 5 | 12305), XU = 0)
+             } else if (XU > 3) {
+ ... (76 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4859-L4908` → after: `L4983-L5027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4983-L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L4983-L5027) · [Before (L4859-L4908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4859-L4908)

```diff
-           this._bindTextureDirectly(sD.TEXTURE_CUBE_MAP, uD, !0);
-           for (let aD = 0; aD < 6; aD++) nD ? sD.compressedTexImage2D(sD.TEXTURE_CUBE_MAP_POSITIVE_X + aD, ED, this.getCaps().s3tc[nD], uD.width, uD.height, 0, void 0) : sD.texImage2D(sD.TEXTURE_CUBE_MAP_POSITIVE_X + aD, ED, DD, uD.width, uD.height, 0, SD, yD, null);
-           this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
-         }
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, uD, !0), DD && kD && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
-         const jD = this._getSamplingParameters(vD, kD);
-         return sD.texParameteri(sD.TEXTURE_CUBE_MAP, sD.TEXTURE_MAG_FILTER, jD.mag), sD.texParameteri(sD.TEXTURE_CUBE_MAP, sD.TEXTURE_MIN_FILTER, jD.min), sD.texParameteri(sD.TEXTURE_CUBE_MAP, sD.TEXTURE_WRAP_S, sD.CLAMP_TO_EDGE), sD.texParameteri(sD.TEXTURE_CUBE_MAP, sD.TEXTURE_ … [truncated]
-       }, kD.ThinEngine.prototype.updateRawCubeTexture = function(ED, aD, cD, mD, kD) {
-         let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         ED._bufferViewArray = aD, ED.format = cD, ED.type = mD, ED.invertY = kD, ED._compression = TD;
-         const nD = this._gl,
-           sD = this._getWebGLTextureType(mD);
-         let ID = this._getInternalFormat(cD);
-         const uD = this._getRGBABufferInternalSizedFormat(mD);
-         let yD = !1;
- ... (34 more removed lines; see GitHub link above)
+           if (!pU || 8 > dU)
+             for (var DU = 0; dU >= DU; DU += 65535) {
+               var vU = DU + 65535;
+               dU > vU ? hU = CD(sU, hU, UU.subarray(DU, vU)) : (sU[DU] = XU, hU = CD(sU, hU, UU.subarray(DU, dU)))
+             } else {
+               for (var AU = TD[pU - 1], nU = AU >>> 13, MU = 8191 & AU, KU = (1 << aU) - 1, VU = new yh(32768), bU = new yh(KU + 1), CU = Math.ceil(aU / 3), rU = 2 * CU, TU = function(pU) {
+                   return (UU[pU] ^ UU[pU + 1] << CU ^ UU[pU + 2] << rU) & KU
+                 }, fU = new kh(25e3), WU = new yh(288), qU = new yh(32), lU = 0, RU = 0, FU = (DU = 0, 0), PU = 0, IU = 0; dU > DU; ++DU) {
+                 var ZU = TU(DU),
+                   xU = 32767 & DU,
+                   zU = bU[ZU];
+                 if (VU[xU] = zU, bU[ZU] = xU, DU >= PU) {
+                   var BU = dU - DU;
+                   if ((lU > 7e3 || FU > 24576) && BU > 423) {
+                     hU = rD(UU, sU, 0, fU, WU, qU, RU, FU, IU, DU - IU, hU), FU = lU = RU = 0, IU = DU;
+                     for (var uU = 0; 286 > uU; ++uU) WU[uU] = 0;
+ ... (29 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4911-L5143` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5030) · [Before (L4911-L5143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L4911-L5143)

```diff
-               this._bindTextureDirectly(SD.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(CD, TD, mD, kD, yD);
-             CD.isReady = !0, aD?.removePendingData(CD), CD.onLoadedObservable.notifyObservers(CD), CD.onLoadedObservable.clear(), sD && sD()
-           };
-         return this._loadFile(ED, (DD => {
-           jD(DD).catch((DD => {
-             FD(void 0, DD)
-           }))
-         }), void 0, aD?.offlineProvider, !0, FD), CD
-       }, kD.ThinEngine.prototype.createRawTexture2DArray = ED(!1), kD.ThinEngine.prototype.createRawTexture3D = ED(!0), kD.ThinEngine.prototype.updateRawTexture2DArray = aD(!1), kD.ThinEngine.prototype.updateRawTexture3D = aD(!0))
-     }();
-     var tD = aD(44133);
-     let KD = !1;
-     KD || (KD = !0, kD.ThinEngine.prototype._readTexturePixelsSync = function(DD, ED, aD) {
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
- ... (217 more removed lines; see GitHub link above)
+               hU = rD(UU, sU, XU, fU, WU, qU, RU, FU, IU, DU - IU, hU)
```

#### 272. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5145-L5170` → after: `L5032-L5089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5032-L5089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5032-L5089) · [Before (L5145-L5170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5145-L5170)

```diff
-             const CD = {
-                 samplingModes: TD,
-                 generateMipMaps: ED[0].generateMipMaps,
-                 generateDepthBuffer: this._generateDepthBuffer,
-                 generateStencilBuffer: this._generateStencilBuffer,
-                 generateDepthTexture: aD,
-                 depthTextureFormat: mD,
-                 types: vD,
-                 formats: nD,
-                 textureCount: cD,
-                 targetTypes: sD,
-                 faceIndex: ID,
-                 layerIndex: uD,
-                 layerCounts: yD,
-                 label: this.label
-               },
- ... (10 more removed lines; see GitHub link above)
+           return vD(HU, 0, EU + DD(hU) + 8)
+         }(XU = UU, null == (dU = pU).level ? 6 : dU.level, null == dU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(XU.length)))) : 12 + dU.mem, HU, 0, !0)),
+         hU = sU.length;
+       return function(UU, pU) {
+         var aU = pU.filename;
+         if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > pU.level ? 4 : 9 == pU.level ? 2 : 0, UU[9] = 3, 0 != pU.mtime && WD(UU, 4, Math.floor(new Date(pU.mtime || Date.now()) / 1e3)), aU) {
+           UU[3] = 8;
+           for (var EU = 0; aU.length >= EU; ++EU) UU[EU + 10] = aU.charCodeAt(EU)
+         }
+       }(sU, pU), WD(sU, hU - 8, aU.d()), WD(sU, hU - 4, EU), sU
+     }
+     const lD = !!Ea || !!aa,
+       RD = new WeakMap,
+       FD = "text/plain";
+     let PD = 0,
+       ID = !1;
+ ... (42 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5173-L5176` → after: `L5100-L5221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5100-L5221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5100-L5221) · [Before (L5173-L5176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5173-L5176)

```diff
-         } else {
-           const ED = {};
-           if (ED.generateDepthBuffer = this._generateDepthBuffer, ED.generateMipMaps = this.texture?.generateMipMaps ?? !1, ED.generateStencilBuffer = this._generateStencilBuffer, ED.samplingMode = this.texture?.samplingMode, ED.type = this.texture?.type, ED.format = this.texture … [truncated]
-           else {
+         }
+         if (aU === Wh.Base64) {
+           const UU = function(UU) {
+               return UU ? btoa(encodeURIComponent(UU).replace(/%([0-9A-F]{2})/g, ((UU, pU) => String.fromCharCode(parseInt(pU, 16))))) : UU
+             }(es(pU)),
+             aU = (UU => "data=" + encodeURIComponent("string" == typeof UU ? UU : es(UU)))(UU);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: aU,
+             estimatedSize: new Blob([aU]).size
+           }
+         }
+         const EU = es(pU);
+         return {
+           contentType: "application/json",
+           body: EU,
+ ... (106 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5178-L5180` → after: `L5223-L5224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5223-L5224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5223-L5224) · [Before (L5178-L5180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5178-L5180)

```diff
-               width: this.width,
-               height: this.height,
-               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+               statusCode: aU.status,
+               text: aU.responseText
```

#### 275. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5182` → after: `L5226-L5229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5226-L5229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5226-L5229) · [Before (L5182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5182)

```diff
-             DD = this._engine.createRenderTargetTexture(aD, ED)
+             if (200 === aU.status) try {
+               EU.json = JSON.parse(aU.responseText)
+             } catch (UU) {}
+             null === (pU = UU.callback) || void 0 === pU || pU.call(UU, EU, GD((() => aU.getResponseHeader("Retry-After"))))
```

#### 276. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5184-L5194` → after: `L5231-L5248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5231-L5248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5231-L5248) · [Before (L5184-L5194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5184-L5194)

```diff
-           DD.texture && (DD.texture.isReady = !0)
-         }
-         return DD
-       }
-       _swapRenderTargetWrapper(DD) {
-         if (this._textures && DD._textures)
-           for (let ED = 0; ED < this._textures.length; ++ED) this._textures[ED]._swapAndDie(DD._textures[ED], !1), DD._textures[ED].isReady = !0;
-         this._depthStencilTexture && DD._depthStencilTexture && (this._depthStencilTexture._swapAndDie(DD._depthStencilTexture), DD._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
-       }
-       _rebuild() {
-         const DD = this._cloneRenderTargetWrapper();
+         }, aU.send(dU)
+       },
+       iD = UU => {
+         const pU = uD(UU);
+         if (!pU) return;
+         const {
+           url: aU,
+           encodedBody: EU
+         } = pU, {
+           contentType: cU,
+           body: XU,
+           estimatedSize: dU
+         } = null != EU ? EU : {}, HU = new Headers;
+         Qd(UU.headers, (function(UU, pU) {
+           HU.append(pU, UU)
+         })), cU && HU.append("Content-Type", cU);
+ ... (2 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5196-L5200` → after: `L5250-L5331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5250-L5331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5250-L5331) · [Before (L5196-L5200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5196-L5200)

```diff
-           if (this._depthStencilTexture) {
-             const ED = this._depthStencilTexture.samplingMode,
-               aD = this._depthStencilTexture.format,
-               cD = 2 === ED || 3 === ED || 11 === ED;
-             DD.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, cD, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, aD, this._depthStencilTextureLabel)
+           const pU = new ca;
+           sU = {
+             signal: pU.signal,
+             timeout: setTimeout((() => {
+               hU = !0;
+               try {
+                 pU.abort(Dc("AbortError", "PostHog request timed out" + ((aU = UU.timeout) ? ` after ${aU}ms` : "")))
+               } catch (UU) {
+                 vU(UU)
+               }
+               var aU
+             }), UU.timeout)
+           }
+         }
+         let DU = !1;
+         const vU = pU => {
+ ... (66 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5202` → after: `L5333-L5337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5333-L5337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5333-L5337) · [Before (L5202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5202)

```diff
-           this.samples > 1 && DD.setSamples(this.samples), DD._swapRenderTargetWrapper(this), DD.dispose()
+           Sd.warn(`Beacon of ~${null!=dU?dU:0} bytes was rejected by the browser, falling back to ${aa?"fetch":"XHR"}`), aa ? iD(rc(rc({}, UU), {}, {
+             _keepaliveDisabled: !0
+           })) : SD(UU)
+         } catch (UU) {
+           Sd.warn("Beacon send failed", UU)
```

#### 279. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5205-L5208` → after: `L5452-L5453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5452-L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5452-L5453) · [Before (L5205-L5208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5205-L5208)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let DD = 0; DD < this._textures.length; ++DD) this._textures[DD].dispose();
-         this._textures = null
+       enable() {
+         this._isPaused = !1, this._setFlushTimeout()
```

#### 280. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5210-L5211` → after: `L5455-L5458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5455-L5458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5455-L5458) · [Before (L5210-L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5210-L5211)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 281. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5213-L5223` → after: `L5460-L5463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5460-L5463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5460-L5463) · [Before (L5213-L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5213-L5223)

```diff
-     }
-     class qD extends rD {
-       setDepthStencilTexture(DD) {
-         let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(DD, ED), !DD) return;
-         const aD = this._engine,
-           cD = this._context,
-           mD = DD._hardwareTexture;
-         if (mD && DD._autoMSAAManagement && this._MSAAFramebuffer) {
-           const ED = aD._currentFramebuffer;
-           aD._bindUnboundFramebuffer(this._MSAAFramebuffer), cD.framebufferRenderbuffer(cD.FRAMEBUFFER, (0, QD.d)(DD.format) ? cD.DEPTH_STENCIL_ATTACHMENT : cD.DEPTH_ATTACHMENT, cD.RENDERBUFFER, mD.getMSAARenderBuffer()), aD._bindUnboundFramebuffer(ED)
+       _flush() {
+         if (this._queue.length > 0) {
+           const UU = this._formatQueue();
+           for (const pU in UU) this._sendRequestSafely(UU[pU])
```

#### 282. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5226-L5282` → after: `L5466-L5470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5466-L5470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5466-L5470) · [Before (L5226-L5282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5226-L5282)

```diff
-       constructor(DD, ED, aD, cD, mD) {
-         super(DD, ED, aD, cD), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = mD
-       }
-       _cloneRenderTargetWrapper() {
-         let DD;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (DD = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), DD.texture.isReady = !0) : DD = super._cloneRenderTargetWrapper(), DD
-       }
-       _swapRenderTargetWrapper(DD) {
-         super._swapRenderTargetWrapper(DD), DD._framebuffer = this._framebuffer, DD._depthStencilBuffer = this._depthStencilBuffer, DD._MSAAFramebuffer = this._MSAAFramebuffer, DD._colorTextureArray = this._colorTextureArray, DD._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
- ... (41 more removed lines; see GitHub link above)
+       _sendRequestSafely(UU, pU) {
+         try {
+           this._sendRequest(UU, pU)
+         } catch (UU) {
+           Sd.error(UU)
```

#### 283. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5286-L5289` → after: `L5473-L5474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5473-L5474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5473-L5474) · [Before (L5286-L5289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5286-L5289)

```diff
-       setTexture(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(DD, ED, aD), this._bindTextureRenderTarget(DD, ED)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 284. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5291-L5296` → after: `L5476-L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5476-L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5476-L5493) · [Before (L5291-L5296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5291-L5296)

```diff
-       setLayerAndFaceIndices(DD, ED) {
-         if (super.setLayerAndFaceIndices(DD, ED), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const aD = this._attachments?.length ?? this.textures.length;
-         for (let cD = 0; cD < aD; cD++) {
-           const DD = this.textures[cD];
-           DD && (DD.is2DArray || DD.is3D ? this._bindTextureRenderTarget(DD, cD, this.layerIndices[cD]) : DD.isCube ? this._bindTextureRenderTarget(DD, cD, this.faceIndices[cD]) : this._bindTextureRenderTarget(DD, cD))
+       _formatQueue() {
+         const UU = {},
+           pU = {};
+         Qd(this._queue, (aU => {
+           var EU;
+           const cU = aU,
+             XU = ((cU ? cU.batchKey : null) || cU.url) + (cU.batchGroup ? `:${cU.batchGroup}` : "");
+           la(UU[XU]) && (UU[XU] = rc(rc({}, cU), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), pU[XU] = []), null === (EU = UU[XU].data) || void 0 === EU || EU.push(cU.data), cU.callback && pU[XU].push(cU.callback)
+         }));
+         for (const aU in pU) {
+           const EU = pU[aU];
+           EU.length && (UU[aU].callback = UU => {
+ ... (2 more added lines; see GitHub link above)
```

#### 285. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5299-L5501` → after: `L5497-L5583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5497-L5583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5497-L5583) · [Before (L5299-L5501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5299-L5501)

```diff
-       setLayerAndFaceIndex() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ED = arguments.length > 1 ? arguments[1] : void 0,
-           aD = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(DD, ED, aD), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const cD = this.textures[DD];
-         cD.is2DArray || cD.is3D ? this._bindTextureRenderTarget(this.textures[DD], DD, this.layerIndices[DD]) : cD.isCube && this._bindTextureRenderTarget(this.textures[DD], DD, this.faceIndices[DD])
-       }
-       resolveMSAATextures() {
-         const DD = this._engine,
-           ED = DD._currentFramebuffer;
-         DD._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), DD._bindUnboundFramebuffer(ED)
-       }
-       dispose() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const ED = this._context;
- ... (187 more removed lines; see GitHub link above)
+     };
+     const kD = ["retriesPerformedSoFar"];
+     var oD = class {
+         constructor(UU) {
+           this._instance = UU, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!la(mp) && "onLine" in mp.navigator) {
+             if (this._areWeOnline = mp.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, wd(mp, "online", this._onlineListener), wd(mp, "offline", this._offlineListener)
+           }
+         }
+ ... (71 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5503-L5507` → after: `L5585-L5679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5585-L5679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5585-L5679) · [Before (L5503-L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5503-L5507)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(yD.b.prototype, "loadingUIBackgroundColor", {
-       set: function(DD) {
-         this.loadingScreen.loadingUIBackgroundColor = DD
+       gD = class {
+         constructor(UU) {
+           this._instance = UU, this._updateScrollData = () => {
+             var UU, pU, aU, EU;
+             this._context || (this._context = {});
+             const cU = this.scrollElement(),
+               XU = this.scrollY(),
+               dU = cU ? Math.max(0, cU.scrollHeight - cU.clientHeight) : 0,
+               HU = XU + ((null == cU ? void 0 : cU.clientHeight) || 0),
+               sU = (null == cU ? void 0 : cU.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(XU), this._context.maxScrollY = Math.max(XU, null !== (UU = this._context.maxScrollY) && void 0 !== UU ? UU : 0), this._context.maxScrollHeight = Math.max(dU, null !== (pU = this._context.maxScrollHeight) && void 0 !== pU ? pU : 0 … [truncated]
+           }
+         }
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
+         }
+ ... (79 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5509-L5663` → after: `L5681-L5684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5681-L5684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5681-L5684) · [Before (L5509-L5663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5509-L5663)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), WD();
-     let zD = !1;
-     zD || (zD = !0, yD.b.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, yD.b.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, yD.b.prototype.setDepthFunction = function(DD) {
-       this._depthCullingState.depthFunc = DD
-     }, yD.b.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, yD.b.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, yD.b.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (139 more removed lines; see GitHub link above)
+       OD = class {
+         on(UU, pU) {
+           return this._events[UU] || (this._events[UU] = []), this._events[UU].push(pU), () => {
+             this._events[UU] = this._events[UU].filter((UU => UU !== pU))
```

#### 288. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5727-L5747` → after: `L5687-L5689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5687-L5689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5687-L5689) · [Before (L5727-L5747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5727-L5747)

```diff
-         mD.forEach(((DD, ED) => {
-           kD[DD] = ED
-         }));
-         for (const ID of nD.getAttributes(this, TD)) vD.push(ID)
-       }
-       dispose() {
-         this._uniforms = {}, this._isDisposed = !0
-       }
-       _cacheMatrix(DD, ED) {
-         const aD = this._valueCache[DD],
-           cD = ED.updateFlag;
-         if (void 0 !== aD && aD === cD) return !1;
-         const mD = ED.gED();
-         let kD = this._matrixValueCache[DD];
-         if (void 0 !== aD && null !== aD && void 0 !== kD) {
-           let ED = !0;
- ... (5 more removed lines; see GitHub link above)
+         emit(UU, pU) {
+           for (const aU of this._events[UU] || []) aU(pU);
+           for (const aU of this._events["*"] || []) aU(UU, pU)
```

#### 289. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5749-L5854` → after: `L5691-L5699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5691-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5691-L5699) · [Before (L5749-L5854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5749-L5854)

```diff
-         return void 0 === kD && (kD = this._matrixValueCache[DD] = new Float32Array(16)), kD.set(mD), this._valueCache[DD] = cD, !0
-       }
-       _cacheFloat2(DD, ED, aD) {
-         let cD = this._valueCache[DD];
-         if (!cD || 2 !== cD.length) return cD = [ED, aD], this._valueCache[DD] = cD, !0;
-         let mD = !1;
-         return cD[0] !== ED && (cD[0] = ED, mD = !0), cD[1] !== aD && (cD[1] = aD, mD = !0), mD
-       }
-       _cacheFloat3(DD, ED, aD, cD) {
-         let mD = this._valueCache[DD];
-         if (!mD || 3 !== mD.length) return mD = [ED, aD, cD], this._valueCache[DD] = mD, !0;
-         let kD = !1;
-         return mD[0] !== ED && (mD[0] = ED, kD = !0), mD[1] !== aD && (mD[1] = aD, kD = !0), mD[2] !== cD && (mD[2] = cD, kD = !0), kD
-       }
-       _cacheFloat4(DD, ED, aD, cD, mD) {
-         let kD = this._valueCache[DD];
- ... (90 more removed lines; see GitHub link above)
+         constructor() {
+           this._events = {}
+         }
+       };
+     const Uv = jd("[SessionId]"),
+       pv = 864e5;
+     var av = class {
+       on(UU, pU) {
+         return this._eventEmitter.on(UU, pU)
```

#### 290. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5856-L5857` → after: `L5701-L5741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5701-L5741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5701-L5741) · [Before (L5856-L5857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5856-L5857)

```diff
-       setFloat3(DD, ED, aD, cD) {
-         this._cacheFloat3(DD, ED, aD, cD) && (this.engine.setFloat3(this._uniforms[DD], ED, aD, cD) || (this._valueCache[DD] = null))
+       constructor(UU, pU, aU) {
+         var EU;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new OD, this._sessionHasBeenIdleTooLong = (UU, pU) => !(!xa(UU) || ! … [truncated]
+         if ("always" === UU.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = UU.config, this._persistence = UU.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = pU || dH, this._w … [truncated]
+         const cU = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * oa(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Uv.createLogger("session_idle_timeout_seconds"), 1800), UU.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + cU + "_window_id", this._primary_window_exists_storage_key = "ph_" + cU + "_primary_window_exists", this._canUseSessionStorage()) {
+           const UU = PH._parse(this._window_id_storage_key),
+             pU = PH._parse(this._primary_window_exists_storage_key);
+           UU && !pU ? this._windowId = UU : PH._remove(this._window_id_storage_key), PH._set(this._primary_window_exists_storage_key, !0)
+         }(null === (EU = this._config.bootstrap) || void 0 === EU ? void 0 : EU.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5859-L5860` → after: `L5743-L5746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5743-L5746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5743-L5746) · [Before (L5859-L5860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5859-L5860)

```diff
-       setVector4(DD, ED) {
-         this._cacheFloat4(DD, ED.x, ED.y, ED.z, ED.w) && (this.engine.setFloat4(this._uniforms[DD], ED.x, ED.y, ED.z, ED.w) || (this._valueCache[DD] = null))
+       _useCrossTabRefreshHardening() {
+         var UU;
+         const pU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
+         return xa(pU) && pU > 0
```

#### 292. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5862-L5863` → after: `L5748-L5749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5748-L5749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5748-L5749) · [Before (L5862-L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5862-L5863)

```diff
-       setQuaternion(DD, ED) {
-         this._cacheFloat4(DD, ED.x, ED.y, ED.z, ED.w) && (this.engine.setFloat4(this._uniforms[DD], ED.x, ED.y, ED.z, ED.w) || (this._valueCache[DD] = null))
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(wU) : (this._persistence.flush(), this._persistence.load())
```

#### 293. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5865-L5866` → after: `L5751-L5758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5751-L5758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5751-L5758) · [Before (L5865-L5866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5865-L5866)

```diff
-       setFloat4(DD, ED, aD, cD, mD) {
-         this._cacheFloat4(DD, ED, aD, cD, mD) && (this.engine.setFloat4(this._uniforms[DD], ED, aD, cD, mD) || (this._valueCache[DD] = null))
+       _flushPendingActivityTimestamp() {
+         var UU;
+         if (Pa(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, pU, aU] = this._getSessionId();
+         pU === this._sessionId && aU === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [wU]: [this._sessionActivityTimestamp, null !== (UU = this._sessionId) && void 0 !== UU ? UU : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 294. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5868-L5869` → after: `L5760-L5762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5760-L5762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5760-L5762) · [Before (L5868-L5869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5868-L5869)

```diff
-       setColor3(DD, ED) {
-         this._cacheFloat3(DD, ED.r, ED.g, ED.b) && (this.engine.setFloat3(this._uniforms[DD], ED.r, ED.g, ED.b) || (this._valueCache[DD] = null))
+       _freshestActivityTimestamp() {
+         const [UU] = this._getSessionId(), pU = xa(UU) ? UU : 0, aU = xa(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(pU, aU)
```

#### 295. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5871-L5872` → after: `L5764-L5765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5764-L5765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5764-L5765) · [Before (L5871-L5872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5871-L5872)

```diff
-       setColor4(DD, ED, aD) {
-         this._cacheFloat4(DD, ED.r, ED.g, ED.b, aD) && (this.engine.setFloat4(this._uniforms[DD], ED.r, ED.g, ED.b, aD) || (this._valueCache[DD] = null))
+       _isSessionIdleAfterCrossTabRefresh(UU) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(UU, this._freshestActivityTimestamp())
```

#### 296. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5874-L5875` → after: `L5767-L5769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5767-L5769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5767-L5769) · [Before (L5874-L5875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5874-L5875)

```diff
-       setDirectColor4(DD, ED) {
-         this._cacheFloat4(DD, ED.r, ED.g, ED.b, ED.a) && (this.engine.setFloat4(this._uniforms[DD], ED.r, ED.g, ED.b, ED.a) || (this._valueCache[DD] = null))
+       _getSessionId() {
+         const UU = this._persistence.props[wU];
+         return Ta(UU) && 2 === UU.length && UU.push(UU[0]), UU || [0, null, 0]
```

#### 297. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5877-L5878` → after: `L5771-L5772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5771-L5772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5771-L5772) · [Before (L5877-L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5877-L5878)

```diff
-       _getVertexShaderCode() {
-         return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 298. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5880-L5881` → after: `L5774-L5805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5774-L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5774-L5805) · [Before (L5880-L5881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5880-L5881)

```diff
-       _getFragmentShaderCode() {
-         return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
+       setBootstrapSessionId(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const aU = function(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const aU = (UU => {
+               const pU = UU.replace(/-/g, "");
+               if (32 !== pU.length) throw new Error("Not a valid UUID");
+               if ("7" !== pU[12]) throw new Error("Not a UUIDv7");
+               return parseInt(pU.substring(0, 12), 16)
+             })(UU);
+             return aU > pU + 6e4 ? void Uv.error("Bootstrap sessionID cannot be in the future") : aU
+           } catch (UU) {
+             return void Uv.error("Invalid sessionID in bootstrap", UU)
+           }
+         }(UU);
+ ... (16 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5883-L5900` → after: `L5807-L5876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5807-L5876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5807-L5876) · [Before (L5883-L5900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5883-L5900)

```diff
-     }
-     var mD = aD(44133);
-     const kD = new WeakMap,
-       TD = {
-         _webGLVersion: 2,
-         cachedPipelines: {}
-       };
- 
-     function vD(DD) {
-       let ED = kD.get(DD);
-       if (!ED) {
-         if (!DD) return TD;
-         ED = {
-           _webGLVersion: DD.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: DD,
-           parallelShaderCompile: DD.getExtension("KHR_parallel_shader_compile") || void 0,
- ... (2 more removed lines; see GitHub link above)
+       checkAndGetSessionAndWindowId() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const EU = pU || (new Date).getTime(),
+           cU = this._sessionId;
+         if (aU) this._lastCookieSyncTimestamp = EU;
+         else if (Pa(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > EU || EU - this._lastCookieSyncTimestamp >= 1e3) {
+           var XU, dU;
+           null === (XU = (dU = this._persistence).syncCookieProperties) || void 0 === XU || XU.call(dU), this._lastCookieSyncTimestamp = EU
+         }
+         let [, HU, sU] = this._getSessionId();
+         const hU = !la(cU) && HU !== cU,
+           DU = this._freshestActivityTimestamp();
+         let vU = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5902-L5913` → after: `L5878-L5888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5878-L5888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5878-L5888) · [Before (L5902-L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5902-L5913)

```diff
-       return ED
-     }
- 
-     function nD(DD) {
-       kD.delete(DD)
-     }
- 
-     function sD(DD, ED, aD, cD, mD, kD) {
-       const TD = vD(cD);
-       kD || (kD = TD._createShaderProgramInjection ?? yD);
-       return kD(DD, VD(ED, "vertex", cD, TD._contextWasLost), VD(aD, "fragment", cD, TD._contextWasLost), cD, mD, TD.validateShaderPrograms)
-     }
+     };
+     const Ev = function(UU, pU) {
+       if (!UU) return !1;
+       const aU = UU.userAgent;
+       if (aU && ka(aU, pU)) return !0;
+       try {
+         const aU = null == UU ? void 0 : UU.userAgentData;
+         if ((null == aU ? void 0 : aU.brands) && aU.brands.some((UU => ka(null == UU ? void 0 : UU.brand, pU)))) return !0
+       } catch (UU) {}
+       return !!UU.webdriver
+     };
```

#### 301. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5915-L5921` → after: `L5890-L5899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5890-L5899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5890-L5899) · [Before (L5915-L5921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5915-L5921)

```diff
-     function ID(DD, ED, aD, cD, mD) {
-       let kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         TD = arguments.length > 6 ? arguments[6] : void 0;
-       const nD = vD(mD);
-       TD || (TD = nD._createShaderProgramInjection ?? yD);
-       const sD = nD._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
-       return TD(DD, jD(ED, "vertex", cD, sD, mD, nD._contextWasLost), jD(aD, "fragment", cD, sD, mD, nD._contextWasLost), mD, kD, nD.validateShaderPrograms)
+     function cv() {
+       return (cv = ta((function*() {
+         const UU = null == Op ? void 0 : Op.userAgentData;
+         if (null == UU ? void 0 : UU.getHighEntropyValues) try {
+           const pU = yield UU.getHighEntropyValues(["model"]), aU = null == pU ? void 0 : pU.model;
+           return Ra(aU) && aU.length > 0 ? aU : void 0
+         } catch (UU) {
+           return void Sd.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", UU)
+         }
+       }))).apply(this, arguments)
```

#### 302. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5925-L5934` → after: `L5903-L5904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5903-L5904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5903-L5904) · [Before (L5925-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5925-L5934)

```diff
-       const aD = new cD,
-         mD = vD(DD);
-       return mD.parallelShaderCompile && !mD.disableParallelShaderCompile && (aD.isParallelCompiled = !0), aD.context = mD._context, aD
-     }
- 
-     function yD(DD, ED, aD, cD) {
-       let mD = arguments.length > 5 ? arguments[5] : void 0;
-       const kD = cD.createProgram();
-       if (DD.program = kD, !kD) throw new Error("Unable to create program");
-       return cD.attachShader(kD, ED), cD.attachShader(kD, aD), cD.linkProgram(kD), DD.context = cD, DD.vertexShader = ED, DD.fragmentShader = aD, DD.isParallelCompiled || CD(DD, cD, mD), kD
+       let aU = `$survey_${pU}/${UU.id}`;
+       return UU.current_iteration && UU.current_iteration > 0 && (aU = `$survey_${pU}/${UU.id}/${UU.current_iteration}`), aU
```

#### 303. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5937-L5941` → after: `L5907-L5909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5907-L5909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5907-L5909) · [Before (L5937-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5937-L5941)

```diff
-     function SD(DD, ED, aD) {
-       const cD = DD;
-       if (cD._isDisposed) return !1;
-       const mD = vD(ED);
-       return !!(mD && mD.parallelShaderCompile && mD.parallelShaderCompile.COMPLETION_STATUS_KHR && cD.program && ED.getProgramParameter(cD.program, mD.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (CD(cD, ED, aD), !0)
+     function dv(UU) {
+       var pU;
+       return !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.events) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length)
```

#### 304. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5943-L5965` → after: `L5911-L5923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5911-L5923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5911-L5923) · [Before (L5943-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5943-L5965)

```diff
- 
-     function CD(DD, ED, aD) {
-       const cD = DD.context,
-         mD = DD.vertexShader,
-         kD = DD.fragmentShader,
-         TD = DD.program;
-       if (!cD.getProgramParameter(TD, cD.LINK_STATUS)) {
-         if (!ED.getShaderParameter(mD, ED.COMPILE_STATUS)) {
-           const aD = ED.getShaderInfoLog(mD);
-           if (aD) throw DD.vertexCompilationError = aD, new Error("VERTEX SHADER " + aD)
-         }
-         if (!ED.getShaderParameter(kD, ED.COMPILE_STATUS)) {
-           const aD = ED.getShaderInfoLog(kD);
-           if (aD) throw DD.fragmentCompilationError = aD, new Error("FRAGMENT SHADER " + aD)
-         }
-         const aD = cD.getProgramInfoLog(TD);
- ... (7 more removed lines; see GitHub link above)
+     const Hv = (UU, pU) => {
+         if (!(UU => {
+             try {
+               new RegExp(UU)
+             } catch (UU) {
+               return !1
+             }
+             return !0
+           })(pU)) return !1;
+         try {
+           return new RegExp(pU).test(UU)
+         } catch (UU) {
+           return !1
```

#### 305. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5967-L5994` → after: `L5925-L5942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5925-L5942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5925-L5942) · [Before (L5967-L5994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5967-L5994)

```diff
-       }
-       cD.deleteShader(mD), cD.deleteShader(kD), DD.vertexShader = void 0, DD.fragmentShader = void 0, DD.onCompiled && (DD.onCompiled(), DD.onCompiled = void 0)
-     }
- 
-     function FD(DD, ED, aD, cD, mD, kD, TD, nD, uD) {
-       let yD = arguments.length > 10 ? arguments[10] : void 0,
-         SD = arguments.length > 11 ? arguments[11] : void 0,
-         CD = arguments.length > 12 ? arguments[12] : void 0;
-       const FD = vD(DD.context);
-       SD || (SD = FD.createRawShaderProgramInjection ?? sD), CD || (CD = FD.createShaderProgramInjection ?? ID);
-       const jD = DD;
-       jD.program = cD ? SD(jD, ED, aD, jD.context, uD) : CD(jD, ED, aD, nD, jD.context, uD), jD.program.__SPECTOR_rebuildProgram = TD, yD()
-     }
- 
-     function jD(DD, ED, aD, cD, kD, TD) {
-       return VD((0, mD.c)(DD, aD, cD), ED, kD, TD)
- ... (12 more removed lines; see GitHub link above)
+       },
+       sv = UU => UU.toLowerCase(),
+       hv = {
+         exact: (UU, pU) => pU.some((pU => UU.some((UU => pU === UU)))),
+         is_not: (UU, pU) => pU.every((pU => UU.every((UU => pU !== UU)))),
+         regex: (UU, pU) => pU.some((pU => UU.some((UU => Hv(pU, UU))))),
+         not_regex: (UU, pU) => pU.every((pU => UU.every((UU => !Hv(pU, UU))))),
+         icontains: (UU, pU) => pU.map(sv).some((pU => UU.map(sv).some((UU => pU.includes(UU))))),
+         not_icontains: (UU, pU) => pU.map(sv).every((pU => UU.map(sv).every((UU => !pU.includes(UU))))),
+         gt: (UU, pU) => pU.some((pU => {
+           const aU = parseFloat(pU);
+           return !isNaN(aU) && UU.some((UU => aU > parseFloat(UU)))
+         })),
+         lt: (UU, pU) => pU.some((pU => {
+           const aU = parseFloat(pU);
+           return !isNaN(aU) && UU.some((UU => aU < parseFloat(UU)))
+ ... (2 more added lines; see GitHub link above)
```

#### 306. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5997` → after: `L5945-L5951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5945-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5945-L5951) · [Before (L5997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L5997)

```diff
-       ED.useProgram(DD)
+       return !UU || Object.entries(UU).every((UU => {
+         let [aU, EU] = UU;
+         const cU = null == pU ? void 0 : pU[aU];
+         if (null == cU) return !1;
+         const XU = hv[EU.operator];
+         return !!XU && XU(EU.values.map(String), [String(cU)])
+       }))
```

#### 307. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6000-L6006` → after: `L5954-L5959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5954-L5959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5954-L5959) · [Before (L6000-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6000-L6006)

```diff
-     function bD(DD, ED) {
-       const aD = DD;
-       if (!aD.isParallelCompiled) return void ED(DD);
-       const cD = aD.onCompiled;
-       aD.onCompiled = () => {
-         cD?.(), ED(DD)
-       }
+     function vv(UU, pU, aU) {
+       return es({
+         distinct_id: UU,
+         userPropertiesToSet: pU,
+         userPropertiesToSetOnce: aU
+       })
```

#### 308. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6008-L6021` → after: `L5961-L5967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5961-L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5961-L5967) · [Before (L6008-L6021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6008-L6021)

```diff
-   },
-   44092: (DD, ED, aD) => {
-     aD.d(ED, {
-       ThinEngine: () => wD
-     });
-     var cD = aD(44097),
-       mD = aD(44130),
-       kD = aD(44162),
-       TD = aD(44187),
-       vD = aD(44106),
-       nD = aD(44127);
-     class sD {
-       constructor() {
-         this.shaderLanguage = 0
+     const Av = "custom",
+       nv = "i.posthog.com",
+       Mv = /^\/static\//,
+       Kv = ["/s/", "/e/", "/i/"];
+     var Vv = class {
+       constructor(UU) {
+         this._regionCache = {}, this.instance = UU
```

#### 309. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6023-L6028` → after: `L5969-L5971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5969-L5971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5969-L5971) · [Before (L6023-L6028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6023-L6028)

```diff
-       postProcessor(DD, ED, aD, cD, mD) {
-         if (mD.drawBuffersExtensionDisabled) {
-           const ED = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
-           DD = DD.replace(ED, "")
-         }
-         return DD
+       get apiHost() {
+         const UU = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === UU ? "https://us.i.posthog.com" : UU
```

#### 310. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6030-L6034` → after: `L5973-L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5973-L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5973-L5975) · [Before (L6030-L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6030-L6034)

```diff
-     }
-     const ID = /(flat\s)?\s*varying\s*.*/;
-     class uD {
-       constructor() {
-         this.shaderLanguage = 0
+       get flagsApiHost() {
+         const UU = this.instance.config.flags_api_host;
+         return UU ? UU.trim().replace(/\/$/, "") : this.apiHost
```

#### 311. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6036-L6037` → after: `L5977-L5980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5977-L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5977-L5980) · [Before (L6036-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6036-L6037)

```diff
-       attributeProcessor(DD) {
-         return DD.replace("attribute", "in")
+       get uiHost() {
+         var UU;
+         let pU = null === (UU = this.instance.config.ui_host) || void 0 === UU ? void 0 : UU.replace(/\/$/, "");
+         return pU || (pU = this.apiHost.replace(`.${nv}`, ".posthog.com")), "https://app.posthog.com" === pU ? "https://us.posthog.com" : pU
```

#### 312. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6039-L6040` → after: `L5982-L5983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5982-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5982-L5983) · [Before (L6039-L6040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6039-L6040)

```diff
-       varyingCheck(DD, ED) {
-         return ID.test(DD)
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Av), this._regionCache[this.apiHost]
```

#### 313. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6042-L6043` → after: `L5985-L5988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5985-L5988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5985-L5988) · [Before (L6042-L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6042-L6043)

```diff
-       varyingProcessor(DD, ED) {
-         return DD.replace("varying", ED ? "in" : "out")
+       _staticAssetHostOverride(UU) {
+         if (!Mv.test(UU)) return;
+         const pU = this.instance.config.asset_host;
+         return "string" == typeof pU && pU.trim().replace(/\/$/, "") || void 0
```

#### 314. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6045-L6054` → after: `L5990-L6013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5990-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L5990-L6013) · [Before (L6045-L6054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6045-L6054)

```diff
-       postProcessor(DD, ED, aD) {
-         const cD = -1 !== DD.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (DD = (DD = DD.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), aD) {
-           const aD = -1 !== DD.search(/layout *\(location *= *0\) *out/g),
-             mD = -1 !== ED.indexOf("#define DUAL_SOURCE_BLENDING"),
-             kD = mD ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           mD && (DD = "#extension GL_EXT_blend_func_extended : require\n" + DD), DD = (DD = (DD = (DD = (DD = (DD = (DD = DD.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           ED.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (DD = "invariant gl_Position;\n" + DD);
-           if (-1 !== ED.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + DD
+       _urlKey(UU) {
+         const pU = Qs(UU);
+         return pU ? pU.protocol + "//" + pU.host + pU.pathname : void 0
+       }
+       _prepareEndpoint(UU, pU, aU) {
+         if ("ui" === UU) return aU;
+         let EU = aU;
+         const cU = this.instance.config.rewriteRequestPath;
+         if (cU) {
+           var XU;
+           const UU = (null === (XU = Qs(aU)) || void 0 === XU ? void 0 : XU.href) || aU;
+           EU = cU(new URL(UU)).toString()
+         }
+         if (cU && "api" === UU && Kv.some((UU => 0 === pU.indexOf(UU)))) {
+           const UU = this._urlKey(EU);
+           if (UU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6058-L6091` → after: `L6017-L6037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6017-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6017-L6037) · [Before (L6058-L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6058-L6091)

```diff
-     }
-     var yD = aD(44193),
-       SD = aD(44205),
-       CD = aD(44210),
-       FD = aD(44072),
-       jD = aD(44133),
-       VD = aD(44121),
-       eD = aD(44214),
-       bD = aD(44179);
-     class WD {}
-     class wD extends kD.b {
-       get name() {
-         return this._name
-       }
-       set name(DD) {
-         this._name = DD
- ... (18 more removed lines; see GitHub link above)
+       isIngestionEndpoint(UU) {
+         const pU = this._ingestionEndpoints,
+           aU = this._urlKey(UU);
+         return (null == pU ? void 0 : pU.apiHost) === this.apiHost && pU.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!aU && pU.urls.has(aU)
+       }
+       endpointFor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (pU && (pU = "/" === pU[0] ? pU : `/${pU}`), "ui" === UU) return this._prepareEndpoint(UU, pU, this.uiHost + pU);
+         if ("flags" === UU) return this._prepareEndpoint(UU, pU, this.flagsApiHost + pU);
+         if ("assets" === UU) {
+           const aU = this._staticAssetHostOverride(pU);
+           if (aU) return this._prepareEndpoint(UU, pU, `${aU}${pU}`)
+         }
+         if (this.region === Av) return this._prepareEndpoint(UU, pU, this.apiHost + pU);
+         const aU = nv + pU;
+         switch (UU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6093-L6094` → after: `L6039-L6063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6039-L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6039-L6063) · [Before (L6093-L6094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6093-L6094)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+     };
+     const bv = jd("[Surveys]"),
+       Cv = UU => {
+         try {
+           const pU = (UU => ((UU, pU) => `seenSurvey_${function(UU){return UU.current_iteration&&UU.current_iteration>0?`${UU.id}_${UU.current_iteration}`:UU.id}(pU)}`)(0, UU))(UU);
+           if (localStorage.getItem(pU)) return;
+           localStorage.setItem(pU, "true")
+         } catch (UU) {
+           bv.error("Failed to persist survey seen state", UU)
+         }
+       },
+       rv = [Rh, Ph, Fh],
+       Tv = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: Yh
+ ... (9 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6096-L6129` → after: `L6065-L6098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6065-L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6065-L6098) · [Before (L6096-L6129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6096-L6129)

```diff
-       constructor(DD, ED, aD, cD) {
-         if (aD = aD || {}, super(ED ?? aD.antialias, aD, cD), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let kD;
-         if (DD.getContext) {
-           if (kD = DD, void 0 === aD.preserveDrawingBuffer && (aD.preserveDrawingBuffer = !1), void 0 === aD.xrCompatible && (aD.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const DD = navigator.userAgent;
-             for (const ED of wD.ExceptionList) {
-               const cD = ED.key,
-                 mD = ED.targets;
-               if (new RegExp(cD).test(DD)) {
-                 if (ED.capture && ED.captureConstraint) {
-                   const aD = ED.capture,
-                     cD = ED.captureConstraint,
-                     mD = new RegExp(aD).exec(DD);
-                   if (mD && mD.length > 0) {
- ... (18 more removed lines; see GitHub link above)
+       _loadScript(UU, pU) {
+         var aU, EU;
+         null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, UU, (UU => {
+           if (UU) return fv.error("failed to load script", UU);
+           pU()
+         }))
+       }
+       startIfEnabledOrStop() {
+         var UU;
+         for (const [cU, XU] of Object.entries(null !== (UU = this._instance.config.integrations) && void 0 !== UU ? UU : {})) {
+           var pU, aU, EU;
+           XU && !(null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.integrations) || void 0 === pU ? void 0 : pU[cU]) && this._loadScript(Wv[cU], (() => {
+             var UU;
+             null === (UU = sa.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.integrations) || void 0 === UU || null === (UU = UU[cU]) || void 0 === UU || UU.start(this._instance)
+           })), !XU && (null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (aU = aU.integrations) || void 0 === aU ? void 0 : aU[cU]) && (null === (EU = sa.__PosthogExtensions__) || void 0 === EU || null === (EU = EU.integrations) || void 0 === EU || null === (E … [truncated]
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6131-L6146` → after: `L6100-L6119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6100-L6119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6100-L6119) · [Before (L6131-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6131-L6146)

```diff
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, mD.C)(this._gl)
-             } : (this._onContextLost = DD => {
-               DD.preventDefault(), this._contextWasLost = !0, (0, mD.C)(this._gl), vD.b.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, kD.addEventListener("webglcontextrestored", this._onContextRestored, !1), aD.powerPreference = aD.powerPreference || "high-performance"), kD.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (aD.xrCompatible = !1), !aD.disableWebG … [truncated]
-             this._gl = kD.getContext("webgl2", aD) || kD.getContext("experimental-webgl2", aD), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (ID) {}
-           if (!this._gl) {
-             if (!kD) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = kD.getContext("webgl", aD) || kD.getContext("experimental-webgl", aD)
-             } catch (ID) {
-               throw new Error("WebGL not supported", {
-                 cause: ID
+           return aU
+         }
+         set(UU, pU) {
+           var aU;
+           null === (aU = this._instance.persistence) || void 0 === aU || aU.register("string" == typeof UU ? {
+             [UU]: pU
+           } : UU)
+         }
+         remove(UU) {
+           var pU;
+           null === (pU = this._instance.persistence) || void 0 === pU || pU.unregister(UU)
+         }
+       },
+       Zv = class {
+         constructor(UU) {
+           this.instance = UU, this._logger = Sd, this.kv = new Iv(UU), this.onEvent = UU => Lh(this.instance._addCaptureHook(((pU, aU) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6174-L6249` → after: `L6136-L6153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6136-L6153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6136-L6153) · [Before (L6174-L6249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6174-L6249)

```diff
-         return !0
-       }
-       _initGLContext() {
-         this._caps = {
-           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
-           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
-           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
-           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
-           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
-           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
-           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
-           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
-           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
-           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
-           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
-           shaderFloatPrecision: 0,
- ... (60 more removed lines; see GitHub link above)
+         get logger() {
+           return this._logger
+         }
+         get distinctId() {
+           return this.instance.get_distinct_id()
+         }
+         get anonymousId() {
+           var UU;
+           return null !== (UU = this.instance.get_property("$device_id")) && void 0 !== UU ? UU : this.distinctId
+         }
+         get deviceId() {
+           const UU = this.instance.get_property(lU);
+           return "string" == typeof UU ? UU : void 0
+         }
+         get library() {
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6252-L6255` → after: `L6156-L6158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6156-L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6156-L6158) · [Before (L6252-L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6252-L6255)

```diff
-         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
-         else {
-           const DD = this._gl.getExtension("WEBGL_depth_texture");
-           null != DD && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = DD.UNSIGNED_INT_24_8_WEBGL)
+         get initialPersonProperties() {
+           var UU, pU;
+           return null !== (UU = null === (pU = this.instance.persistence) || void 0 === pU ? void 0 : pU.get_initial_props()) && void 0 !== UU ? UU : {}
```

#### 321. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6257-L6261` → after: `L6160-L6161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6160-L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6160-L6161) · [Before (L6257-L6261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6257-L6261)

```diff
-         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
-         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
-         else {
-           const DD = this._gl.getExtension("OES_vertex_array_object");
-           null != DD && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = DD.createVertexArrayOES.bind(DD), this._gl.bindVertexArray = DD.bindVertexArrayOES.bind(DD), this._gl.deleteVertexArray = DD.deleteVertexArrayOES.bind(DD))
+         get groups() {
+           return this.instance.getGroups()
```

#### 322. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6263-L6266` → after: `L6163-L6189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6163-L6189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6163-L6189) · [Before (L6263-L6266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6263-L6266)

```diff
-         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
-         else {
-           const DD = this._gl.getExtension("ANGLE_instanced_arrays");
-           null != DD ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = DD.drawArraysInstancedANGLE.bind(DD), this._gl.drawElementsInstanced = DD.drawElementsInstancedANGLE.bind(DD), this._gl.vertexAttribDivisor = DD.vertexAttribDivisorANGLE.bind(DD)) : this._caps … [truncated]
+         get session() {
+           try {
+             var UU, pU, aU, EU, cU;
+             const XU = null === (UU = this.instance.sessionManager) || void 0 === UU ? void 0 : UU.checkAndGetSessionAndWindowId(!0);
+             return {
+               sessionId: null !== (pU = null == XU ? void 0 : XU.sessionId) && void 0 !== pU ? pU : "",
+               windowId: null !== (aU = null == XU ? void 0 : XU.windowId) && void 0 !== aU ? aU : "",
+               sessionStartTimestamp: null !== (EU = null == XU ? void 0 : XU.sessionStartTimestamp) && void 0 !== EU ? EU : 0,
+               lastActivityTimestamp: null !== (cU = null == XU ? void 0 : XU.lastActivityTimestamp) && void 0 !== cU ? cU : 0
+             }
+           } catch (UU) {
+             return {
+               sessionId: "",
+               windowId: "",
+               sessionStartTimestamp: 0,
+               lastActivityTimestamp: 0
+ ... (11 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6268-L6274` → after: `L6191-L6205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6191-L6205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6191-L6205) · [Before (L6268-L6274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6268-L6274)

```diff
-         if (this._gl.getShaderPrecisionFormat) {
-           const DD = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
-             ED = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
-           if (DD && ED && (this._caps.highPrecisionShaderSupported = 0 !== DD.precision && 0 !== ED.precision, this._caps.shaderFloatPrecision = Math.min(DD.precision, ED.precision)), !this._shouldUseHighPrecisionShader) {
-             const DD = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
-               ED = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
-             DD && ED && (this._caps.shaderFloatPrecision = Math.min(DD.precision, ED.precision))
+         getExtension(UU) {
+           let pU;
+           switch (UU) {
+             case Rv:
+             case "featureFlagsCommon":
+               pU = this.instance.featureFlags;
+               break;
+             case Fv:
+               pU = this.instance.logs;
+               break;
+             case Pv:
+               pU = this.instance.surveys;
+               break;
+             case lv:
+               pU = this.instance.autocapture
```

#### 324. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6276` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6207) · [Before (L6276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6276)

```diff
-           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
+           return pU
```

#### 325. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6278-L6295` → after: `L6209-L6477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6209-L6477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6209-L6477) · [Before (L6278-L6295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6278-L6295)

```diff
-         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
-         else {
-           const DD = this._gl.getExtension("EXT_blend_minmax");
-           null != DD && (this._caps.blendMinMax = !0, this._gl.MAX = DD.MAX_EXT, this._gl.MIN = DD.MIN_EXT)
-         }
-         if (!this._caps.supportSRGBBuffers) {
-           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-             SRGB: WebGL2RenderingContext.SRGB,
-             SRGB8: WebGL2RenderingContext.SRGB8,
-             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
-           };
-           else {
-             const DD = this._gl.getExtension("EXT_sRGB");
-             null != DD && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-               SRGB: DD.SRGB_EXT,
-               SRGB8: DD.SRGB_ALPHA_EXT,
- ... (2 more removed lines; see GitHub link above)
+         capture(UU, pU, aU) {
+           aU ? this.instance.capture(UU, pU, {
+             timestamp: aU.timestamp,
+             uuid: aU.uuid,
+             $set: aU.set,
+             $set_once: aU.setOnce
+           }) : this.instance.capture(UU, pU)
+         }
+         registerDynamicEventProperties(UU) {
+           return Lh(this.instance._registerExtensionEventProperties(UU))
+         }
+         sendRequest(UU) {
+           var pU = this;
+           return ta((function*(UU) {
+             let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             var EU;
+ ... (253 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6297-L6355` → after: `L6479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6479) · [Before (L6297-L6355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6297-L6355)

```diff
-           if (this._creationOptions) {
-             const DD = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== DD && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && DD)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let aD = 0; aD < this._maxSimultaneousTextures; aD++) this._nextFreeTextureSlots.push(aD);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
-       }
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
-           uniformBufferHardCheckMatrix: !1,
- ... (43 more removed lines; see GitHub link above)
+           return this._init(pU, aU, EU)
```

#### 327. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6357-L6380` → after: `L6481-L6540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6481-L6540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6481-L6540) · [Before (L6357-L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6357-L6380)

```diff
-       }
-       extractDriverInfo() {
-         const DD = this.getGlInfo();
-         return DD && DD.renderer ? DD.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(DD, ED, aD) {
-         let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const kD = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = kD;
- ... (8 more removed lines; see GitHub link above)
+         _init(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             aU = arguments.length > 2 ? arguments[2] : void 0;
+           var EU, cU, dU;
+           const HU = Ra(UU) ? UU.trim() : "";
+           if (!HU) return Sd.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var sU;
+           if (this.__loaded) return HU !== (null === (sU = this.config) || void 0 === sU ? void 0 : sU.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = kv(pU.defaults), pU.debug = this._checkLocalStorageForDebug(pU.debug), this._originalUserConfig = pU, this._triggered_notifs = [], pU.person_profiles ? this._initialPersonProfilesConfig = pU.person_profiles : pU.process_person && (this. … [truncated]
+           const hU = kv(pU.defaults),
+             DU = gv(pU),
+             vU = td({}, hU, DU, {
+               name: aU,
+               token: HU
+             });
+           Wa(hU.rageclick) && Wa(DU.rageclick) && (vU.rageclick = td({}, hU.rageclick, DU.rageclick)), Wa(hU.session_recording) && Wa(DU.session_recording) && (vU.session_recording = td({}, hU.session_recording, DU.session_recording)), this.set_config(vU), this.config.on_xhr_erro … [truncated]
+ ... (44 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6383` → after: `L6543-L6565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6543-L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6543-L6565) · [Before (L6383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6383)

```diff
-           ED && (this._gl.clearColor(DD.r, DD.g, DD.b, void 0 !== DD.a ? DD.a : 1), TD |= this._gl.COLOR_BUFFER_BIT)
+           if (VU) this.register_once({
+             distinct_id: Rp,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const UU = this.config.get_device_id(dH());
+             this.register_once({
+               distinct_id: UU,
+               $device_id: UU
+             }, ""), this.persistence.set_property(Cp, ep)
+           }
+           return wd(mp, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), wd(mp, "pageshow", (() => {
+             var UU;
+             this._isPageUnloading = !1, this._isShutdown || null === (UU = this._retryQueue) || void 0 === UU || UU.resume()
+ ... (7 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6385-L6391` → after: `L6567-L6569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6567-L6569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6567-L6569) · [Before (L6385-L6391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6385-L6391)

```diff
-         aD && (this.useReverseDepthBuffer ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), TD |= this._gl.DEPTH_BUFFER_BIT), cD && (this._gl.clearStencil(mD), TD |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(TD)
-       }
-       _clearColorAttachment(DD, ED, aD, cD) {
-         if ((0, eD.h)(aD)) {
-           const aD = (0, eD.i)(cD),
-             mD = aD ? wD._TempClearColorUint32 : wD._TempClearColorInt32;
-           return mD[0] = ED.r, mD[1] = ED.g, mD[2] = ED.b, mD[3] = ED.a, void(aD ? this._gl.clearBufferuiv(this._gl.COLOR, DD, mD) : this._gl.clearBufferiv(this._gl.COLOR, DD, mD))
+         _isSharedExtension(UU) {
+           const pU = UU;
+           return Ra(pU.name) && fa(pU.setup)
```

#### 330. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6393-L6504` → after: `L6571-L6585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6571-L6585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6571-L6585) · [Before (L6393-L6504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6393-L6504)

```diff
-         wD._TempClearColorFloat32[0] = ED.r, wD._TempClearColorFloat32[1] = ED.g, wD._TempClearColorFloat32[2] = ED.b, wD._TempClearColorFloat32[3] = ED.a, this._gl.clearBufferfv(this._gl.COLOR, DD, wD._TempClearColorFloat32)
-       }
-       _viewport(DD, ED, aD, cD) {
-         DD === this._viewportCached.x && ED === this._viewportCached.y && aD === this._viewportCached.z && cD === this._viewportCached.w || (this._viewportCached.x = DD, this._viewportCached.y = ED, this._viewportCached.z = aD, this._viewportCached.w = cD, this._gl.viewport(DD, E … [truncated]
-       }
-       endFrame() {
-         super.endFrame(), this._badOS && this.flushFramebuffer()
-       }
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
-       }
-       bindFramebuffer(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           aD = arguments.length > 2 ? arguments[2] : void 0,
-           cD = arguments.length > 3 ? arguments[3] : void 0,
-           mD = arguments.length > 4 ? arguments[4] : void 0,
- ... (96 more removed lines; see GitHub link above)
+         _enrollExtension(UU, pU) {
+           var aU = this;
+           this._isSharedExtension(UU) ? pU.push(ta((function*() {
+             try {
+               yield UU.setup(aU._getBrowserClientAdapter())
+             } catch (aU) {
+               Sd.error(`Failed to set up extension "${UU.name}"`, aU);
+               try {
+                 var pU;
+                 yield null === (pU = UU.dispose) || void 0 === pU ? void 0 : pU.call(UU)
+               } catch (pU) {
+                 Sd.error(`Failed to dispose extension "${UU.name}"`, pU)
+               }
+             }
+           }))) : this._extensions.push(UU)
```

#### 331. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6506-L6546` → after: `L6587-L6618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6587-L6618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6587-L6618) · [Before (L6506-L6546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6506-L6546)

```diff
-         return new Uint16Array(DD)
-       }
-       bindArrayBuffer(DD) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(DD, this._gl.ARRAY_BUFFER)
-       }
-       bindUniformBlock(DD, ED, aD) {
-         const cD = DD.program,
-           mD = this._gl.getUniformBlockIndex(cD, ED);
-         this._gl.uniformBlockBinding(cD, mD, aD)
-       }
-       bindIndexBuffer(DD) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(DD, this._gl.ELEMENT_ARRAY_BUFFER)
-       }
-       _bindBuffer(DD, ED) {
-         (this._vaoRecordInProgress || this._currentBoundBuffer[ED] !== DD) && (this._gl.bindBuffer(ED, DD ? DD.underlyingResource : null), this._currentBoundBuffer[ED] = DD)
-       }
- ... (25 more removed lines; see GitHub link above)
+         _enrollFeatureFlags() {
+           var pU, aU, EU, cU = this;
+           const XU = null !== (pU = null === (aU = this.config.__extensionClasses) || void 0 === aU ? void 0 : aU.featureFlags) && void 0 !== pU ? pU : null === (EU = UU.__defaultExtensionClasses) || void 0 === EU ? void 0 : EU.featureFlags;
+           var dU, HU, sU;
+           if (XU)
+             if (this.featureFlags && this.featureFlags instanceof XU || (null === (dU = this._featureFlagsReloadingUnsubscribe) || void 0 === dU || dU.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new XU(this)), fa(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const UU = this.featureFlags;
+                 ta((function*() {
+                   try {
+                     yield UU.setup(cU._getBrowserClientAdapter())
+                   } catch (pU) {
+                     Sd.error("Failed to set up feature flags", pU);
+ ... (16 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6548-L6566` → after: `L6620-L6638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6620-L6638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6620-L6638) · [Before (L6548-L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6548-L6566)

```diff
-       }
-       recordVertexArrayObject(DD, ED, aD, cD) {
-         const mD = this._gl.createVertexArray();
-         if (!mD) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(mD), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(DD, aD, cD), this.bindIndexBuffer(ED), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), mD
-       }
-       bindVertexArrayObject(DD, ED) {
-         this._cachedVertexArrayObject !== DD && (this._cachedVertexArrayObject = DD, this._gl.bindVertexArray(DD), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != ED && ED.is32Bits, this._mustWipeVertexAttributes = !0)
-       }
-       bindBuffersDirectly(DD, ED, aD, cD, mD) {
-         if (this._cachedVertexBuffers !== DD || this._cachedEffectForVertexBuffers !== mD) {
-           this._cachedVertexBuffers = DD, this._cachedEffectForVertexBuffers = mD;
-           const ED = mD.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let kD = 0;
-           for (let TD = 0; TD < ED; TD++)
- ... (3 more removed lines; see GitHub link above)
+         _initExtensions(pU) {
+           const aU = performance.now(),
+             EU = rc(rc({}, UU.__defaultExtensionClasses), this.config.__extensionClasses),
+             cU = [];
+           var XU, dU, HU, sU, hU, DU, vU, AU;
+           EU.exceptions && this._extensions.push(this.exceptions = null !== (XU = this.exceptions) && void 0 !== XU ? XU : new EU.exceptions(this)), EU.historyAutocapture && this._extensions.push(this.historyAutocapture = new EU.historyAutocapture(this)), EU.tracingHeaders && thi … [truncated]
+             this.scrollManager.startMeasuringScrollPosition()
+           })), EU.autocapture && this._enrollExtension(this.autocapture = new EU.autocapture(this), cU), EU.surveys && this._enrollExtension(this.surveys = null !== (dU = this.surveys) && void 0 !== dU ? dU : new EU.surveys(this), cU), EU.logs && this._enrollExtension(this.logs = … [truncated]
+             UU.initialize && cU.push((() => {
+               var pU;
+               null === (pU = UU.initialize) || void 0 === pU || pU.call(UU)
+             }))
+           })), cU.push((() => {
+             if (this._pendingRemoteConfig) {
+               const UU = this._pendingRemoteConfig;
+               this._pendingRemoteConfig = void 0, this._extensions.forEach((pU => {
+ ... (3 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6569-L6583` → after: `L6642-L6658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6642-L6658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6642-L6658) · [Before (L6569-L6583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6569-L6583)

```diff
-         this._bindIndexBufferWithCache(ED)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
-       }
-       bindBuffers(DD, ED, aD, cD) {
-         this._cachedVertexBuffers === DD && this._cachedEffectForVertexBuffers === aD || (this._cachedVertexBuffers = DD, this._cachedEffectForVertexBuffers = aD, this._bindVertexBuffersAttributes(DD, aD, cD)), this._bindIndexBufferWithCache(ED)
-       }
-       unbindInstanceAttributes() {
-         let DD;
-         for (let ED = 0, aD = this._currentInstanceLocations.length; ED < aD; ED++) {
-           const aD = this._currentInstanceBuffers[ED];
-           DD != aD && aD.references && (DD = aD, this.bindArrayBuffer(aD));
-           const cD = this._currentInstanceLocations[ED];
-           this._gl.vertexAttribDivisor(cD, 0)
+         _processInitTaskQueue(UU, pU) {
+           for (; UU.length > 0;) {
+             if (this.config.__preview_deferred_init_extensions && performance.now() - pU >= 30 && UU.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
+               this._extensionInitTimeout = void 0, this._processInitTaskQueue(UU, pU)
+             }), 0));
+             const aU = UU.shift();
+             if (aU) try {
+               aU()
+             } catch (UU) {
+               Sd.error("Error initializing extension:", UU)
+             }
+           }
+           const aU = Math.round(performance.now() - pU);
+           this.register_for_session({
+             [Pp]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [Ip]: aU
+ ... (1 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6585-L6601` → after: `L6660-L6667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6660-L6667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6660-L6667) · [Before (L6585-L6601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6585-L6601)

```diff
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
-       }
-       releaseVertexArrayObject(DD) {
-         this._gl.deleteVertexArray(DD)
-       }
-       _releaseBuffer(DD) {
-         return DD.references--, 0 === DD.references && (this._deleteBuffer(DD), !0)
-       }
-       _deleteBuffer(DD) {
-         this._gl.deleteBuffer(DD.underlyingResource)
-       }
-       updateAndBindInstancesBuffer(DD, ED, aD) {
-         if (this.bindArrayBuffer(DD), ED && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ED), void 0 !== aD[0].index) this.bindInstancesBuffer(DD, aD, !0);
-         else
-           for (let cD = 0; cD < 4; cD++) {
-             const ED = aD[cD];
- ... (1 more removed lines; see GitHub link above)
+         _onRemoteConfig(UU) {
+           if (!Ua || !Ua.body) return Sd.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(UU)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = UU), this._lastRemoteConfig = UU, this.compression = void 0, UU.ok) {
+             var pU;
+             const aU = UU.config;
+             aU.supportedCompression && !this.config.disable_compression && (this.compression = na(aU.supportedCompression, Wh.GZipJS) ? Wh.GZipJS : na(aU.supportedCompression, Wh.Base64) ? Wh.Base64 : void 0), (null === (pU = aU.analytics) || void 0 === pU ? void 0 : pU.endpoint) … [truncated]
```

#### 335. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6603-L6610` → after: `L6669-L6680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6669-L6680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6669-L6680) · [Before (L6603-L6610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6603-L6610)

```diff
-       }
-       bindInstancesBuffer(DD, ED) {
-         let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(DD);
-         let cD = 0;
-         if (aD)
-           for (let mD = 0; mD < ED.length; mD++) {
-             cD += 4 * ED[mD].attributeSize
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : tp
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", UU), this._extensions.forEach((pU => {
+             var aU;
+             return null === (aU = pU.onRemoteConfig) || void 0 === aU ? void 0 : aU.call(pU, UU)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (UU) {
+             Sd.critical("`loaded` function failed", UU)
```

#### 336. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6612-L6614` → after: `L6682-L6689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6682-L6689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6682-L6689) · [Before (L6612-L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6612-L6614)

```diff
-         for (let mD = 0; mD < ED.length; mD++) {
-           const aD = ED[mD];
-           void 0 === aD.index && (aD.index = this._currentEffect.getAttributeLocationByName(aD.attributeName)), aD.index < 0 || (this._vertexAttribArraysEnabled[aD.index] || (this._gl.enableVertexAttribArray(aD.index), this._vertexAttribArraysEnabled[aD.index] = !0), this._vertex … [truncated]
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == pa ? void 0 : pa.hostname)) {
+             const UU = pa.hostname,
+               pU = this.config.internal_or_test_user_hostname;
+             ("string" == typeof pU ? UU === pU : pU.test(UU)) && this.setInternalOrTestUser()
+           }
+           this.config.capture_pageview && setTimeout((() => {
+             (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
+           }), 1), this._remoteConfigLoader = new th(this), this._remoteConfigLoader.load()
```

#### 337. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6616-L6720` → after: `L6691-L6693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6691-L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6691-L6693) · [Before (L6616-L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6616-L6720)

```diff
-       }
-       disableInstanceAttributeByName(DD) {
-         if (!this._currentEffect) return;
-         const ED = this._currentEffect.getAttributeLocationByName(DD);
-         this.disableInstanceAttribute(ED)
-       }
-       disableInstanceAttribute(DD) {
-         let ED, aD = !1;
-         for (; - 1 !== (ED = this._currentInstanceLocations.indexOf(DD));) this._currentInstanceLocations.splice(ED, 1), this._currentInstanceBuffers.splice(ED, 1), aD = !0;
-         aD && (this._gl.vertexAttribDivisor(DD, 0), this.disableAttributeByIndex(DD))
-       }
-       disableAttributeByIndex(DD) {
-         this._gl.disableVertexAttribArray(DD), this._vertexAttribArraysEnabled[DD] = !1, this._currentBufferPointers[DD].active = !1
-       }
-       draw(DD, ED, aD, cD) {
-         this.drawElementsType(DD ? 0 : 1, ED, aD, cD)
- ... (89 more removed lines; see GitHub link above)
+         _start_queue_if_opted_in() {
+           var UU;
+           this.is_capturing() && this.config.request_batching && (null === (UU = this._requestQueue) || void 0 === UU || UU.enable())
```

#### 338. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6722-L6756` → after: `L6695-L6696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6695-L6696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6695-L6696) · [Before (L6722-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6722-L6756)

```diff
-         const ED = (0, mD.w)(this._gl, DD);
-         return ED.engine = this, ED
-       }
-       createMaterialContext() {}
-       createDrawContext() {}
-       _finalizePipelineContext(DD) {
-         return (0, mD.l)(DD, this._gl, this.validateShaderPrograms)
-       }
-       _preparePipelineContextAsync(DD, ED, aD, cD, kD, TD, vD, nD, sD, ID, uD) {
-         const yD = (0, mD.D)(this._gl);
-         return yD._contextWasLost = this._contextWasLost, yD.validateShaderPrograms = this.validateShaderPrograms, yD._createShaderProgramInjection = this._createShaderProgram.bind(this), yD.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), yD.createShader … [truncated]
-       }
-       _createShaderProgram(DD, ED, aD, cD) {
-         let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, mD.d)(DD, ED, aD, cD, kD)
-       }
- ... (19 more removed lines; see GitHub link above)
+         _dom_loaded() {
+           this.is_capturing() && ed(this.__request_queue, (UU => this._send_retriable_request(UU))), this.__request_queue = [], this._start_queue_if_opted_in()
```

#### 339. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6758-L6848` → after: `L6698-L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6698-L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6698-L6702) · [Before (L6758-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6758-L6848)

```diff
-         return aD
-       }
-       enableEffect(DD) {
-         (DD = null !== DD && (0, TD.c)(DD) ? DD.effect : DD) && DD !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(DD), this._currentEffect = DD, DD.onBind && DD.onBind(DD), DD._onBindObservable && DD._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(DD, ED) {
-         return !!DD && (this._gl.uniform1i(DD, ED), !0)
-       }
-       setInt2(DD, ED, aD) {
-         return !!DD && (this._gl.uniform2i(DD, ED, aD), !0)
-       }
-       setInt3(DD, ED, aD, cD) {
-         return !!DD && (this._gl.uniform3i(DD, ED, aD, cD), !0)
-       }
-       setInt4(DD, ED, aD, cD, mD) {
-         return !!DD && (this._gl.uniform4i(DD, ED, aD, cD, mD), !0)
- ... (75 more removed lines; see GitHub link above)
+         _handle_unload() {
+           var UU, pU, aU, EU, cU, XU;
+           this._isPageUnloading = !0, null === (UU = this.surveys) || void 0 === UU || null === (pU = UU.handlePageUnload) || void 0 === pU || pU.call(UU), null === (aU = this.metrics) || void 0 === aU || aU.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapture … [truncated]
+             transport: "sendBeacon"
+           })
```

#### 340. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6850-L6902` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6704-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6704-L6705) · [Before (L6850-L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6850-L6902)

```diff
-       }
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
-       }
-       wipeCaches(DD) {
-         this.preventCacheWipeBetweenFrames && !DD || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), DD && (this._currentProgram = null, this.resetTexture … [truncated]
-       }
-       _getSamplingParameters(DD, ED) {
-         const aD = this._gl;
-         let cD = aD.NEAREST,
-           mD = aD.NEAREST,
-           kD = !1;
-         switch (DD) {
-           case 11:
-             cD = aD.LINEAR, mD = ED ? aD.LINEAR_MIPMAP_NEAREST : aD.LINEAR;
-             break;
- ... (37 more removed lines; see GitHub link above)
+         _send_request(UU) {
+           JD(this, UU)
```

#### 341. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6904-L6949` → after: `L6707-L6710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6707-L6710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6707-L6710) · [Before (L6904-L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6904-L6949)

```diff
-       }
-       _createTexture() {
-         const DD = this._gl.createTexture();
-         if (!DD) throw new Error("Unable to create texture");
-         return DD
-       }
-       _createHardwareTexture() {
-         return new CD.c(this._createTexture(), this._gl)
-       }
-       _createInternalTexture(DD, ED) {
-         let aD, cD, mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           kD = !1,
-           TD = 0,
-           nD = 3,
-           sD = 5,
-           ID = !1,
- ... (30 more removed lines; see GitHub link above)
+         _send_retriable_request(UU, pU) {
+           this._retryQueue ? this._retryQueue.retriableRequest(UU, pU) : this._send_request(pU ? rc(rc({}, UU), {}, {
+             transport: pU
+           }) : UU)
```

#### 342. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6951-L6984` → after: `L6712-L6744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6712-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6712-L6744) · [Before (L6951-L6984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L6951-L6984)

```diff
-         return WD
-       }
-       _getUseSRGBBuffer(DD, ED) {
-         return DD && this._caps.supportSRGBBuffers && (this.webGLVersion > 1 || ED)
-       }
-       createTexture(DD, ED, aD, cD) {
-         var mD = this;
-         let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           nD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           sD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           ID = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           uD = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           yD = arguments.length > 11 ? arguments[11] : void 0,
-           SD = arguments.length > 12 ? arguments[12] : void 0,
- ... (18 more removed lines; see GitHub link above)
+         _execute_array(UU) {
+           zv++;
+           try {
+             let pU;
+             const aU = [],
+               EU = [],
+               cU = [];
+             ed(UU, (UU => {
+               if (UU)
+                 if (pU = UU[0], Ta(pU)) cU.push(UU);
+                 else if (fa(UU)) try {
+                 UU.call(this)
+               } catch (pU) {
+                 Sd.error("Error executing queued PostHog call", UU, pU)
+               } else Ta(UU) && "alias" === pU ? aU.push(UU) : Ta(UU) && -1 !== pU.indexOf("capture") && fa(this[pU]) ? cU.push(UU) : EU.push(UU)
+             }));
+ ... (17 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7090-L7258` → after: `L6747-L6751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6747-L6751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6747-L6751) · [Before (L7090-L7258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7090-L7258)

```diff
-         if (DD.generateMipMaps) {
-           const kD = DD._hardwareTexture;
-           kD.memoryAllocated || (vD.texStorage2D(DD.isCube ? vD.TEXTURE_CUBE_MAP : vD.TEXTURE_2D, Math.floor(Math.log2(Math.max(aD, cD))) + 1, ED, DD.width, DD.height), kD.memoryAllocated = !0), this._gl.compressedTexSubImage2D(nD, TD, 0, 0, aD, cD, ED, mD)
-         } else this._gl.compressedTexImage2D(nD, TD, ED, aD, cD, 0, mD)
-       }
-       _uploadDataToTextureDirectly(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           mD = arguments.length > 4 ? arguments[4] : void 0,
-           kD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const TD = this._gl,
-           vD = this._getWebGLTextureType(DD.type),
-           nD = this._getInternalFormat(DD.format),
-           sD = void 0 === mD ? this._getRGBABufferInternalSizedFormat(DD.type, DD.format, DD._useSRGBBuffer) : this._getInternalFormat(mD, DD._useSRGBBuffer);
-         this._unpackFlipY(DD.invertY);
-         let ID = TD.TEXTURE_2D;
- ... (153 more removed lines; see GitHub link above)
+         push(pU) {
+           if (zv > 0 && Ta(pU) && Ra(pU[0])) {
+             const aU = UU.prototype[pU[0]];
+             fa(aU) && aU.apply(this, pU.slice(1))
+           } else this._execute_array([pU])
```

#### 344. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7260-L7267` → after: `L6753-L6771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6753-L6771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6753-L6771) · [Before (L7260-L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7260-L7267)

```diff
-         return !0
-       }
-       setTextureArray(DD, ED, aD, cD) {
-         if (void 0 !== DD && ED) {
-           this._textureUnits && this._textureUnits.length === aD.length || (this._textureUnits = new Int32Array(aD.length));
-           for (let ED = 0; ED < aD.length; ED++) {
-             const cD = aD[ED].getInternalTexture();
-             cD ? (this._textureUnits[ED] = DD + ED, cD._associatedChannel = DD + ED) : this._textureUnits[ED] = -1
+         get _facebookClickIdChannel() {
+           return {
+             property: IU,
+             persistenceKey: ZU,
+             cookieName: "_fbc",
+             pattern: ev,
+             register: (UU, pU) => {
+               var aU;
+               return null === (aU = this.persistence) || void 0 === aU ? void 0 : aU.register({
+                 [ZU]: {
+                   value: UU,
+                   delivered: pU
+                 }
+               })
+             },
+             unregister: () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7272-L7346` → after: `L6774-L6793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6774-L6793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6774-L6793) · [Before (L7272-L7346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7272-L7346)

```diff
-       }
-       _setAnisotropicLevel(DD, ED, aD) {
-         const cD = this._caps.textureAnisotropicFilterExtension;
-         11 !== ED.samplingMode && 3 !== ED.samplingMode && 2 !== ED.samplingMode && (aD = 1), cD && ED._cachedAnisotropicFilteringLevel !== aD && (this._setTextureParameterFloat(DD, cD.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(aD, this._caps.maxAnisotropy), ED), ED._cachedAnisotropicF … [truncated]
-       }
-       _setTextureParameterFloat(DD, ED, aD, cD) {
-         this._bindTextureDirectly(DD, cD, !0, !0), this._gl.texParameterf(DD, ED, aD)
-       }
-       _setTextureParameterInteger(DD, ED, aD, cD) {
-         cD && this._bindTextureDirectly(DD, cD, !0, !0), this._gl.texParameteri(DD, ED, aD)
-       }
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let DD = 0; DD < this._caps.maxVertexAttribs; DD++) this.disableAttributeByIndex(DD)
-         } else
- ... (59 more removed lines; see GitHub link above)
+         get _facebookBrowserIdChannel() {
+           return {
+             property: xU,
+             persistenceKey: zU,
+             cookieName: "_fbp",
+             pattern: Qv,
+             register: (UU, pU) => {
+               var aU;
+               return null === (aU = this.persistence) || void 0 === aU ? void 0 : aU.register({
+                 [zU]: {
+                   value: UU,
+                   delivered: pU
+                 }
+               })
+             },
+             unregister: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7348-L7428` → after: `L6795-L6813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6795-L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6795-L6813) · [Before (L7348-L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7348-L7428)

```diff
-         switch (DD) {
-           case 3:
-             return this._gl.BYTE;
-           case 0:
-             return this._gl.UNSIGNED_BYTE;
-           case 4:
-             return this._gl.SHORT;
-           case 5:
-             return this._gl.UNSIGNED_SHORT;
-           case 6:
-             return this._gl.INT;
-           case 7:
-             return this._gl.UNSIGNED_INT;
-           case 1:
-             return this._gl.FLOAT;
-           case 2:
- ... (65 more removed lines; see GitHub link above)
+         _getPersistedMetaIdentifier(UU) {
+           var pU;
+           const aU = null === (pU = this.persistence) || void 0 === pU ? void 0 : pU.get_property(UU.persistenceKey);
+           return Ra(aU) && UU.pattern.test(aU) ? {
+             value: aU,
+             delivered: !1
+           } : Wa(aU) && Ra(aU.value) && UU.pattern.test(aU.value) ? {
+             value: aU.value,
+             delivered: !0 === aU.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(UU, pU, aU) {
+           return pU === (null == aU ? void 0 : aU.value) ? {
+             value: pU,
+             pending: !aU.delivered
+           } : (UU.register(pU, !1), {
+ ... (3 more added lines; see GitHub link above)
```

#### 347. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7430-L7445` → after: `L6815-L7012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6815-L7012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L6815-L7012) · [Before (L7430-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7430-L7445)

```diff
-         return aD
-       }
-       _getRGBABufferInternalSizedFormat(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== ED) switch (ED) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return aD ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
-           }
-           return this._gl.RGBA
+         _readMetaCookie(UU) {
+           if (!this.config.save_campaign_params || this._inCookielessMode()) return;
+           const pU = UH(UU.cookieName);
+           return Ra(pU) && UU.pattern.test(pU) ? pU : void 0
+         }
+         _updateFacebookClickId(UU, pU, aU, EU) {
+           if (!this.persistence) return;
+           const cU = this._facebookClickIdChannel;
+           this.persistence.refreshKey(cU.persistenceKey);
+           const XU = this._getPersistedMetaIdentifier(cU);
+           if (EU) return void cU.unregister();
+           if (aU) return Ra(pU) && ev.test(pU) ? this._storeMetaIdentifier(cU, pU, XU) : void cU.unregister();
+           const dU = Ra(UU) && jv.test(UU) ? UU : void 0,
+             HU = this._readMetaCookie(cU);
+           return HU && ((UU, pU, aU) => {
+             const EU = UU.split(".");
+ ... (182 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7447-L7593` → after: `L7014-L7015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7014-L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7014-L7015) · [Before (L7447-L7593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7447-L7593)

```diff
-         switch (DD) {
-           case 3:
-             switch (ED) {
-               case 6:
-                 return this._gl.R8_SNORM;
-               case 7:
-                 return this._gl.RG8_SNORM;
-               case 4:
-                 return this._gl.RGB8_SNORM;
-               case 8:
-                 return this._gl.R8I;
-               case 9:
-                 return this._gl.RG8I;
-               case 10:
-                 return this._gl.RGB8I;
-               case 11:
- ... (131 more removed lines; see GitHub link above)
+         _addCaptureHook(UU) {
+           return this.on("eventCaptured", (pU => UU(pU.event, pU)))
```

#### 349. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7595-L7622` → after: `L7017-L7019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7017-L7019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7017-L7019) · [Before (L7595-L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7595-L7622)

```diff
-         return aD ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
-       }
-       readPixels(DD, ED, aD, cD) {
-         let mD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           kD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           TD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const nD = mD ? 4 : 3,
-           sD = mD ? this._gl.RGBA : this._gl.RGB,
-           ID = aD * cD * nD;
-         if (TD) {
-           if (TD.length < ID) return vD.b.Error(`Data buffer is too small to store the read pixels (${TD.length} should be more than ${ID})`), Promise.resolve(TD)
-         } else TD = new Uint8Array(ID);
-         return kD && this.flushFramebuffer(), this._gl.readPixels(DD, ED, aD, cD, sD, this._gl.UNSIGNED_BYTE, TD), Promise.resolve(TD)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
- ... (12 more removed lines; see GitHub link above)
+         getExtension(UU) {
+           var pU;
+           return null === (pU = this._browserClientAdapter) || void 0 === pU ? void 0 : pU.getExtension(UU)
```

#### 350. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7624-L7636` → after: `L7021-L7023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7021-L7023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7021-L7023) · [Before (L7624-L7636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7624-L7636)

```diff
-         return this._IsSupported
-       }
-       static get HasMajorPerformanceCaveat() {
-         if (null === this._HasMajorPerformanceCaveat) try {
-           const DD = kD.b._CreateCanvas(1, 1),
-             ED = DD.getContext("webgl", {
-               failIfMajorPerformanceCaveat: !0
-             }) || DD.getContext("experimental-webgl", {
-               failIfMajorPerformanceCaveat: !0
-             });
-           this._HasMajorPerformanceCaveat = !ED
-         } catch (DD) {
-           this._HasMajorPerformanceCaveat = !1
+         _getBrowserClientAdapter() {
+           var UU;
+           return null !== (UU = this._browserClientAdapter) && void 0 !== UU ? UU : this._browserClientAdapter = new Zv(this)
```

#### 351. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7638-L7870` → after: `L7025-L7031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7025-L7031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7025-L7031) · [Before (L7638-L7870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7638-L7870)

```diff
-         return this._HasMajorPerformanceCaveat
-       }
-     }
-     wD._TempClearColorUint32 = new Uint32Array(4), wD._TempClearColorInt32 = new Int32Array(4), wD._TempClearColorFloat32 = new Float32Array(4), wD.ExceptionList = [{
-       key: "Chrome/63.0",
-       capture: "63\\.0\\.3239\\.(\\d+)",
-       captureConstraint: 108,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/58",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/59",
-       capture: null,
- ... (217 more removed lines; see GitHub link above)
+         _registerExtensionEventProperties(UU) {
+           this._extensionEventPropertyProducers.push(UU);
+           let pU = !0;
+           return () => {
+             if (!pU) return;
+             pU = !1;
+             const aU = this._extensionEventPropertyProducers.indexOf(UU); - 1 !== aU && this._extensionEventPropertyProducers.splice(aU, 1)
```

#### 352. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7872-L7873` → after: `L7033-L7113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7033-L7113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7033-L7113) · [Before (L7872-L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7872-L7873)

```diff
-           getProjectionMatrix(DD, ED) {
-             return null
+         }
+         _processCookieIdentityChange() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var pU, aU, EU;
+           return !!(null === (pU = this.persistence) || void 0 === pU ? void 0 : pU.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (EU = this.sessionPersistence) || void 0 === EU || … [truncated]
+         }
+         calculateEventProperties(UU, pU, aU, EU, XU) {
+           if (aU = aU || new Date, !this.persistence || !this.sessionPersistence) return pU;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const dU = XU ? void 0 : this.persistence.remove_event_timer(UU);
+           let HU = rc({}, pU);
+           if (HU.token = this.config.token, HU.$config_defaults = this.config.defaults, this._inCookielessMode() && (HU[Fp] = !0), "$snapshot" === UU) {
+             const UU = rc(rc({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return HU.distinct_id = UU.distinct_id, (!Ra(HU.distinct_id) && !Za(HU.distinct_id) || Fa(HU.distinct_id)) && Sd.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), HU
+           }
+           const sU = function(UU, pU, aU) {
+ ... (65 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7875-L7876` → after: `L7115-L7125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7115-L7125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7115-L7125) · [Before (L7875-L7876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7875-L7876)

```diff
-           constructor(aD, mD, kD) {
-             super(aD, mD, !1), this.diffuse = ((0, cD.j)(this, ND), (0, cD.j)(this, GD, new TD.b(1, 1, 1))), this.specular = ((0, cD.j)(this, tD), (0, cD.j)(this, KD, new TD.b(1, 1, 1))), this.falloffType = ((0, cD.j)(this, HD), (0, cD.j)(this, QD, DD.FALLOFF_DEFAULT)), this.inte … [truncated]
+           this.sessionPropsManager && td(HU, this.sessionPropsManager.getSessionProps());
+           try {
+             var hU;
+             if (this.sessionRecording) {
+               const pU = this.sessionRecording.sdkDebugProperties,
+                 aU = !this._replayDebugPropertiesPaused && iv(UU);
+               for (const UU in pU)(aU || na(Gv, UU)) && (HU[UU] = pU[UU])
+             }
+             HU.$sdk_debug_retry_queue_size = null === (hU = this._retryQueue) || void 0 === hU ? void 0 : hU.length
+           } catch (UU) {
+             HU.$sdk_debug_error_capturing_properties = String(UU)
```

#### 354. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7878-L8450` → after: `L7127-L7169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7127-L7169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7127-L7169) · [Before (L7878-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L7878-L8450)

```diff
-           transferTexturesToEffect(DD, ED) {
-             return this
-           }
-           _bindLight(DD, ED, aD, cD) {
-             let mD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-             const kD = DD.toString();
-             let vD = !1;
-             if (this._uniformBuffer.bindToEffect(aD, "Light" + kD), this._renderId !== ED.getRenderId() || this._lastUseSpecular !== cD || !this._uniformBuffer.useUbo) {
-               this._renderId = ED.getRenderId(), this._lastUseSpecular = cD;
-               const DD = this.getScaledIntensity();
-               this.transferToEffect(aD, kD), this.diffuse.scaleToRef(DD, TD.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", TD.i.Color3[0], this.range, kD), cD && (this.specular.scaleToRef(DD, TD.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", TD. … [truncated]
-             }
-             if (this.transferTexturesToEffect(aD, kD), ED.shadowsEnabled && this.shadowEnabled && mD) {
-               const DD = this.getShadowGenerator(ED.activeCamera) ?? this.getShadowGenerator();
-               DD && (DD.bindShadowLight(kD, aD), vD = !0)
-             }
- ... (557 more removed lines; see GitHub link above)
+           let DU;
+           if (this.requestRouter.region === Av && (HU.$lib_custom_api_host = this.config.api_host), DU = "$pageview" !== UU || XU ? "$pageleave" !== UU || XU ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(aU) : this.pageViewManager.doPageView(aU, EU), HU = td … [truncated]
+             const UU = aU.getTime() - dU;
+             HU.$duration = parseFloat((UU / 1e3).toFixed(3))
+           }
+           da && this.config.opt_out_useragent_filter && (HU.$browser_type = this._is_bot() ? "bot" : "browser");
+           const vU = this.persistence.properties(),
+             AU = this.sessionPersistence.properties(),
+             nU = HU.$groups,
+             MU = vU.$groups;
+           Wa(nU) && !qa(nU) && (HU.$groups = rc(rc({}, Wa(MU) ? MU : {}), nU)), Qd(["$referrer", "$referring_domain"], (UU => {
+             UU in vU && delete AU[UU]
+           }));
+           const KU = {};
+           if (this._extensionEventPropertyProducers.length > 0)
+             for (const cU of this._extensionEventPropertyProducers.slice()) try {
+ ... (27 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8452-L8582` → after: `L7171-L7173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7171-L7173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7171-L7173) · [Before (L8452-L8582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8452-L8582)

```diff
-         return this._cachedSize
-       }
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
-       }
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
-       }
-       updateSamplingMode(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(DD, this._texture, this._texture.generateMipMaps && ED)
-       }
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
-       }
-       dispose() {
- ... (115 more removed lines; see GitHub link above)
+         register_once(UU, pU, aU) {
+           var EU;
+           null === (EU = this.persistence) || void 0 === EU || EU.register_once(UU, pU, aU)
```

#### 356. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8584-L8585` → after: `L7175-L7177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7175-L7177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7175-L7177) · [Before (L8584-L8585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8584-L8585)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+         register_for_session(UU) {
+           var pU, aU;
+           null === (pU = this.persistence) || void 0 === pU || pU.syncCookieProperties(), this._processCookieIdentityChange(), null === (aU = this.sessionPersistence) || void 0 === aU || aU.register(UU), Object.keys(UU).forEach((UU => this._sessionRegisteredPropKeys.add(UU))), th … [truncated]
```

#### 357. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8587-L8588` → after: `L7179-L7181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7179-L7181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7179-L7181) · [Before (L8587-L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8587-L8588)

```diff
-         set lodGenerationOffset(DD) {
-           this._texture && (this._texture._lodGenerationOffset = DD)
+         unregister(UU) {
+           var pU;
+           null === (pU = this.persistence) || void 0 === pU || pU.unregister(UU)
```

#### 358. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8590-L8591` → after: `L7183-L7185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7183-L7185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7183-L7185) · [Before (L8590-L8591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8590-L8591)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+         unregister_for_session(UU) {
+           var pU;
+           null === (pU = this.sessionPersistence) || void 0 === pU || pU.unregister(UU), this._sessionRegisteredPropKeys.delete(UU), this._persistSessionRegisteredPropKeys()
```

#### 359. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8593-L8594` → after: `L7187-L7190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7187-L7190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7187-L7190) · [Before (L8593-L8594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8593-L8594)

```diff
-         set lodGenerationScale(DD) {
-           this._texture && (this._texture._lodGenerationScale = DD)
+         _register_single(UU, pU) {
+           this.register({
+             [UU]: pU
+           })
```

#### 360. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8596-L8597` → after: `L7192-L7196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7192-L7196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7192-L7196) · [Before (L8596-L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8596-L8597)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         _clearSessionRegisteredProps() {
+           this._sessionRegisteredPropKeys.forEach((UU => {
+             var pU;
+             null === (pU = this.sessionPersistence) || void 0 === pU || pU.unregister(UU)
+           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
```

#### 361. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8599-L8600` → after: `L7198-L7203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7198-L7203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7198-L7203) · [Before (L8599-L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8599-L8600)

```diff
-         set linearSpecularLOD(DD) {
-           this._texture && (this._texture._linearSpecularLOD = DD)
+         _persistSessionRegisteredPropKeys() {
+           var UU;
+           if (!this._sessionRegisteredPropertiesStorageKey) return;
+           if ("memory" === this.config.persistence || (null === (UU = this.sessionPersistence) || void 0 === UU ? void 0 : UU._disabled) || !PH._is_supported()) return void PH._remove(this._sessionRegisteredPropertiesStorageKey);
+           const pU = [];
+           this._sessionRegisteredPropKeys.forEach((UU => pU.push(UU))), pU.length > 0 ? PH._set(this._sessionRegisteredPropertiesStorageKey, pU) : PH._remove(this._sessionRegisteredPropertiesStorageKey)
```

#### 362. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8602-L8603` → after: `L7205-L7207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7205-L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7205-L7207) · [Before (L8602-L8603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8602-L8603)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         getFeatureFlag(UU, pU) {
+           var aU;
+           return null === (aU = this.featureFlags) || void 0 === aU ? void 0 : aU.getFeatureFlag(UU, pU)
```

#### 363. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8605-L8606` → after: `L7209-L7211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7209-L7211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7209-L7211) · [Before (L8605-L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8605-L8606)

```diff
-         set irradianceTexture(DD) {
-           this._texture && (this._texture._irradianceTexture = DD)
+         getFeatureFlagPayload(UU) {
+           var pU;
+           return null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.getFeatureFlagPayload(UU)
```

#### 364. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8608-L8609` → after: `L7213-L7215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7213-L7215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7213-L7215) · [Before (L8608-L8609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8608-L8609)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, nD.b)()), this._uid
+         getFeatureFlagResult(UU, pU) {
+           var aU;
+           return null === (aU = this.featureFlags) || void 0 === aU ? void 0 : aU.getFeatureFlagResult(UU, pU)
```

#### 365. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8611-L8612` → after: `L7217-L7219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7217-L7219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7217-L7219) · [Before (L8611-L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8611-L8612)

```diff
-         toString() {
-           return this.name
+         getAllFeatureFlags() {
+           var UU, pU;
+           return null !== (UU = null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.getAllFeatureFlags()) && void 0 !== UU ? UU : []
```

#### 366. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8614-L8615` → after: `L7221-L7223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7221-L7223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7221-L7223) · [Before (L8614-L8615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8614-L8615)

```diff
-         getClassName() {
-           return "BaseTexture"
+         isFeatureEnabled(UU, pU) {
+           var aU, EU;
+           return null !== (aU = null === (EU = this.featureFlags) || void 0 === EU ? void 0 : EU.isFeatureEnabled(UU, pU)) && void 0 !== aU ? aU : null == pU ? void 0 : pU.defaultValue
```

#### 367. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8617-L8618` → after: `L7225-L7227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7225-L7227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7225-L7227) · [Before (L8617-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8617-L8618)

```diff
-         set onDispose(DD) {
-           this._onDisposeObserver && this.OED.remove(this._onDisposeObserver), this._onDisposeObserver = this.OED.add(DD)
+         reloadFeatureFlags() {
+           var UU;
+           null === (UU = this.featureFlags) || void 0 === UU || UU.reloadFeatureFlags()
```

#### 368. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8620-L8621` → after: `L7229-L7235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7229-L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7229-L7235) · [Before (L8620-L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8620-L8621)

```diff
-         get isBlocking() {
-           return !0
+         updateFlags(UU, pU, aU) {
+           var EU;
+           null === (EU = this.featureFlags) || void 0 === EU || EU.updateFlags(UU, pU, aU)
+         }
+         updateEarlyAccessFeatureEnrollment(UU, pU, aU) {
+           var EU;
+           null === (EU = this.featureFlags) || void 0 === EU || EU.updateEarlyAccessFeatureEnrollment(UU, pU, aU)
```

#### 369. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8623-L8624` → after: `L7237-L7241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7237-L7241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7237-L7241) · [Before (L8623-L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8623-L8624)

```diff
-         get loadingError() {
-           return this._loadingError
+         getEarlyAccessFeatures(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             aU = arguments.length > 2 ? arguments[2] : void 0;
+           var EU;
+           return null === (EU = this.featureFlags) || void 0 === EU ? void 0 : EU.getEarlyAccessFeatures(UU, pU, aU)
```

#### 370. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8626-L8627` → after: `L7243-L7244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7243-L7244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7243-L7244) · [Before (L8626-L8627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8626-L8627)

```diff
-         get errorObject() {
-           return this._errorObject
+         on(UU, pU) {
+           return this._internalEventEmitter.on(UU, pU)
```

#### 371. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8629-L8631` → after: `L7246-L7249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7246-L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7246-L7249) · [Before (L8629-L8631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8629-L8631)

```diff
-         constructor(ED) {
-           let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, cD.j)(this, RD), (0, cD.j)(this, XD, void 0)), this.name = ((0, cD.j)(this, oD), (0, cD.j)(this, LD, void 0)), this.displayName = ((0, cD.j)(this, xD), (0, cD.j)(this, iD, void 0)), this.metadata = ((0, cD.j)(this, zD), (0, cD.j)(this,  … [truncated]
+         onFeatureFlags(UU) {
+           return this.featureFlags ? this.featureFlags.onFeatureFlags(UU) : (UU([], {}, {
+             errorsLoading: !0
+           }), () => {})
```

#### 372. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8633-L8634` → after: `L7251-L7255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7251-L7255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7251-L7255) · [Before (L8633-L8634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8633-L8634)

```diff
-         ZED() {
-           return this._scene
+         onSurveysLoaded(UU) {
+           return this.surveys ? this.surveys.onSurveysLoaded(UU) : (UU([], {
+             isLoaded: !1,
+             error: Yv
+           }), () => {})
```

#### 373. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8636-L8637` → after: `L7257-L7259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7257-L7259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7257-L7259) · [Before (L8636-L8637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8636-L8637)

```diff
-         _getEngine() {
-           return this._engine
+         onSessionId(UU) {
+           var pU, aU;
+           return null !== (pU = null === (aU = this.sessionManager) || void 0 === aU ? void 0 : aU.onSessionId(UU)) && void 0 !== pU ? pU : () => {}
```

#### 374. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8639-L8640` → after: `L7261-L7266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7261-L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7261-L7266) · [Before (L8639-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8639-L8640)

```diff
-         getTextureMatrix() {
-           return TD.e.IdentityReadOnly
+         getSurveys(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getSurveys(UU, pU) : UU([], {
+             isLoaded: !1,
+             error: Yv
+           })
```

#### 375. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8642-L8643` → after: `L7268-L7273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7268-L7273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7268-L7273) · [Before (L8642-L8643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8642-L8643)

```diff
-         getReflectionTextureMatrix() {
-           return TD.e.IdentityReadOnly
+         getActiveMatchingSurveys(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getActiveMatchingSurveys(UU, pU) : UU([], {
+             isLoaded: !1,
+             error: Yv
+           })
```

#### 376. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8645-L8646` → after: `L7275-L7279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7275-L7279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7275-L7279) · [Before (L8645-L8646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8645-L8646)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         onActiveMatchingSurveysChanged(UU) {
+           return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(UU) : (UU([], {
+             isLoaded: !1,
+             error: Yv
+           }), () => {})
```

#### 377. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8648-L8649` → after: `L7281-L7283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7281-L7283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7281-L7283) · [Before (L8648-L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8648-L8649)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         renderSurvey(UU, pU) {
+           var aU;
+           null === (aU = this.surveys) || void 0 === aU || aU.renderSurvey(UU, pU)
```

#### 378. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8651-L8653` → after: `L7285-L7288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7285-L7288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7285-L7288) · [Before (L8651-L8653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8651-L8653)

```diff
-         scale(DD) {}
-         get canRescale() {
-           return !1
+         displaySurvey(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tv;
+           var aU;
+           null === (aU = this.surveys) || void 0 === aU || aU.displaySurvey(UU, pU)
```

#### 379. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8655-L8662` → after: `L7290-L7298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7290-L7298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7290-L7298) · [Before (L8655-L8662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8655-L8662)

```diff
-         _getFromCache(DD, ED, aD, cD, mD, kD) {
-           const TD = this._getEngine();
-           if (!TD) return null;
-           const vD = TD._getUseSRGBBuffer(!!mD, ED),
-             nD = TD.getLoadedTexturesCache();
-           for (let sD = 0; sD < nD.length; sD++) {
-             const TD = nD[sD];
-             if ((void 0 === mD || vD === TD._useSRGBBuffer) && (void 0 === cD || cD === TD.invertY) && TD.url === DD && TD.generateMipMaps === !ED && (!aD || aD === TD.samplingMode) && (void 0 === kD || kD === TD.isCube)) return TD.incrementReferences(), TD
+         cancelPendingSurvey(UU) {
+           var pU;
+           null === (pU = this.surveys) || void 0 === pU || pU.cancelPendingSurvey(UU)
+         }
+         canRenderSurvey(UU) {
+           var pU, aU;
+           return null !== (pU = null === (aU = this.surveys) || void 0 === aU ? void 0 : aU.canRenderSurvey(UU)) && void 0 !== pU ? pU : {
+             visible: !1,
+             disabledReason: Yv
```

#### 380. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8666-L8668` → after: `L7301-L7307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7301-L7307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7301-L7307) · [Before (L8666-L8668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8666-L8668)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         canRenderSurveyAsync(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var aU, EU;
+           return null !== (aU = null === (EU = this.surveys) || void 0 === EU ? void 0 : EU.canRenderSurveyAsync(UU, pU)) && void 0 !== aU ? aU : Promise.resolve({
+             visible: !1,
+             disabledReason: Yv
+           })
```

#### 381. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8670-L8715` → after: `L7309-L7321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7309-L7321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7309-L7321) · [Before (L8670-L8715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8670-L8715)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const DD = this.ZED();
-           DD && DD.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (30 more removed lines; see GitHub link above)
+         _validateIdentifyId(UU) {
+           return !UU || Fa(UU) ? (Sd.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === UU ? (Sd.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(UU, pU, aU) {
+           if (!this.__loaded || !this.persistence) return Sd.uninitializedWarning("posthog.identify");
+           if (Za(UU) && (UU = UU.toString(), Sd.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(UU)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const EU = this.get_distinct_id(),
+             cU = this.persistence.syncCookieProperties() && this.get_distinct_id() !== EU,
+             XU = this._processCookieIdentityChange(!1),
+             dU = this.persistence._beginCookieSyncSuppression();
+           let HU = !1;
```

#### 382. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8717-L8719` → after: `L7323-L7401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7323-L7401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7323-L7401) · [Before (L8717-L8719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8717-L8719)

```diff
-             return this._texture.isCube ? nD._readTexturePixelsSync(this._texture, TD, vD, DD, ED, aD, cD, mD) : nD._readTexturePixelsSync(this._texture, TD, vD, -1, ED, aD, cD, mD)
-           } catch (sD) {
-             return null
+             const EU = this.get_distinct_id();
+             this.register({
+               $user_id: UU
+             }), this.get_property("$device_id") || this.register_once({
+               $had_persisted_distinct_id: !0,
+               $device_id: EU
+             }, ""), UU !== EU && UU !== this.get_property("__alias") && (this.unregister(FU), this.register({
+               distinct_id: UU
+             }));
+             const dU = (this.persistence.get_property("$user_state") || "anonymous") === ep,
+               hU = UU !== EU,
+               DU = !hU && dU;
+             if (hU && dU) {
+               var sU;
+               const cU = this.config.reuseAnonymousId ? {
+                 distinct_id: UU
+ ... (63 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8722-L8723` → after: `L7407-L7410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7407-L7410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7407-L7410) · [Before (L8722-L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8722-L8723)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+         resetGroups() {
+           this.register({
+             $groups: {}
+           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
```

#### 384. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8725-L8726` → after: `L7412-L7415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7412-L7415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7412-L7415) · [Before (L8725-L8726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8725-L8726)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         setPersonPropertiesForFlags(UU) {
+           let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var aU;
+           null === (aU = this.featureFlags) || void 0 === aU || aU.setPersonPropertiesForFlags(UU, pU)
```

#### 385. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8728-L8729` → after: `L7417-L7420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7417-L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7417-L7420) · [Before (L8728-L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8728-L8729)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         resetPersonPropertiesForFlags() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var pU;
+           null === (pU = this.featureFlags) || void 0 === pU || pU.resetPersonPropertiesForFlags(UU)
```

#### 386. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8731-L8740` → after: `L7422-L7425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7422-L7425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7422-L7425) · [Before (L8731-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8731-L8740)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const DD = this._scene.textures.indexOf(this);
-             if (DD >= 0 && this._scene.textures.splice(DD, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const DD = this._parentContainer.textures.indexOf(this);
-               DD > -1 && this._parentContainer.textures.splice(DD, 1), this._parentContainer = null
-             }
-           }
-           this.OED.notifyObservers(this), this.OED.clear(), this.metadata = null, super.dispose()
+         setGroupPropertiesForFlags(UU) {
+           let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var aU;
+           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (aU = this.featureFlags) || void 0 === aU || aU.setGroupPropertiesForFlags(UU, pU))
```

#### 387. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8742-L8746` → after: `L7427-L7429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7427-L7429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7427-L7429) · [Before (L8742-L8746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8742-L8746)

```diff
-         serialize() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !DD) return null;
-           const ED = yD.c.Serialize(this);
-           return yD.c.AppendSerializedAnimations(this, ED), ED
+         resetGroupPropertiesForFlags(UU) {
+           var pU;
+           null === (pU = this.featureFlags) || void 0 === pU || pU.resetGroupPropertiesForFlags(UU)
```

#### 388. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8748-L8928` → after: `L7431-L7468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7431-L7468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7431-L7468) · [Before (L8748-L8928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8748-L8928)

```diff
-         static WhenAllReady(DD, ED) {
-           let aD = DD.length;
-           if (0 !== aD)
-             for (let cD = 0; cD < DD.length; cD++) {
-               const mD = DD[cD];
-               if (mD.isReady()) 0 === --aD && ED();
-               else {
-                 const DD = mD.onLoadObservable;
-                 DD ? DD.addOnce((() => {
-                   0 === --aD && ED()
-                 })) : 0 === --aD && ED()
-               }
-             } else ED()
-         }
-         static _IsScene(DD) {
-           return "Scene" === DD.getClassName()
- ... (165 more removed lines; see GitHub link above)
+         reset(UU) {
+           const pU = za(UU) ? UU : null == UU ? void 0 : UU.resetDeviceID,
+             aU = za(UU) || null == UU ? void 0 : UU.bootstrap;
+           this._reset(pU, !1, aU)
+         }
+         _reset(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             aU = arguments.length > 2 ? arguments[2] : void 0;
+           var EU, cU, XU, dU, HU, sU;
+           if (Sd.info("reset"), !this.__loaded) return Sd.uninitializedWarning("posthog.reset");
+           const hU = null == aU ? void 0 : aU.sessionID;
+           this.config.bootstrap = aU || (null === (EU = this._originalUserConfig) || void 0 === EU ? void 0 : EU.bootstrap) || {}, null === (cU = this.featureFlags) || void 0 === cU || null === (XU = cU.updateConfig) || void 0 === XU || XU.call(cU, this.config, this._shouldDisabl … [truncated]
+           const DU = this.get_property(lU),
+             vU = this.get_property(RU),
+             AU = this.get_property(tU);
+           null === (dU = this.sessionRecording) || void 0 === dU || dU.flushBeforeIdentityReset();
+ ... (22 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8930-L8941` → after: `L7470-L7476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7470-L7476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7470-L7476) · [Before (L8930-L8941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8930-L8941)

```diff
-           },
-           metadata: kD
-         }, hD, YD), (0, cD.g)(null, null, CD, {
-           kind: "field",
-           name: "_getAlphaFromRGB",
-           static: !1,
-           private: !1,
-           access: {
-             has: DD => "_getAlphaFromRGB" in DD,
-             get: DD => DD._getAlphaFromRGB,
-             set: (DD, ED) => {
-               DD._getAlphaFromRGB = ED
+             if (this.register({
+                 $last_posthog_reset: (new Date).toISOString()
+               }, 1), aU && (aU.distinctID && !this._inCookielessMode() && (null === (zU = this.persistence) || void 0 === zU || zU.set_property("$user_state", aU.isIdentifiedID ? "identified" : "anonymous"), this.register({
+                 distinct_id: aU.distinctID
+               })), null === (ZU = this.featureFlags) || void 0 === ZU || ZU.initialize(), !Ia(hU) && !(null === (xU = this.sessionManager) || void 0 === xU ? void 0 : xU.setBootstrapSessionId(hU, !0)))) {
+               const UU = rc({}, aU);
+               delete UU.sessionID, this.config.bootstrap = UU
```

#### 390. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8943-L8954` → after: `L7478-L7534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7478-L7534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7478-L7534) · [Before (L8943-L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8943-L8954)

```diff
-           },
-           metadata: kD
-         }, UD, pD), (0, cD.g)(null, null, FD, {
-           kind: "field",
-           name: "level",
-           static: !1,
-           private: !1,
-           access: {
-             has: DD => "level" in DD,
-             get: DD => DD.level,
-             set: (DD, ED) => {
-               DD.level = ED
+             delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, VU = !0
+           } finally {
+             var BU, uU;
+             this._isConsentTransition = KU, MU && (null === (BU = this.persistence) || void 0 === BU || null === (uU = BU._endCookieSyncSuppression) || void 0 === uU || uU.call(BU, VU))
+           }
+           this.reloadFeatureFlags()
+         }
+         shutdown(UU) {
+           var pU = this;
+           return ta((function*() {
+             if (!pU.__loaded) return void Sd.uninitializedWarning("posthog.shutdown");
+             pU._isShutdown = !0, clearTimeout(pU._extensionInitTimeout), pU._extensionInitTimeout = void 0;
+             const UU = pU._featureFlagsReloadingUnsubscribe;
+             pU._featureFlagsReloadingUnsubscribe = void 0;
+             for (const aU of [() => {
+                 var UU;
+ ... (41 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8956-L8967` → after: `L7536-L7597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7536-L7597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7536-L7597) · [Before (L8956-L8967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8956-L8967)

```diff
-           },
-           metadata: kD
-         }, gD, ZD), (0, cD.g)(null, null, jD, {
-           kind: "field",
-           name: "_coordinatesIndex",
-           static: !1,
-           private: !1,
-           access: {
-             has: DD => "_coordinatesIndex" in DD,
-             get: DD => DD._coordinatesIndex,
-             set: (DD, ED) => {
-               DD._coordinatesIndex = ED
+           }))()
+         }
+         setIdentity(UU, pU) {
+           var aU;
+           delete this.config.identity_claims, this.config.identity_distinct_id = UU, this.config.identity_hash = pU, this.alias(UU), null === (aU = this.conversations) || void 0 === aU || aU._onIdentityChanged()
+         }
+         clearIdentity() {
+           var UU;
+           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (UU = this.conversations) || void 0 === UU || UU._onIdentityCleared()
+         }
+         get_distinct_id() {
+           return this.get_property("distinct_id")
+         }
+         getGroups() {
+           return this.get_property("$groups") || {}
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 392. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8969-L9079` → after: `L7599-L7865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7599-L7865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7599-L7865) · [Before (L8969-L9079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L8969-L9079)

```diff
-           },
-           metadata: kD
-         }, OD, dD), (0, cD.g)(null, null, VD, {
-           kind: "field",
-           name: "optimizeUVAllocation",
-           static: !1,
-           private: !1,
-           access: {
-             has: DD => "optimizeUVAllocation" in DD,
-             get: DD => DD.optimizeUVAllocation,
-             set: (DD, ED) => {
-               DD.optimizeUVAllocation = ED
-             }
-           },
-           metadata: kD
-         }, DE, EE), (0, cD.g)(null, null, eD, {
- ... (95 more removed lines; see GitHub link above)
+             const WU = this._checkLocalStorageForDebug(this.config.debug);
+             var TU;
+             za(WU) && (this.config.debug = WU), za(this.config.debug) && (this.config.debug ? (XU.DEBUG = !0, nH._is_supported() && nH._set("ph_debug", !0), Sd.info("set_config", {
+               config: UU,
+               oldConfig: pU,
+               newConfig: rc({}, this.config)
+             })) : (XU.DEBUG = !1, nH._is_supported() && nH._remove("ph_debug"))), null === (aU = this.featureFlags) || void 0 === aU || null === (EU = aU.updateConfig) || void 0 === EU || EU.call(aU, this.config, this._shouldDisableFlags()), null === (cU = this.exceptionObserver) … [truncated]
+           }
+         }
+         _overrideSDKInfo(UU, pU) {
+           XU.LIB_NAME = UU, XU.LIB_VERSION = pU
+         }
+         startSessionRecording(UU) {
+           const pU = !0 === UU,
+             aU = {
+               sampling: pU || !!(null == UU ? void 0 : UU.sampling),
+ ... (251 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9081-L9082` → after: `L7867-L7965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7867-L7965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7867-L7965) · [Before (L9081-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9081-L9082)

```diff
-       set wrapU(DD) {
-         this._cachedWrapU = DD
+     };
+     const UA = "$copy_autocapture",
+       pA = jd("[AutoCapture]");
+ 
+     function aA(UU, pU) {
+       return pU.length > UU ? pU.slice(0, UU) + "..." : pU
+     }
+ 
+     function EA(UU) {
+       if (UU.previousElementSibling) return UU.previousElementSibling;
+       let pU = UU;
+       do {
+         pU = pU.previousSibling
+       } while (pU && !zH(pU));
+       return pU
+     }
+ ... (83 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9084-L9085` → after: `L7967-L8346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7967-L8346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L7967-L8346) · [Before (L9084-L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9084-L9085)

```diff
-       get wrapV() {
-         return this._cachedWrapV
+       return {
+         props: td((WU = aU.type, {
+           $event_type: WU,
+           $ce_version: 1
+         }), dU ? {} : {
+           $elements: MU
+         }, {
+           $elements_chain: (fU = MU, Ta(fU) ? function(UU) {
+             return UU.map((UU => {
+               var pU, aU;
+               let EU = "";
+               if (UU.tag_name && (EU += UU.tag_name), UU.attr_class) {
+                 UU.attr_class.sort();
+                 for (const pU of UU.attr_class) EU += `.${pU.replace(/"/g,"")}`
+               }
+               const cU = rc(rc(rc(rc({}, UU.text ? {
+ ... (364 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9087-L9088` → after: `L8348-L8397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8348-L8397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8348-L8397) · [Before (L9087-L9088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9087-L9088)

```diff
-       set wrapV(DD) {
-         this._cachedWrapV = DD
+     }
+     const vA = jd("[TracingHeaders]"),
+       AA = jd("[Web Vitals]"),
+       nA = 9e5,
+       MA = ["CLS", "FCP", "INP", "LCP"],
+       KA = ["INP", "LCP"],
+       VA = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       bA = "disabled",
+       CA = "lazy_loading",
+       rA = jd("[SessionRecording]"),
+       TA = [Zp, xp, zp, Bp, Yp, Np, Lp, Gp, Sp],
+       fA = jd("[Heatmaps]");
+ 
+     function WA(UU) {
+       return Wa(UU) && "clientX" in UU && "clientY" in UU && Za(UU.clientX) && Za(UU.clientY)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9090-L9091` → after: `L8399-L8403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8399-L8403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8399-L8403) · [Before (L9090-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9090-L9091)

```diff
-       get wrapR() {
-         return this._cachedWrapR
+       dispose() {
+         var UU, pU, aU, EU, cU;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, null === (pU = this._surveyEventReceiver) || void 0  … [truncated]
+           UU.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (cU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === cU || cU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 397. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9093-L9094` → after: `L8405-L8406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8405-L8406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8405-L8406) · [Before (L9093-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9093-L9094)

```diff
-       set wrapR(DD) {
-         this._cachedWrapR = DD
+       get _config() {
+         return this._configSource.get()
```

#### 398. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9096-L9097` → after: `L8408-L8409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8408-L8409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8408-L8409) · [Before (L9096-L9097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9096-L9097)

```diff
-       get anisotropicFilteringLevel() {
-         return this._cachedAnisotropicFilteringLevel
+       initialize() {
+         this.loadIfEnabled()
```

#### 399. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9099-L9100` → after: `L8411-L8454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8411-L8454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8411-L8454) · [Before (L9099-L9100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9099-L9100)

```diff
-       set anisotropicFilteringLevel(DD) {
-         this._cachedAnisotropicFilteringLevel = DD
+       reset() {
+         var UU, pU;
+         null === (UU = this._surveyManager) || void 0 === UU || null === (pU = UU.clearInMemoryInProgressSurveyState) || void 0 === pU || pU.call(UU);
+         try {
+           var aU;
+           null === (aU = this._surveyEventReceiver) || void 0 === aU || aU.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const UU = [];
+           for (let pU = 0; pU < localStorage.length; pU++) {
+             const aU = localStorage.key(pU);
+             ((null == aU ? void 0 : aU.startsWith("seenSurvey_")) || (null == aU ? void 0 : aU.startsWith("inProgressSurvey_"))) && UU.push(aU)
+           }
+           UU.forEach((UU => localStorage.removeItem(UU)))
+         } catch (UU) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9102-L9103` → after: `L8456-L8463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8456-L8463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8456-L8463) · [Before (L9102-L9103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9102-L9103)

```diff
-       get comparisonFunction() {
-         return this._comparisonFunction
+       _completeSurveyInitialization(UU, pU) {
+         var aU, EU;
+         if (this._disposed) return;
+         this._surveyManager = UU(pU), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const cU = null === (aU = null !== (EU = this._client) && void 0 !== EU ? EU : this._initialClientState) || void 0 === aU ? void 0 : aU.kv.get(dp);
+         cU && this._registerEventOrActionBasedSurveys(cU), bv.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 401. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9105-L9106` → after: `L8465-L8472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8465-L8472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8465-L8472) · [Before (L9105-L9106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9105-L9106)

```diff
-       set comparisonFunction(DD) {
-         this._comparisonFunction = DD
+       _handleSurveyLoadError(UU, pU) {
+         this._surveyInitializationFailed = !0, bv.error(UU, pU), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: UU
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: UU
+         })
```

#### 402. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9108-L9109` → after: `L8474-L8479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8474-L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8474-L8479) · [Before (L9108-L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9108-L9109)

```diff
-       get useMipMaps() {
-         return this._useMipMaps
+       onSurveysLoaded(UU) {
+         return this._surveyCallbacks.push(UU), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((pU => pU !== UU))
+         }
```

#### 403. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9111-L9112` → after: `L8481-L8531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8481-L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8481-L8531) · [Before (L9111-L9112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9111-L9112)

```diff
-       set useMipMaps(DD) {
-         this._useMipMaps = DD
+       getSurveys(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var aU;
+         const EU = null !== (aU = this._client) && void 0 !== aU ? aU : this._initialClientState;
+         if (!EU || this._disposed) return;
+         if (this._config.disableSurveys) return bv.info(xA), UU([]);
+         const cU = EU.kv.get(dp);
+         if (cU && !pU) return UU(cU, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((pU => {
+           let {
+             surveys: aU,
+             context: EU
+           } = pU;
+           this._disposed || UU(aU, EU)
+ ... (35 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9114-L9115` → after: `L8533-L8562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8533-L8562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8533-L8562) · [Before (L9114-L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9114-L9115)

```diff
-       constructor() {
-         this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
+       _handleSurveyResponse(UU, pU) {
+         if (this._disposed) return {
+           surveys: [],
+           context: {
+             isLoaded: !1,
+             error: ZA
+           }
+         };
+         const aU = pU.statusCode;
+         if (200 !== aU || !pU.json) {
+           const UU = `Surveys API could not be loaded, status: ${aU}`;
+           return 0 !== aU ? bv.error(UU) : pU.error || bv.warn(UU), this._lastSurveyRefreshFailedAt = Date.now(), {
+             surveys: [],
+             context: {
+               isLoaded: !1,
+               error: UU
+ ... (14 more added lines; see GitHub link above)
```

#### 405. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9117-L9124` → after: `L8564-L8572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8564-L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8564-L8572) · [Before (L9117-L9124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9117-L9124)

```diff
-       setParameters() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
-           kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return this._cachedWrapU = DD, this._cachedWrapV = ED, this._cachedWrapR = aD, this._cachedAnisotropicFilteringLevel = cD, this.samplingMode = mD, this._comparisonFunction = kD, this
+       _registerEventOrActionBasedSurveys(UU) {
+         var pU;
+         const aU = UU.filter((UU => function(UU) {
+           return !(!UU.start_date || UU.end_date)
+         }(UU) && (dv(UU) || function(UU) {
+           var pU;
+           return !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.actions) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length)
+         }(UU))));
+         null === (pU = this._surveyEventReceiver) || void 0 === pU || pU.replace(aU)
```

#### 406. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9126-L9127` → after: `L8574-L8575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8574-L8575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8574-L8575) · [Before (L9126-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9126-L9127)

```diff
-       compareSampler(DD) {
-         return this._cachedWrapU === DD._cachedWrapU && this._cachedWrapV === DD._cachedWrapV && this._cachedWrapR === DD._cachedWrapR && this._cachedAnisotropicFilteringLevel === DD._cachedAnisotropicFilteringLevel && this.samplingMode === DD.samplingMode && this._comparisonFunc … [truncated]
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
```

#### 407. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9129-L9134` → after: `L8577-L8580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8577-L8580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8577-L8580) · [Before (L9129-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9129-L9134)

```diff
-     }! function(DD) {
-       DD[DD.Unknown = 0] = "Unknown", DD[DD.Url = 1] = "Url", DD[DD.Temp = 2] = "Temp", DD[DD.Raw = 3] = "Raw", DD[DD.Dynamic = 4] = "Dynamic", DD[DD.RenderTarget = 5] = "RenderTarget", DD[DD.MultiRenderTarget = 6] = "MultiRenderTarget", DD[DD.Cube = 7] = "Cube", DD[DD.CubeRaw =  … [truncated]
-     }(cD || (cD = {}));
-     class TD extends kD {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       _isSurveyCacheStale() {
+         var UU, pU;
+         const aU = null === (UU = null !== (pU = this._client) && void 0 !== pU ? pU : this._initialClientState) || void 0 === UU ? void 0 : UU.kv.get(Hp);
+         return Za(aU) && Date.now() - aU > 3e5
```

#### 408. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9136-L9137` → after: `L8582-L8583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8582-L8583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8582-L8583) · [Before (L9136-L9137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9136-L9137)

```diff
-       set useMipMaps(DD) {
-         this._useMipMaps = DD
+       _isSurveyRefreshBackingOff() {
+         return Za(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
```

#### 409. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9139-L9140` → after: `L8585-L8595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8585-L8595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8585-L8595) · [Before (L9139-L9140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9139-L9140)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       markSurveyAsSeen(UU, pU) {
+         var aU;
+         const EU = {
+           id: UU,
+           current_iteration: null !== (aU = null == pU ? void 0 : pU.iteration) && void 0 !== aU ? aU : null
+         };
+         Cv(EU);
+         try {
+           localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
+         } catch (UU) {}
+         this._notifyActiveMatchingSurveyCallbacks()
```

#### 410. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9142-L9143` → after: `L8597-L8603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8597-L8603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8597-L8603) · [Before (L9142-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9142-L9143)

```diff
-       _setUniqueId(DD) {
-         this._uniqueId = DD
+       _notifySurveyCallbacks(UU) {
+         for (const pU of this._surveyCallbacks) try {
+           if (!UU.isLoaded) return pU([], UU);
+           this.getSurveys(pU)
+         } catch (UU) {
+           bv.error("Error in survey callback", UU)
+         }
```

#### 411. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9145-L9146` → after: `L8605-L8608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8605-L8608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8605-L8608) · [Before (L9145-L9146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9145-L9146)

```diff
-       bV() {
-         return this._engine
+       getActiveMatchingSurveys(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!Ia(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(UU, pU);
+         bv.warn("init was not called")
```

#### 412. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9148-L9149` → after: `L8610-L8625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8610-L8625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8610-L8625) · [Before (L9148-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9148-L9149)

```diff
-       get source() {
-         return this._source
+       onActiveMatchingSurveysChanged(UU) {
+         var pU, aU;
+         if (this._disposed) return () => {};
+         const EU = {
+           callback: UU,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(EU), this._startActiveMatchingSurveyConditions();
+         const cU = null === (pU = null !== (aU = this._client) && void 0 !== aU ? aU : this._initialClientState) || void 0 === pU ? void 0 : pU.kv.get(dp);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !cU && !Ia(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(EU, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(EU), () => {
+           var UU;
+           EU.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((UU => UU !== EU)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (UU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === UU || UU.call(this), t … [truncated]
+         }
```

#### 413. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9151-L9153` → after: `L8627-L8629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8627-L8629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8627-L8629) · [Before (L9151-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9151-L9153)

```diff
-       constructor(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       _startActiveMatchingSurveyConditions() {
+         var UU, pU, aU;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (UU = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== UU || (this._activeMatchingSurveyConditionsUnsubscribe = null === (pU = (aU = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 414. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9155-L9215` → after: `L8631-L8649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8631-L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8631-L8649) · [Before (L9155-L9215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9155-L9215)

```diff
-       incrementReferences() {
-         this._references++
-       }
-       updateSize(DD, ED) {
-         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, DD, ED, aD), this.width = DD, this.height = ED, this.depth = aD, this.baseWidth = DD, this.baseHeight = ED, this.baseDepth = aD, this._size = DD * ED * aD
-       }
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const DD = this.onRebuildCallback(this),
-             ED = ED => {
-               ED._swapAndDie(this, !1), this.isReady = DD.isReady
-             };
-           return void(DD.isAsync ? DD.proxy.then(ED) : ED(DD.proxy))
-         }
-         let DD;
- ... (45 more removed lines; see GitHub link above)
+       _notifyActiveMatchingSurveyCallback(UU, pU) {
+         if (this._disposed || !UU.active) return;
+         const aU = ++UU.revision,
+           EU = EU => {
+             if (!this._disposed && UU.active && aU === UU.revision) try {
+               const aU = null != pU ? pU : {
+                   isLoaded: !0
+                 },
+                 cU = JSON.stringify([EU, aU]);
+               if (cU === UU.lastResult) return;
+               UU.lastResult = cU, UU.callback(EU, aU)
+             } catch (UU) {
+               bv.error("Error in active matching surveys callback", UU)
+             }
+           };
+         try {
+ ... (3 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9218-L9323` → after: `L8652-L8657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8652-L8657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8652-L8657) · [Before (L9218-L9323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9218-L9323)

```diff
-       _swapAndDie(DD) {
-         let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(DD._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), DD._hardwareTexture = this._hardwareTexture, DD._setUniqueId(TD._Counter++), ED && (DD._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const aD = this._engine.getLoadedTexturesCache();
-         let cD = aD.indexOf(this); - 1 !== cD && aD.splice(cD, 1), cD = aD.indexOf(DD), -1 === cD && aD.push(DD)
-       }
-       dispose() {
-         this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
-       }
-     }
-     TD._Counter = 0
-   },
-   44214: (DD, ED, aD) => {
-     function cD(DD) {
-       return 13 === DD || 14 === DD || 15 === DD || 16 === DD || 17 === DD || 18 === DD || 19 === DD
-     }
- ... (90 more removed lines; see GitHub link above)
+       _getSurveyById(UU) {
+         let pU = null;
+         return this.getSurveys((aU => {
+           var EU;
+           pU = null !== (EU = aU.find((pU => pU.id === UU))) && void 0 !== EU ? EU : null
+         })), pU
```

#### 416. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9325-L9333` → after: `L8659-L8667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8659-L8667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8659-L8667) · [Before (L9325-L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9325-L9333)

```diff
-       dispose() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.effect) {
-           const ED = this.effect;
-           DD ? ED.dispose() : cD.b.SetImmediate((() => {
-             ED.bV().onEndFrameObservable.addOnce((() => {
-               ED.dispose()
-             }))
-           })), this.effect = null
+       _checkSurveyEligibility(UU) {
+         if (Ia(this._surveyManager)) return {
+           eligible: !1,
+           reason: ZA
+         };
+         const pU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
+         return pU ? this._surveyManager.checkSurveyEligibility(pU) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 417. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9365-L9395` → after: `L8670-L8673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8670-L8673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8670-L8673) · [Before (L9365-L9395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9365-L9395)

```diff
-     }
- 
-     function uD(DD, ED, aD, mD, kD, TD, nD) {
-       let sD, ID;
-       const uD = (0, cD.i)() ? TD?.getHostDocument() : null;
-       sD = "string" === typeof ED ? ED : "string" === typeof ED.vertexSource ? "source:" + ED.vertexSource : "string" === typeof ED.vertexElement ? uD?.getElementById(ED.vertexElement) || ED.vertexElement : ED.vertex || ED, ID = "string" === typeof ED ? ED : "string" === typeof E … [truncated]
-       const SD = [void 0, void 0],
-         CD = () => {
-           if (SD[0] && SD[1]) {
-             const [cD, sD] = SD;
-             (0, vD.i)(DD), (0, vD.o)(cD, DD, ((cD, ID) => {
-               nD && (nD._vertexSourceCodeBeforeMigration = ID), aD && (cD = aD("vertex", cD)), DD.isFragment = !0, (0, vD.o)(sD, DD, ((TD, sD) => {
-                 nD && (nD._fragmentSourceCodeBeforeMigration = sD), aD && (TD = aD("fragment", TD));
-                 const ID = (0, vD.e)(cD, TD, DD);
-                 DD = null;
-                 const uD = function(DD, ED, aD, cD) {
- ... (15 more removed lines; see GitHub link above)
+       _checkSurveyRenderability(UU) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
```

#### 418. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9397-L9509` → after: `L8675-L8677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8675-L8677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8675-L8677) · [Before (L9397-L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9397-L9509)

```diff
-       yD(sD, "Vertex", "", (DD => {
-         nD && (nD._rawVertexSourceCode = DD), SD[0] = DD, CD()
-       }), kD), yD(ID, "Fragment", "Pixel", (DD => {
-         nD && (nD._rawFragmentSourceCode = DD), SD[1] = DD, CD()
-       }), kD)
-     }
- 
-     function yD(DD, ED, aD, mD, TD, vD) {
-       if ("undefined" !== typeof HTMLElement && DD instanceof HTMLElement) {
-         return void mD((0, cD.c)(DD))
-       }
-       if ("source:" === DD.substring(0, 7)) return void mD(DD.substring(7));
-       if ("base64:" === DD.substring(0, 7)) {
-         return void mD(window.atob(DD.substring(7)))
-       }
-       const sD = kD.d.GetShadersStore(TD);
- ... (97 more removed lines; see GitHub link above)
+         if (Ia(this._surveyManager)) return {
+           eligible: !1,
+           reason: ZA
```

#### 419. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9511-L9522` → after: `L8679-L8682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8679-L8682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8679-L8682) · [Before (L9511-L9522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9511-L9522)

```diff
-         (0, TD.d)(mD, this.name, this._processFinalCode, ((DD, aD) => {
-           this._vertexSourceCode = DD, this._fragmentSourceCode = aD, this._prepareEffect(ED)
-         }), this._shaderLanguage, this._engine, this)
-       }
-       get key() {
-         return this._key
-       }
-       isReady() {
-         try {
-           return this._isReadyInternal()
-         } catch {
-           return !1
+         const pU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
+         return pU ? this._surveyManager.checkSurveyRenderability(pU) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 420. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9525-L9568` → after: `L8685-L8694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8685-L8694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8685-L8694) · [Before (L9525-L9568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9525-L9568)

```diff
-       _isReadyInternal() {
-         return !!this._engine.DaD || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
-       }
-       bV() {
-         return this._engine
-       }
-       getPipelineContext() {
-         return this._pipelineContext
-       }
-       getAttributesNames() {
-         return this._attributesNames
-       }
-       getAttributeLocation(DD) {
-         return this._attributes[DD]
-       }
-       getAttributeLocationByName(DD) {
- ... (28 more removed lines; see GitHub link above)
+       canRenderSurvey(UU) {
+         if (Ia(this._surveyManager)) return bv.warn("init was not called"), {
+           visible: !1,
+           disabledReason: ZA
+         };
+         const pU = this._checkSurveyRenderability(UU);
+         return {
+           visible: pU.eligible,
+           disabledReason: pU.reason
+         }
```

#### 421. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9570-L9572` → after: `L8696-L8714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8696-L8714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8696-L8714) · [Before (L9570-L9572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9570-L9572)

```diff
-       async whenCompiledAsync() {
-         return await new Promise((DD => {
-           this.executeWhenCompiled(DD)
+       canRenderSurveyAsync(UU, pU) {
+         return Ia(this._surveyManager) ? (bv.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: ZA
+         })) : new Promise((aU => {
+           this.getSurveys((pU => {
+             var EU;
+             const cU = null !== (EU = pU.find((pU => pU.id === UU))) && void 0 !== EU ? EU : null;
+             if (cU) {
+               const UU = this._checkSurveyRenderability(cU);
+               aU({
+                 visible: UU.eligible,
+                 disabledReason: UU.reason
+               })
+             } else aU({
+               visible: !1,
+ ... (3 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9575-L9595` → after: `L8717-L8752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8717-L8752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8717-L8752) · [Before (L9575-L9595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9575-L9595)

```diff
-       executeWhenCompiled(DD) {
-         this.isReady() ? DD(this) : (this.onCompileObservable.add((ED => {
-           DD(ED)
-         })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
-       }
-       _checkIsReady(DD) {
-         (0, vD.d)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (ED => {
-           this._processCompilationErrors(ED, DD)
-         }), 16, 12e4, !0, ` - Effect: ${"string"===typeof this.name?this.name:this.key}`)
-       }
-       get vertexSourceCode() {
-         return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._vertexSourceCodeOverride : this._pipelineContext?._getVertexShaderCode() ?? this._vertexSourceCode
-       }
-       get fragmentSourceCode() {
-         return this._vertexSourceCodeOverride && this._fragmentSourceCodeOverride ? this._fragmentSourceCodeOverride : this._pipelineContext?._getFragmentShaderCode() ?? this._fragmentSourceCode
-       }
- ... (5 more removed lines; see GitHub link above)
+       renderSurvey(UU, pU, aU) {
+         var EU;
+         if (!this._configSource.isCapturing()) return;
+         if (Ia(this._surveyManager)) return void bv.warn("init was not called");
+         const cU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
+         if (!(null == cU ? void 0 : cU.id)) return void bv.warn("Survey not found");
+         if (!rv.includes(cU.type)) return void bv.warn(`Surveys of type ${cU.type} cannot be rendered in the app`);
+         const XU = null == Ua ? void 0 : Ua.querySelector(pU);
+         if (XU) {
+           if (null === (EU = cU.appearance) || void 0 === EU ? void 0 : EU.surveyPopupDelaySeconds) {
+             bv.info(`Rendering survey ${cU.id} with delay of ${cU.appearance.surveyPopupDelaySeconds} seconds`);
+             const UU = setTimeout((() => {
+               var pU, EU;
+               this._renderTimeouts.delete(UU), !this._disposed && this._configSource.isCapturing() && (bv.info(`Rendering survey ${cU.id} with delay of ${null===(pU=cU.appearance)||void 0===pU?void 0:pU.surveyPopupDelaySeconds} seconds`), null === (EU = this._surveyManager) || vo … [truncated]
+             }), 1e3 * cU.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(UU)
+ ... (20 more added lines; see GitHub link above)
```

#### 423. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9597-L9598` → after: `L8754-L8755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8754-L8755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8754-L8755) · [Before (L9597-L9598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9597-L9598)

```diff
-       get rawVertexSourceCode() {
-         return this._rawVertexSourceCode
+       cancelPendingSurvey(UU) {
+         Ia(this._surveyManager) ? bv.warn("init was not called") : this._surveyManager.cancelSurvey(UU)
```

#### 424. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9600-L9601` → after: `L8757-L8759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8757-L8759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8757-L8759) · [Before (L9600-L9601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9600-L9601)

```diff
-       get rawFragmentSourceCode() {
-         return this._rawFragmentSourceCode
+       handlePageUnload() {
+         var UU, pU;
+         null === (UU = this._surveyManager) || void 0 === UU || null === (pU = UU.handlePageUnload) || void 0 === pU || pU.call(UU)
```

#### 425. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9603-L9620` → after: `L8761-L8770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8761-L8770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8761-L8770) · [Before (L9603-L9620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9603-L9620)

```diff
-       getPipelineGenerationOptions() {
-         return {
-           platformName: this._engine.shaderPlatformName,
-           shaderLanguage: this._shaderLanguage,
-           shaderNameOrContent: this.name,
-           key: this._key,
-           defines: this.defines.split("\n"),
-           addGlobalDefines: !1,
-           extendedProcessingOptions: {
-             indexParameters: this._indexParameters,
-             isNDCHalfZRange: this._engine.isNDCHalfZRange,
-             useReverseDepthBuffer: this._engine.useReverseDepthBuffer,
-             supportsUniformBuffers: this._engine.supportsUniformBuffers
-           },
-           extendedCreatePipelineOptions: {
-             transformFeedbackVaryings: this._transformFeedbackVaryings,
- ... (2 more removed lines; see GitHub link above)
+     };
+ 
+     function BA(UU, pU, aU) {
+       if (Ia(UU)) return !1;
+       switch (aU) {
+         case "exact":
+           return UU === pU;
+         case "contains": {
+           const aU = pU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(aU, "i").test(UU)
```

#### 426. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9622-L9637` → after: `L8772-L8776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8772-L8776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8772-L8776) · [Before (L9622-L9637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9622-L9637)

```diff
-       }
-       _rebuildProgram(DD, ED, aD, cD) {
-         this._isReady = !1, this._vertexSourceCodeOverride = DD, this._fragmentSourceCodeOverride = ED, this.onError = (DD, ED) => {
-           cD && cD(ED)
-         }, this.onCompiled = () => {
-           const DD = this.bV().scenes;
-           if (DD)
-             for (let ED = 0; ED < DD.length; ED++) DD[ED].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(aD)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(DD) {
-         if (this._pipelineContext = DD, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let ED = 0; ED < this._attributesNames.length; ED++) {
-             const DD = this._attributesNames[ED];
-             this._attributeLocationByName[DD] = this._attributes[ED]
+         case "regex":
+           try {
+             return new RegExp(pU).test(UU)
+           } catch (UU) {
+             return !1
```

#### 427. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9639` → after: `L8778-L8779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8778-L8779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8778-L8779) · [Before (L9639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9639)

```diff
-         this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), nD.AutomaticallyC … [truncated]
+         default:
+           return !1
```

#### 428. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9641-L9668` → after: `L8781-L8784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8781-L8784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8781-L8784) · [Before (L9641-L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9641-L9668)

```diff
-       _prepareEffect() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ED = this._pipelineContext;
-         this._isReady = !1;
-         try {
-           const aD = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
-             cD = aD ? null : this.defines,
-             mD = aD ? this._vertexSourceCodeOverride : this._vertexSourceCode,
-             kD = aD ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
-             vD = this._engine;
-           this._pipelineContext = (0, TD.g)({
-             existingPipelineContext: DD ? ED : null,
-             vertex: mD,
-             fragment: kD,
-             context: "WEBGL2" === vD.shaderPlatformName || "WEBGL1" === vD.shaderPlatformName ? vD._gl : void 0,
-             rebuildRebind: (DD, ED, aD, cD) => this._rebuildProgram(DD, ED, aD, cD),
- ... (12 more removed lines; see GitHub link above)
+     }
+     var uA = class {
+         constructor(UU) {
+           this._instance = UU, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new OD, this._checkStep = (UU, pU) => this._checkStepEvent(UU, pU) && this._checkStepUrl(UU, pU) && this._checkStepElement(UU, pU) && this._checkStepProperties(U … [truncated]
```

#### 429. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9670-L9679` → after: `L8786-L8810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8786-L8810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8786-L8810) · [Before (L9670-L9679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9670-L9679)

```diff
-       }
-       _getShaderCodeAndErrorLine(DD, ED, aD) {
-         const cD = aD ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let mD = null;
-         if (ED && DD) {
-           const kD = ED.match(cD);
-           if (kD && 2 === kD.length) {
-             const ED = parseInt(kD[1]),
-               cD = DD.split("\n", -1);
-             cD.length >= ED && (mD = `Offending line [${ED}] in ${aD?"fragment":"vertex"} code: ${cD[ED-1]}`)
+         init() {
+           var UU, pU;
+           la(null === (UU = this._instance) || void 0 === UU ? void 0 : UU._addCaptureHook) || (this._captureHookUnsubscribe = null === (pU = this._instance) || void 0 === pU ? void 0 : pU._addCaptureHook(((UU, pU) => {
+             this.on(UU, pU)
+           })))
+         }
+         dispose() {
+           var UU, pU;
+           null === (UU = this._captureHookUnsubscribe) || void 0 === UU || UU.call(this), this._captureHookUnsubscribe = void 0, null === (pU = this._instance) || void 0 === pU || null === (pU = pU.autocapture) || void 0 === pU || pU.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(UU) {
+           var pU, aU;
+           if (!la(null === (pU = this._instance) || void 0 === pU ? void 0 : pU._addCaptureHook) && (UU.forEach((UU => {
+               var pU;
+               this._actionRegistry.add(UU), null === (pU = UU.steps) || void 0 === pU || pU.forEach((UU => {
+                 this._actionEvents.add((null == UU ? void 0 : UU.event) || "")
+ ... (9 more added lines; see GitHub link above)
```

#### 430. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9682-L9718` → after: `L8813-L8838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8813-L8838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8813-L8838) · [Before (L9682-L9718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9682-L9718)

```diff
-         return [DD, mD]
-       }
-       _processCompilationErrors(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof DD?.stack ? DD.stack : DD?.message ?? String(DD);
-         const aD = this._attributesNames,
-           cD = this._fallbacks;
-         if (mD.b.Error("Unable to compile effect:"), mD.b.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), mD.b.Error(`Attributes: ${aD.join(" ")}`), mD.b.Error("Defines:\n" + this.defines), nD.LogShaderCodeOnCompilationError) {
-           let DD, ED = null,
-             aD = null;
-           this._pipelineContext?._getVertexShaderCode() && ([DD, ED] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), DD && (mD.b.Error("Vertex code:"), mD.b.Error(DD))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
-         }
-         mD.b.Error("Error: " + this._compilationError);
-         const kD = () => {
-           this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
-             effect: this,
- ... (21 more removed lines; see GitHub link above)
+         replace(UU) {
+           this._actionRegistry.clear(), this._actionEvents.clear(), this.register(UU)
+         }
+         on(UU, pU) {
+           null != pU && 0 != UU.length && (this._actionEvents.has(UU) || this._actionEvents.has(pU.event)) && this._actionRegistry.forEach((UU => {
+             this._checkAction(pU, UU) && this._debugEventEmitter.emit("actionCaptured", UU.name)
+           }))
+         }
+         _addActionHook(UU) {
+           this.onAction("actionCaptured", (pU => UU(pU)))
+         }
+         _checkAction(UU, pU) {
+           if (null == (null == pU ? void 0 : pU.steps)) return !1;
+           for (const aU of pU.steps)
+             if (this._checkStep(UU, aU)) return !0;
+           return !1
+ ... (10 more added lines; see GitHub link above)
```

#### 431. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9720-L9721` → after: `L8840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8840) · [Before (L9720-L9721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9720-L9721)

```diff
-           let mD = 0;
-           for (const DD of this._samplerList) this._samplers[DD] = mD, mD += 1
+           return !0
```

#### 432. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9723-L9859` → after: `L8842-L8843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8842-L8843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8842-L8843) · [Before (L9723-L9859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9723-L9859)

```diff
-         this._engine.setTextureArray(this._samplers[DD], this._uniforms[DD], ED, DD)
-       }
-       bindUniformBuffer(DD, ED) {
-         const aD = this._uniformBuffersNames[ED];
-         void 0 === aD || nD._BaseCache[aD] === DD && this._engine._features.useUBOBindingCache || (nD._BaseCache[aD] = DD, this._engine.bindUniformBufferBase(DD, aD, ED))
-       }
-       bindUniformBlock(DD, ED) {
-         this._engine.bindUniformBlock(this._pipelineContext, DD, ED)
-       }
-       setInt(DD, ED) {
-         return this._pipelineContext.setInt(DD, ED), this
-       }
-       setInt2(DD, ED, aD) {
-         return this._pipelineContext.setInt2(DD, ED, aD), this
-       }
-       setInt3(DD, ED, aD, cD) {
- ... (121 more removed lines; see GitHub link above)
+         _checkStepElement(UU, pU) {
+           return !!this._checkStepHref(UU, pU) && !!this._checkStepText(UU, pU) && !!this._checkStepSelector(UU, pU)
```

#### 433. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9861-L9909` → after: `L8845-L8880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8845-L8880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8845-L8880) · [Before (L9861-L9909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9861-L9909)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, TD.l)(this._pipelineContext), this._engine._r … [truncated]
-       }
-       static RegisterShader(DD, ED, aD) {
-         let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         ED && (kD.d.GetShadersStore(cD)[`${DD}PixelShader`] = ED), aD && (kD.d.GetShadersStore(cD)[`${DD}VertexShader`] = aD)
-       }
-       static ResetCache() {
-         nD._BaseCache = {}
-       }
-     }
-     nD.LogShaderCodeOnCompilationError = !0, nD.PersistentMode = !1, nD.AutomaticallyClearCodeCache = !1, nD._UniqueIdSeed = 0, nD._BaseCache = {}, nD.ShadersStore = kD.d.ShadersStore, nD.IncludesShadersStore = kD.d.IncludesShadersStore
-   },
-   44569: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => cD
-     });
- ... (33 more removed lines; see GitHub link above)
+         _checkStepHref(UU, pU) {
+           var aU;
+           if (!(null == pU ? void 0 : pU.href)) return !0;
+           const EU = this._getElementsList(UU);
+           if (EU.length > 0) return EU.some((UU => BA(UU.href, pU.href, pU.href_matching || "exact")));
+           const cU = (null == UU || null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$elements_chain) || "";
+           return !!cU && BA(function(UU) {
+             const pU = UU.match(/(?::|")href="(.*?)"/);
+             return pU ? pU[1] : ""
+           }(cU), pU.href, pU.href_matching || "exact")
+         }
+         _checkStepText(UU, pU) {
+           var aU;
+           if (!(null == pU ? void 0 : pU.text)) return !0;
+           const EU = this._getElementsList(UU);
+           if (EU.length > 0) return EU.some((UU => BA(UU.text, pU.text, pU.text_matching || "exact") || BA(UU.$el_text, pU.text, pU.text_matching || "exact")));
+ ... (20 more added lines; see GitHub link above)
```

#### 434. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9911-L9915` → after: `L8882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8882) · [Before (L9911-L9915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9911-L9915)

```diff
-         } else {
-           const ED = this._defines[this._currentRank];
-           if (ED)
-             for (let aD = 0; aD < ED.length; aD++) DD = DD.replace("#define " + ED[aD], "");
-           this._currentRank++
+           return !1
```

#### 435. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9917-L9993` → after: `L8884-L9008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8884-L9008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L8884-L9008) · [Before (L9917-L9993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9917-L9993)

```diff
-         return DD
-       }
-     }
-   },
-   44404: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => ID,
-       f: () => AD,
-       h: () => MD
-     });
-     var cD = aD(44097),
-       mD = aD(44245),
-       kD = aD(44262),
-       TD = aD(44380);
-     const vD = new mD.e,
-       nD = new mD.e,
- ... (61 more removed lines; see GitHub link above)
+         _getElementsList(UU) {
+           var pU;
+           return null == (null == UU || null === (pU = UU.properties) || void 0 === pU ? void 0 : pU.$elements) ? [] : null == UU ? void 0 : UU.properties.$elements
+         }
+         _checkStepProperties(UU, pU) {
+           return !(null == pU ? void 0 : pU.properties) || 0 === pU.properties.length || Dv(pU.properties.reduce(((UU, pU) => {
+             const aU = Ta(pU.value) ? pU.value.map(String) : null != pU.value ? [String(pU.value)] : [];
+             return UU[pU.key] = {
+               values: aU,
+               operator: pU.operator || "exact"
+             }, UU
+           }), {}), null == UU ? void 0 : UU.properties)
+         }
+       },
+       YA = class {
+         constructor(UU, pU) {
+ ... (109 more added lines; see GitHub link above)
```

#### 436. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9995-L10137` → after: `L9010-L9082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9010-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9010-L9082) · [Before (L9995-L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L9995-L10137)

```diff
-           return ED
-       }
-     }
-     const eD = TD.e,
-       bD = cD.c,
-       WD = eD.prototype._updateMatrixForUniform,
-       wD = cD.c.prototype.setMatrix;
- 
-     function MD() {
-       cD.c.prototype.setMatrix = wD, bD._setMatrixOverride = void 0, eD.prototype._updateMatrixForUniform = WD, eD.prototype._updateMatrixForUniformOverride = void 0
-     }
- 
-     function AD() {
-       bD.prototype._setMatrixOverride = wD, bD.prototype.setMatrix = function(DD, ED) {
-         return this._setMatrixOverride(DD, VD(DD, ED)), this
-       }, eD.prototype._updateMatrixForUniformOverride = WD, eD.prototype._updateMatrixForUniform = function(DD, ED) {
- ... (127 more removed lines; see GitHub link above)
+           if (this._cancelEventToItems.has(UU)) {
+             const aU = this._getMatchingItems(UU, pU, lh);
+             aU.length > 0 && (cU.info("cancel event matched, cancelling items", {
+               event: UU,
+               itemsToCancel: aU.map((UU => UU.id))
+             }), this._deactivateItems(aU.map((UU => UU.id))), aU.forEach((UU => this._cancelPendingItem(UU.id))))
+           }
+           if (!this._eventToItems.has(UU)) return;
+           cU.info("event name matched", {
+             event: UU,
+             eventPayload: pU,
+             items: this._eventToItems.get(UU)
+           });
+           const dU = this._getMatchingItems(UU, pU, qh);
+           this._activateItems(dU.map((UU => UU.id)))
+         }
+ ... (57 more added lines; see GitHub link above)
```

#### 437. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10139-L10140` → after: `L9084-L9087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9084-L9087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9084-L9087) · [Before (L10139-L10140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10139-L10140)

```diff
-         get globalHue() {
-           return this._globalHue
+         getActivationTimestamp(UU) {
+           if (!this._getPersistedActivatedIds().includes(UU)) return;
+           const pU = this._getRawActivationTimestamps()[UU];
+           return Za(pU) ? pU : void 0
```

#### 438. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10142-L10143` → after: `L9089-L9117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9089-L9117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9089-L9117) · [Before (L10142-L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10142-L10143)

```diff
-         set globalHue(DD) {
-           this._globalHue = DD, this._dirty = !0
+         _getRawPersistedActivatedIds() {
+           var UU;
+           const pU = this._getActivatedKey();
+           return (null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[pU]) || []
+         }
+         _getPersistedActivatedIds() {
+           var UU, pU, aU;
+           const EU = this._getRawPersistedActivatedIds();
+           if (0 === EU.length) return [];
+           const cU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[this._getActivatedSessionKey()],
+             XU = null === (pU = this._instance) || void 0 === pU || null === (aU = pU.get_session_id) || void 0 === aU ? void 0 : aU.call(pU);
+           return XU && cU === XU ? EU : []
+         }
+         _stampActivationSession() {
+           var UU, pU;
+           const aU = null === (UU = this._instance) || void 0 === UU || null === (pU = UU.get_session_id) || void 0 === pU ? void 0 : pU.call(UU);
+ ... (13 more added lines; see GitHub link above)
```

#### 439. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10145-L10146` → after: `L9119-L9120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9119-L9120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9119-L9120) · [Before (L10145-L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10145-L10146)

```diff
-         get globalDensity() {
-           return this._globalDensity
+         getActivatedIds() {
+           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((UU => !this._isItemPermanentlyIneligible(UU)))
```

#### 440. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10148-L10149` → after: `L9122-L9124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9122-L9124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9122-L9124) · [Before (L10148-L10149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10148-L10149)

```diff
-         set globalDensity(DD) {
-           this._globalDensity = DD, this._dirty = !0
+         dispose() {
+           var UU, pU, aU;
+           null === (UU = this._sessionIdUnsubscribe) || void 0 === UU || UU.call(this), this._sessionIdUnsubscribe = void 0, null === (pU = this._captureHookUnsubscribe) || void 0 === pU || pU.call(this), this._captureHookUnsubscribe = void 0, null === (aU = this._actionMatcher)  … [truncated]
```

#### 441. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10151-L10152` → after: `L9126-L9127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9126-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9126-L9127) · [Before (L10151-L10152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10151-L10152)

```diff
-         get globalSaturation() {
-           return this._globalSaturation
+         reset() {
+           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
```

#### 442. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10154-L10155` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9129-L9130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9129-L9130) · [Before (L10154-L10155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10154-L10155)

```diff
-         set globalSaturation(DD) {
-           this._globalSaturation = DD, this._dirty = !0
+         getEventToItemsMap() {
+           return this._eventToItems
```

#### 443. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10157-L10158` → after: `L9132-L9133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9132-L9133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9132-L9133) · [Before (L10157-L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10157-L10158)

```diff
-         get globalExposure() {
-           return this._globalExposure
+         _getActionMatcher() {
+           return this._actionMatcher
```

#### 444. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10160-L10161` → after: `L9135-L9138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9135-L9138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9135-L9138) · [Before (L10160-L10161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10160-L10161)

```diff
-         set globalExposure(DD) {
-           this._globalExposure = DD, this._dirty = !0
+       },
+       NA = class extends YA {
+         constructor(UU, pU) {
+           super(UU, pU)
```

#### 445. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10163-L10164` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9140-L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9140-L9141) · [Before (L10163-L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10163-L10164)

```diff
-         get highlightsHue() {
-           return this._highlightsHue
+         _getActivatedKey() {
+           return sp
```

#### 446. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10166-L10167` → after: `L9143-L9144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9143-L9144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9143-L9144) · [Before (L10166-L10167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10166-L10167)

```diff
-         set highlightsHue(DD) {
-           this._highlightsHue = DD, this._dirty = !0
+         _getActivatedSessionKey() {
+           return hp
```

#### 447. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10169-L10170` → after: `L9146-L9147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9146-L9147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9146-L9147) · [Before (L10169-L10170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10169-L10170)

```diff
-         get highlightsDensity() {
-           return this._highlightsDensity
+         _getActivationTimestampsKey() {
+           return Dp
```

#### 448. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10172-L10173` → after: `L9149-L9153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9149-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9149-L9153) · [Before (L10172-L10173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10172-L10173)

```diff
-         set highlightsDensity(DD) {
-           this._highlightsDensity = DD, this._dirty = !0
+         _writeActivationTimestamps(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
+             $surveys_activated_timestamps: UU
+           })
```

#### 449. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10175-L10176` → after: `L9155-L9157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9155-L9157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9155-L9157) · [Before (L10175-L10176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10175-L10176)

```diff
-         get highlightsSaturation() {
-           return this._highlightsSaturation
+         _clearActivationTimestampsStore() {
+           var UU;
+           null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_timestamps")
```

#### 450. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10178-L10179` → after: `L9159-L9166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9159-L9166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9159-L9166) · [Before (L10178-L10179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10178-L10179)

```diff
-         set highlightsSaturation(DD) {
-           this._highlightsSaturation = DD, this._dirty = !0
+         _shouldPersistArmedActivation(UU) {
+           var pU;
+           let aU;
+           this._getItems((pU => {
+             aU = pU.find((pU => pU.id === UU))
+           }));
+           const EU = null == aU || null === (pU = aU.appearance) || void 0 === pU ? void 0 : pU.surveyPopupDelaySeconds;
+           return Za(EU) && EU > 0
```

#### 451. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10181-L10182` → after: `L9168-L9169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9168-L9169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9168-L9169) · [Before (L10181-L10182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10181-L10182)

```diff
-         get highlightsExposure() {
-           return this._highlightsExposure
+         _getShownEventName() {
+           return Ih
```

#### 452. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10184-L10185` → after: `L9171-L9173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9171-L9173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9171-L9173) · [Before (L10184-L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10184-L10185)

```diff
-         set highlightsExposure(DD) {
-           this._highlightsExposure = DD, this._dirty = !0
+         _getItems(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || pU.getSurveys(UU)
```

#### 453. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10187-L10188` → after: `L9175-L9177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9175-L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9175-L9177) · [Before (L10187-L10188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10187-L10188)

```diff
-         get midtonesHue() {
-           return this._midtonesHue
+         _cancelPendingItem(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || pU.cancelPendingSurvey(UU)
```

#### 454. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10190-L10191` → after: `L9179-L9180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9179-L9180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9179-L9180) · [Before (L10190-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10190-L10191)

```diff
-         set midtonesHue(DD) {
-           this._midtonesHue = DD, this._dirty = !0
+         _getLogger() {
+           return bv
```

#### 455. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10193-L10194` → after: `L9182-L9186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9182-L9186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9182-L9186) · [Before (L10193-L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10193-L10194)

```diff
-         get midtonesDensity() {
-           return this._midtonesDensity
+         _setActivatedItems(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
+             $surveys_activated: UU
+           })
```

#### 456. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10196-L10197` → after: `L9188-L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9188-L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9188-L9192) · [Before (L10196-L10197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10196-L10197)

```diff
-         set midtonesDensity(DD) {
-           this._midtonesDensity = DD, this._dirty = !0
+         _setActivatedSession(UU) {
+           var pU;
+           null === (pU = this._instance) || void 0 === pU || null === (pU = pU.persistence) || void 0 === pU || pU.register({
+             $surveys_activated_session: UU
+           })
```

#### 457. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10199-L10200` → after: `L9194-L9196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9194-L9196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9194-L9196) · [Before (L10199-L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10199-L10200)

```diff
-         get midtonesSaturation() {
-           return this._midtonesSaturation
+         _clearActivatedSession() {
+           var UU;
+           null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_session")
```

#### 458. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10202-L10203` → after: `L9198-L9199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9198-L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9198-L9199) · [Before (L10202-L10203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10202-L10203)

```diff
-         set midtonesSaturation(DD) {
-           this._midtonesSaturation = DD, this._dirty = !0
+         _isItemPermanentlyIneligible() {
+           return !1
```

#### 459. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10205-L10206` → after: `L9201-L9210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9201-L9210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9201-L9210) · [Before (L10205-L10206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10205-L10206)

```diff
-         get midtonesExposure() {
-           return this._midtonesExposure
+         _activationOutcome(UU, pU, aU) {
+           var EU;
+           if (UU === xh && !1 === (null == aU || null === (EU = aU.properties) || void 0 === EU ? void 0 : EU.$survey_completed)) return "ignore";
+           let cU;
+           return this._getItems((UU => {
+             cU = UU.find((UU => UU.id === pU))
+           })), !cU || function(UU) {
+             var pU;
+             return dv(UU) && !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.events) || void 0 === pU ? void 0 : pU.repeatedActivation) || "always" === UU.schedule
+           }(cU) ? UU === Ih ? "consume" : "ignore" : UU === Ih ? "persist" : UU === Zh || UU === xh ? "consume" : "ignore"
```

#### 460. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10208-L10209` → after: `L9212-L9213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9212-L9213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9212-L9213) · [Before (L10208-L10209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10208-L10209)

```diff
-         set midtonesExposure(DD) {
-           this._midtonesExposure = DD, this._dirty = !0
+         getSurveys() {
+           return this.getActivatedIds()
```

#### 461. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10211-L10212` → after: `L9215-L9216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9215-L9216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9215-L9216) · [Before (L10211-L10212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10211-L10212)

```diff
-         get shadowsHue() {
-           return this._shadowsHue
+         getEventToSurveys() {
+           return this.getEventToItemsMap()
```

#### 462. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10214-L10215` → after: `L9218-L9221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9218-L9221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9218-L9221) · [Before (L10214-L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10214-L10215)

```diff
-         set shadowsHue(DD) {
-           this._shadowsHue = DD, this._dirty = !0
+       },
+       LA = class {
+         constructor(UU) {
+           this._instance = UU
```

#### 463. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10217-L10218` → after: `L9223-L9231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9223-L9231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9223-L9231) · [Before (L10217-L10218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10217-L10218)

```diff
-         get shadowsDensity() {
-           return this._shadowsDensity
+         initialize() {}
+         get(UU) {
+           if ("string" == typeof UU) return this._instance.get_property(UU);
+           const pU = {};
+           for (const aU of UU) {
+             const UU = this._instance.get_property(aU);
+             la(UU) || (pU[aU] = UU)
+           }
+           return pU
```

#### 464. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10220-L10221` → after: `L9233-L9236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9233-L9236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9233-L9236) · [Before (L10220-L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10220-L10221)

```diff
-         set shadowsDensity(DD) {
-           this._shadowsDensity = DD, this._dirty = !0
+         set(UU, pU) {
+           this._instance.register("string" == typeof UU ? {
+             [UU]: pU
+           } : UU)
```

#### 465. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10223-L10224` → after: `L9238-L9239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9238-L9239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9238-L9239) · [Before (L10223-L10224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10223-L10224)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         remove(UU) {
+           "string" != typeof UU ? UU.forEach((UU => this._instance.unregister(UU))) : this._instance.unregister(UU)
```

#### 466. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10226-L10227` → after: `L9241-L9244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9241-L9244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9241-L9244) · [Before (L10226-L10227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10226-L10227)

```diff
-         set shadowsSaturation(DD) {
-           this._shadowsSaturation = DD, this._dirty = !0
+       },
+       GA = class {
+         constructor(UU) {
+           this._instance = UU
```

#### 467. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10229-L10230` → after: `L9246-L9253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9246-L9253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9246-L9253) · [Before (L10229-L10230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10229-L10230)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+         get() {
+           const UU = this._instance.config;
+           return {
+             disableSurveys: UU.disable_surveys,
+             cookielessMode: !!UU.cookieless_mode,
+             advancedEnableSurveys: UU.advanced_enable_surveys,
+             requestTimeoutMs: UU.surveys_request_timeout_ms
+           }
```

#### 468. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10232-L10233` → after: `L9255-L9256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9255-L9256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9255-L9256) · [Before (L10232-L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10232-L10233)

```diff
-         set shadowsExposure(DD) {
-           this._shadowsExposure = DD, this._dirty = !0
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
```

#### 469. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10235-L10236` → after: `L9258-L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9258-L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9258-L9259) · [Before (L10235-L10236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10235-L10236)

```diff
-         getClassName() {
-           return "ColorCurves"
+         isCapturing() {
+           return this._instance.is_capturing()
```

#### 470. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10238-L10239` → after: `L9261-L9271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9261-L9271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9261-L9271) · [Before (L10238-L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10238-L10239)

```diff
-         _getColorGradingDataToRef(ED, aD, cD, mD, kD) {
-           null != ED && (ED = DD._Clamp(ED, 0, 360), aD = DD._Clamp(aD, -100, 100), cD = DD._Clamp(cD, -100, 100), mD = DD._Clamp(mD, -100, 100), aD = DD._ApplyColorGradingSliderNonlinear(aD), aD *= .5, mD = DD._ApplyColorGradingSliderNonlinear(mD), aD < 0 && (aD *= -1, ED = (ED  … [truncated]
+         getExtensions() {
+           const UU = null == sa ? void 0 : sa.__PosthogExtensions__;
+           if (!UU) return;
+           const {
+             generateSurveys: pU,
+             loadExternalDependency: aU
+           } = UU;
+           return {
+             generateSurveys: pU ? UU => pU(this._instance, UU) : void 0,
+             loadExternalDependency: aU ? UU => aU(this._instance, "surveys", UU) : void 0
+           }
```

#### 471. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10241-L10244` → after: `L9273-L9274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9273-L9274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/340.js#L9273-L9274) · [Before (L10241-L10244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/340.js#L10241-L10244)

```diff
-         static _ApplyColorGradingSliderNonlinear(DD) {
-           DD /= 100;
-           let ED = Math.abs(DD);
-           return ED = Math.pow(ED, 2), DD < 0 && (ED *= -1), ED *= 100, ED
+         createEventReceiver(UU) {
+           return new NA(this._instance, UU)
```
