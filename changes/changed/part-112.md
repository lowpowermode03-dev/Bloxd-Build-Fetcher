# Changed — Bundle Modifications Report (Part 112 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `112 / 182` (**261** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 111](part-111.md) · [Part 113 →](part-113.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (533 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 337. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8071-L8072` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6928-L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6928-L6932) · [Before (L8071-L8072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8071-L8072)

```diff
-           _isReady() {
-             return !0
+           const km = PX(PX({}, ym.properties.$set), ym.$set);
+           if (ZQ(km) || this.setPersonPropertiesForFlags(km), !rQ(this.config.before_send)) {
+             const mm = this._runBeforeSend(ym);
+             if (!mm) return;
+             ym = mm, ym.uuid = vX(ym.uuid, ng)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8074-L8115` → after: `L6934-L6967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6934-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6934-L6967) · [Before (L8074-L8115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8074-L8115)

```diff
-         }, bh = new WeakMap, (() => {
-           const bh = "function" === typeof Symbol && Symbol.metadata ? Object.create(Yh[Symbol.metadata] ?? null) : void 0;
-           Bh = [(0, Vh.e)()], Wh = [(0, Vh.e)()], Th = [(0, Vh.A)()], Hh = [(0, Vh.A)()], th = [(0, Vh.A)()], fh = [(0, Vh.A)()], Xh = [(0, Vh.A)()], Kh = [(0, Vh.A)()], mh = [(0, Vh.b)("_reorderLightsInScene")], wh = [(0, Vh.A)("shadowEnabled")], lh = [(0, Vh.A)("excludeWithLaye … [truncated]
-             kind: "getter",
-             name: "range",
-             static: !1,
-             private: !1,
-             access: {
-               has: hh => "range" in hh,
-               get: hh => hh.range
-             },
-             metadata: bh
-           }, null, Qh), (0, xh.h)(hh, null, fh, {
-             kind: "getter",
-             name: "intensityMode",
-             static: !1,
- ... (26 more removed lines; see GitHub link above)
+           this.sessionRecording && !this._replayDebugPropertiesPaused && NK(mm) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
+           const om = tm.filter((mm => {
+             let {
+               channel: xm,
+               update: Qm
+             } = mm;
+             var am, Xm, Om;
+             const nm = null !== (am = null === (Xm = ym.$set) || void 0 === Xm ? void 0 : Xm[xm.property]) && void 0 !== am ? am : AQ(null === (Om = ym.properties) || void 0 === Om ? void 0 : Om.$set) ? ym.properties.$set[xm.property] : void 0;
+             return (null == Qm ? void 0 : Qm.pending) && nm === Qm.value
+           }));
+           this._internalEventEmitter.emit("eventCaptured", ym);
+           const Sm = null !== (am = null == Qm ? void 0 : Qm._url) && void 0 !== am ? am : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+             Tm = "recordings" === (null == Qm ? void 0 : Qm._batchKey) || /\/s\/(?:\?|$)/.test(Sm),
+             rm = PX(PX(PX({
+               method: "POST",
+               url: Sm,
+ ... (18 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8117-L8450` → after: `L6969-L6975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6969-L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6969-L6975) · [Before (L8117-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8117-L8450)

```diff
-             },
-             metadata: bh
-           }, sh, qh), (0, xh.h)(null, null, Bh, {
-             kind: "field",
-             name: "diffuse",
-             static: !1,
-             private: !1,
-             access: {
-               has: hh => "diffuse" in hh,
-               get: hh => hh.diffuse,
-               set: (hh, bh) => {
-                 hh.diffuse = bh
-               }
-             },
-             metadata: bh
-           }, Lh, ph), (0, xh.h)(null, null, Wh, {
- ... (318 more removed lines; see GitHub link above)
+             } : {});
+           if (!this.config.request_batching || Qm && !(null == Qm ? void 0 : Qm._batchKey) || (null == Qm ? void 0 : Qm.send_instantly)) {
+             var sm;
+             let mm;
+             !rm.transport && !rm.callback && ZQ(null !== (sm = this.config.request_headers) && void 0 !== sm ? sm : {}) && this._isPageUnloading && (mm = "sendBeacon"), this._send_retriable_request(rm, mm)
+           } else this._requestQueue.enqueue(rm);
+           return ym
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8452-L8582` → after: `L6977-L6978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6977-L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6977-L6978) · [Before (L8452-L8582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8452-L8582)

```diff
-         return this._cachedSize
-       }
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
-       }
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
-       }
-       updateSamplingMode(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(hh, this._texture, this._texture.generateMipMaps && bh)
-       }
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
-       }
-       dispose() {
- ... (115 more removed lines; see GitHub link above)
+         _addCaptureHook(mm) {
+           return this.on("eventCaptured", (xm => mm(xm.event, xm)))
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8584-L8585` → after: `L6980-L6982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6980-L6982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6980-L6982) · [Before (L8584-L8585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8584-L8585)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+         getExtension(mm) {
+           var xm;
+           return null === (xm = this._browserClientAdapter) || void 0 === xm ? void 0 : xm.getExtension(mm)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8587-L8588` → after: `L6984-L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6984-L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6984-L6986) · [Before (L8587-L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8587-L8588)

```diff
-         set lodGenerationOffset(hh) {
-           this._texture && (this._texture._lodGenerationOffset = hh)
+         _getBrowserClientAdapter() {
+           var mm;
+           return null !== (mm = this._browserClientAdapter) && void 0 !== mm ? mm : this._browserClientAdapter = new oK(this)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8590-L8591` → after: `L6988-L6995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6988-L6995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6988-L6995) · [Before (L8590-L8591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8590-L8591)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+         _registerExtensionEventProperties(mm) {
+           this._extensionEventPropertyProducers.push(mm);
+           let xm = !0;
+           return () => {
+             if (!xm) return;
+             xm = !1;
+             const Qm = this._extensionEventPropertyProducers.indexOf(mm); - 1 !== Qm && this._extensionEventPropertyProducers.splice(Qm, 1)
+           }
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8593-L8594` → after: `L6997-L7132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6997-L7132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6997-L7132) · [Before (L8593-L8594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8593-L8594)

```diff
-         set lodGenerationScale(hh) {
-           this._texture && (this._texture._lodGenerationScale = hh)
+         _processCookieIdentityChange() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var xm, Qm, am;
+           return !!(null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (am = this.sessionPersistence) || void 0 === am || … [truncated]
+         }
+         calculateEventProperties(mm, xm, Qm, am, Om) {
+           if (Qm = Qm || new Date, !this.persistence || !this.sessionPersistence) return xm;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const nm = Om ? void 0 : this.persistence.remove_event_timer(mm);
+           let gm = PX({}, xm);
+           if (gm.token = this.config.token, gm.$config_defaults = this.config.defaults, this._inCookielessMode() && (gm[Tx] = !0), "$snapshot" === mm) {
+             const mm = PX(PX({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return gm.distinct_id = mm.distinct_id, (!oQ(gm.distinct_id) && !dQ(gm.distinct_id) || SQ(gm.distinct_id)) && In.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), gm
+           }
+           const Ym = function(mm, xm, Qm) {
+             let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+ ... (120 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8596-L8597` → after: `L7134-L7136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7134-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7134-L7136) · [Before (L8596-L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8596-L8597)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         register_once(mm, xm, Qm) {
+           var am;
+           null === (am = this.persistence) || void 0 === am || am.register_once(mm, xm, Qm)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8599-L8600` → after: `L7138-L7140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7138-L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7138-L7140) · [Before (L8599-L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8599-L8600)

```diff
-         set linearSpecularLOD(hh) {
-           this._texture && (this._texture._linearSpecularLOD = hh)
+         register_for_session(mm) {
+           var xm, Qm;
+           null === (xm = this.persistence) || void 0 === xm || xm.syncCookieProperties(), this._processCookieIdentityChange(), null === (Qm = this.sessionPersistence) || void 0 === Qm || Qm.register(mm), Object.keys(mm).forEach((mm => this._sessionRegisteredPropKeys.add(mm))), th … [truncated]
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8602-L8603` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7142-L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7142-L7144) · [Before (L8602-L8603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8602-L8603)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         unregister(mm) {
+           var xm;
+           null === (xm = this.persistence) || void 0 === xm || xm.unregister(mm)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8605-L8606` → after: `L7146-L7148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7146-L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7146-L7148) · [Before (L8605-L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8605-L8606)

```diff
-         set irradianceTexture(hh) {
-           this._texture && (this._texture._irradianceTexture = hh)
+         unregister_for_session(mm) {
+           var xm;
+           null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm), this._sessionRegisteredPropKeys.delete(mm), this._persistSessionRegisteredPropKeys()
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8608-L8609` → after: `L7150-L7153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7150-L7153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7150-L7153) · [Before (L8608-L8609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8608-L8609)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, Zh.c)()), this._uid
+         _register_single(mm, xm) {
+           this.register({
+             [mm]: xm
+           })
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8611-L8612` → after: `L7155-L7159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7155-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7155-L7159) · [Before (L8611-L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8611-L8612)

```diff
-         toString() {
-           return this.name
+         _clearSessionRegisteredProps() {
+           this._sessionRegisteredPropKeys.forEach((mm => {
+             var xm;
+             null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm)
+           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8614-L8615` → after: `L7161-L7166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7161-L7166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7161-L7166) · [Before (L8614-L8615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8614-L8615)

```diff
-         getClassName() {
-           return "BaseTexture"
+         _persistSessionRegisteredPropKeys() {
+           var mm;
+           if (!this._sessionRegisteredPropertiesStorageKey) return;
+           if ("memory" === this.config.persistence || (null === (mm = this.sessionPersistence) || void 0 === mm ? void 0 : mm._disabled) || !Tg._is_supported()) return void Tg._remove(this._sessionRegisteredPropertiesStorageKey);
+           const xm = [];
+           this._sessionRegisteredPropKeys.forEach((mm => xm.push(mm))), xm.length > 0 ? Tg._set(this._sessionRegisteredPropertiesStorageKey, xm) : Tg._remove(this._sessionRegisteredPropertiesStorageKey)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8617-L8618` → after: `L7168-L7170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7168-L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7168-L7170) · [Before (L8617-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8617-L8618)

```diff
-         set onDispose(hh) {
-           this._onDisposeObserver && this.mBh.remove(this._onDisposeObserver), this._onDisposeObserver = this.mBh.add(hh)
+         getFeatureFlag(mm, xm) {
+           var Qm;
+           return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlag(mm, xm)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8620-L8621` → after: `L7172-L7178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7172-L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7172-L7178) · [Before (L8620-L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8620-L8621)

```diff
-         get isBlocking() {
-           return !0
+         getFeatureFlagPayload(mm) {
+           var xm;
+           return null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getFeatureFlagPayload(mm)
+         }
+         getFeatureFlagResult(mm, xm) {
+           var Qm;
+           return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlagResult(mm, xm)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8623-L8624` → after: `L7180-L7182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7180-L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7180-L7182) · [Before (L8623-L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8623-L8624)

```diff
-         get loadingError() {
-           return this._loadingError
+         getAllFeatureFlags() {
+           var mm, xm;
+           return null !== (mm = null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getAllFeatureFlags()) && void 0 !== mm ? mm : []
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8626-L8627` → after: `L7184-L7186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7184-L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7184-L7186) · [Before (L8626-L8627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8626-L8627)

```diff
-         get errorObject() {
-           return this._errorObject
+         isFeatureEnabled(mm, xm) {
+           var Qm, am;
+           return null !== (Qm = null === (am = this.featureFlags) || void 0 === am ? void 0 : am.isFeatureEnabled(mm, xm)) && void 0 !== Qm ? Qm : null == xm ? void 0 : xm.defaultValue
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8629-L8631` → after: `L7188-L7190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7188-L7190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7188-L7190) · [Before (L8629-L8631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8629-L8631)

```diff
-         constructor(bh) {
-           let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, xh.j)(this, Fh), (0, xh.j)(this, sh, void 0)), this.name = ((0, xh.j)(this, qh), (0, xh.j)(this, zh, void 0)), this.displayName = ((0, xh.j)(this, ch), (0, xh.j)(this, Dh, void 0)), this.metadata = ((0, xh.j)(this, jh), (0, xh.j)(this,  … [truncated]
+         reloadFeatureFlags() {
+           var mm;
+           null === (mm = this.featureFlags) || void 0 === mm || mm.reloadFeatureFlags()
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8633-L8634` → after: `L7192-L7194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7192-L7194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7192-L7194) · [Before (L8633-L8634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8633-L8634)

```diff
-         KBh() {
-           return this._scene
+         updateFlags(mm, xm, Qm) {
+           var am;
+           null === (am = this.featureFlags) || void 0 === am || am.updateFlags(mm, xm, Qm)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8636-L8637` → after: `L7196-L7198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7196-L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7196-L7198) · [Before (L8636-L8637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8636-L8637)

```diff
-         _getEngine() {
-           return this._engine
+         updateEarlyAccessFeatureEnrollment(mm, xm, Qm) {
+           var am;
+           null === (am = this.featureFlags) || void 0 === am || am.updateEarlyAccessFeatureEnrollment(mm, xm, Qm)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8639-L8640` → after: `L7200-L7204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7200-L7204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7200-L7204) · [Before (L8639-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8639-L8640)

```diff
-         getTextureMatrix() {
-           return Oh.d.IdentityReadOnly
+         getEarlyAccessFeatures(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am;
+           return null === (am = this.featureFlags) || void 0 === am ? void 0 : am.getEarlyAccessFeatures(mm, xm, Qm)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8642-L8643` → after: `L7206-L7207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7206-L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7206-L7207) · [Before (L8642-L8643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8642-L8643)

```diff
-         getReflectionTextureMatrix() {
-           return Oh.d.IdentityReadOnly
+         on(mm, xm) {
+           return this._internalEventEmitter.on(mm, xm)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8645-L8646` → after: `L7209-L7212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7209-L7212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7209-L7212) · [Before (L8645-L8646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8645-L8646)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         onFeatureFlags(mm) {
+           return this.featureFlags ? this.featureFlags.onFeatureFlags(mm) : (mm([], {}, {
+             errorsLoading: !0
+           }), () => {})
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8648-L8649` → after: `L7214-L7218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7214-L7218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7214-L7218) · [Before (L8648-L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8648-L8649)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         onSurveysLoaded(mm) {
+           return this.surveys ? this.surveys.onSurveysLoaded(mm) : (mm([], {
+             isLoaded: !1,
+             error: sK
+           }), () => {})
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8651-L8653` → after: `L7220-L7222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7220-L7222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7220-L7222) · [Before (L8651-L8653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8651-L8653)

```diff
-         scale(hh) {}
-         get canRescale() {
-           return !1
+         onSessionId(mm) {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = this.sessionManager) || void 0 === Qm ? void 0 : Qm.onSessionId(mm)) && void 0 !== xm ? xm : () => {}
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8655-L8662` → after: `L7224-L7261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7224-L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7224-L7261) · [Before (L8655-L8662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8655-L8662)

```diff
-         _getFromCache(hh, bh, Bh, xh, Vh, kh) {
-           const Oh = this._getEngine();
-           if (!Oh) return null;
-           const vh = Oh._getUseSRGBBuffer(!!Vh, bh),
-             Zh = Oh.getLoadedTexturesCache();
-           for (let Rh = 0; Rh < Zh.length; Rh++) {
-             const Oh = Zh[Rh];
-             if ((void 0 === Vh || vh === Oh._useSRGBBuffer) && (void 0 === xh || xh === Oh.invertY) && Oh.url === hh && Oh.generateMipMaps === !bh && (!Bh || Bh === Oh.samplingMode) && (void 0 === kh || kh === Oh.isCube)) return Oh.incrementReferences(), Oh
+         getSurveys(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getSurveys(mm, xm) : mm([], {
+             isLoaded: !1,
+             error: sK
+           })
+         }
+         getActiveMatchingSurveys(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getActiveMatchingSurveys(mm, xm) : mm([], {
+             isLoaded: !1,
+             error: sK
+           })
+         }
+         onActiveMatchingSurveysChanged(mm) {
+           return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(mm) : (mm([], {
+ ... (22 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8666-L8668` → after: `L7264-L7270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7264-L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7264-L7270) · [Before (L8666-L8668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8666-L8668)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         canRenderSurveyAsync(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var Qm, am;
+           return null !== (Qm = null === (am = this.surveys) || void 0 === am ? void 0 : am.canRenderSurveyAsync(mm, xm)) && void 0 !== Qm ? Qm : Promise.resolve({
+             visible: !1,
+             disabledReason: sK
+           })
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8670-L8715` → after: `L7272-L7284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7272-L7284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7272-L7284) · [Before (L8670-L8715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8670-L8715)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const hh = this.KBh();
-           hh && hh.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (30 more removed lines; see GitHub link above)
+         _validateIdentifyId(mm) {
+           return !mm || SQ(mm) ? (In.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === mm ? (In.critical(`The string "${mm}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(mm, xm, Qm) {
+           if (!this.__loaded || !this.persistence) return In.uninitializedWarning("posthog.identify");
+           if (dQ(mm) && (mm = mm.toString(), In.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(mm)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const am = this.get_distinct_id(),
+             Xm = this.persistence.syncCookieProperties() && this.get_distinct_id() !== am,
+             Om = this._processCookieIdentityChange(!1),
+             nm = this.persistence._beginCookieSyncSuppression();
+           let gm = !1;
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8717-L8719` → after: `L7286-L7364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7286-L7364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7286-L7364) · [Before (L8717-L8719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8717-L8719)

```diff
-             return this._texture.isCube ? Zh._readTexturePixelsSync(this._texture, Oh, vh, hh, bh, Bh, xh, Vh) : Zh._readTexturePixelsSync(this._texture, Oh, vh, -1, bh, Bh, xh, Vh)
-           } catch (Rh) {
-             return null
+             const am = this.get_distinct_id();
+             this.register({
+               $user_id: mm
+             }), this.get_property("$device_id") || this.register_once({
+               $had_persisted_distinct_id: !0,
+               $device_id: am
+             }, ""), mm !== am && mm !== this.get_property("__alias") && (this.unregister(Tm), this.register({
+               distinct_id: mm
+             }));
+             const nm = (this.persistence.get_property("$user_state") || "anonymous") === lx,
+               cm = mm !== am,
+               Km = !cm && nm;
+             if (cm && nm) {
+               var Ym;
+               const Xm = this.config.reuseAnonymousId ? {
+                 distinct_id: mm
+ ... (63 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8722-L8723` → after: `L7370-L7373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7370-L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7370-L7373) · [Before (L8722-L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8722-L8723)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+         resetGroups() {
+           this.register({
+             $groups: {}
+           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8725-L8726` → after: `L7375-L7378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7375-L7378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7375-L7378) · [Before (L8725-L8726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8725-L8726)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         setPersonPropertiesForFlags(mm) {
+           let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Qm;
+           null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setPersonPropertiesForFlags(mm, xm)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8728-L8729` → after: `L7380-L7383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7380-L7383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7380-L7383) · [Before (L8728-L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8728-L8729)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         resetPersonPropertiesForFlags() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var xm;
+           null === (xm = this.featureFlags) || void 0 === xm || xm.resetPersonPropertiesForFlags(mm)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8731-L8740` → after: `L7385-L7388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7385-L7388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7385-L7388) · [Before (L8731-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8731-L8740)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const hh = this._scene.textures.indexOf(this);
-             if (hh >= 0 && this._scene.textures.splice(hh, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const hh = this._parentContainer.textures.indexOf(this);
-               hh > -1 && this._parentContainer.textures.splice(hh, 1), this._parentContainer = null
-             }
-           }
-           this.mBh.notifyObservers(this), this.mBh.clear(), this.metadata = null, super.dispose()
+         setGroupPropertiesForFlags(mm) {
+           let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Qm;
+           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setGroupPropertiesForFlags(mm, xm))
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8742-L8746` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7390-L7392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7390-L7392) · [Before (L8742-L8746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8742-L8746)

```diff
-         serialize() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !hh) return null;
-           const bh = Wh.d.Serialize(this);
-           return Wh.d.AppendSerializedAnimations(this, bh), bh
+         resetGroupPropertiesForFlags(mm) {
+           var xm;
+           null === (xm = this.featureFlags) || void 0 === xm || xm.resetGroupPropertiesForFlags(mm)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8748-L9019` → after: `L7394-L7431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7394-L7431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7394-L7431) · [Before (L8748-L9019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8748-L9019)

```diff
-         static WhenAllReady(hh, bh) {
-           let Bh = hh.length;
-           if (0 !== Bh)
-             for (let xh = 0; xh < hh.length; xh++) {
-               const Vh = hh[xh];
-               if (Vh.isReady()) 0 === --Bh && bh();
-               else {
-                 const hh = Vh.onLoadObservable;
-                 hh ? hh.addOnce((() => {
-                   0 === --Bh && bh()
-                 })) : 0 === --Bh && bh()
-               }
-             } else bh()
-         }
-         static _IsScene(hh) {
-           return "Scene" === hh.getClassName()
- ... (256 more removed lines; see GitHub link above)
+         reset(mm) {
+           const xm = GQ(mm) ? mm : null == mm ? void 0 : mm.resetDeviceID,
+             Qm = GQ(mm) || null == mm ? void 0 : mm.bootstrap;
+           this._reset(xm, !1, Qm)
+         }
+         _reset(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am, Xm, Om, nm, gm, Ym;
+           if (In.info("reset"), !this.__loaded) return In.uninitializedWarning("posthog.reset");
+           const cm = null == Qm ? void 0 : Qm.sessionID;
+           this.config.bootstrap = Qm || (null === (am = this._originalUserConfig) || void 0 === am ? void 0 : am.bootstrap) || {}, null === (Xm = this.featureFlags) || void 0 === Xm || null === (Om = Xm.updateConfig) || void 0 === Om || Om.call(Xm, this.config, this._shouldDisabl … [truncated]
+           const Km = this.get_property(om),
+             ym = this.get_property(Sm),
+             em = this.get_property(Wm);
+           null === (nm = this.sessionRecording) || void 0 === nm || nm.flushBeforeIdentityReset();
+ ... (22 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9021-L9032` → after: `L7433-L7439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7433-L7439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7433-L7439) · [Before (L9021-L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9021-L9032)

```diff
-           },
-           metadata: kh
-         }, Ob, vb), (0, xh.h)(null, null, ph, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "invertZ" in hh,
-             get: hh => hh.invertZ,
-             set: (hh, bh) => {
-               hh.invertZ = bh
+             if (this.register({
+                 $last_posthog_reset: (new Date).toISOString()
+               }, 1), Qm && (Qm.distinctID && !this._inCookielessMode() && (null === (fm = this.persistence) || void 0 === fm || fm.set_property("$user_state", Qm.isIdentifiedID ? "identified" : "anonymous"), this.register({
+                 distinct_id: Qm.distinctID
+               })), null === (sm = this.featureFlags) || void 0 === sm || sm.initialize(), !rQ(cm) && !(null === (Gm = this.sessionManager) || void 0 === Gm ? void 0 : Gm.setBootstrapSessionId(cm, !0)))) {
+               const mm = PX({}, Qm);
+               delete mm.sessionID, this.config.bootstrap = mm
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9034-L9045` → after: `L7441-L7497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7441-L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7441-L7497) · [Before (L9034-L9045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9034-L9045)

```diff
-           },
-           metadata: kh
-         }, Zb, Rb), (0, xh.h)(null, null, dh, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "lodLevelInAlpha" in hh,
-             get: hh => hh.lodLevelInAlpha,
-             set: (hh, bh) => {
-               hh.lodLevelInAlpha = bh
+             delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Dm = !0
+           } finally {
+             var hm, Um;
+             this._isConsentTransition = Vm, bm && (null === (hm = this.persistence) || void 0 === hm || null === (Um = hm._endCookieSyncSuppression) || void 0 === Um || Um.call(hm, Dm))
+           }
+           this.reloadFeatureFlags()
+         }
+         shutdown(mm) {
+           var xm = this;
+           return iQ((function*() {
+             if (!xm.__loaded) return void In.uninitializedWarning("posthog.shutdown");
+             xm._isShutdown = !0, clearTimeout(xm._extensionInitTimeout), xm._extensionInitTimeout = void 0;
+             const mm = xm._featureFlagsReloadingUnsubscribe;
+             xm._featureFlagsReloadingUnsubscribe = void 0;
+             for (const Qm of [() => {
+                 var mm;
+ ... (41 more added lines; see GitHub link above)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9047-L9058` → after: `L7499-L7560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7499-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7499-L7560) · [Before (L9047-L9058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9047-L9058)

```diff
-           },
-           metadata: kh
-         }, nb, ob), (0, xh.h)(null, null, Nh, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "isRenderTarget" in hh,
-             get: hh => hh.isRenderTarget,
-             set: (hh, bh) => {
-               hh.isRenderTarget = bh
+           }))()
+         }
+         setIdentity(mm, xm) {
+           var Qm;
+           delete this.config.identity_claims, this.config.identity_distinct_id = mm, this.config.identity_hash = xm, this.alias(mm), null === (Qm = this.conversations) || void 0 === Qm || Qm._onIdentityChanged()
+         }
+         clearIdentity() {
+           var mm;
+           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (mm = this.conversations) || void 0 === mm || mm._onIdentityCleared()
+         }
+         get_distinct_id() {
+           return this.get_property("distinct_id")
+         }
+         getGroups() {
+           return this.get_property("$groups") || {}
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9060-L9082` → after: `L7562-L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7562-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7562-L7828) · [Before (L9060-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9060-L9082)

```diff
-           },
-           metadata: kh
-         }, Wb, Tb), kh && Object.defineProperty(hh, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: kh
-         })
-       })(), hh.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, hh
-     })();
-     (oh = Hh.prototype).forceSphericalPolynomialsRecompute ?? (oh.forceSphericalPolynomialsRecompute = (0, Th.k)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Hh.prototype, "sphericalPolynomial") || Object.defineProperty(Hh.prototype, "sph … [truncated]
-   },
-   43736: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
-     });
- ... (7 more removed lines; see GitHub link above)
+             const Zm = this._checkLocalStorageForDebug(this.config.debug);
+             var Jm;
+             GQ(Zm) && (this.config.debug = Zm), GQ(this.config.debug) && (this.config.debug ? (Om.DEBUG = !0, eg._is_supported() && eg._set("ph_debug", !0), In.info("set_config", {
+               config: mm,
+               oldConfig: xm,
+               newConfig: PX({}, this.config)
+             })) : (Om.DEBUG = !1, eg._is_supported() && eg._remove("ph_debug"))), null === (Qm = this.featureFlags) || void 0 === Qm || null === (am = Qm.updateConfig) || void 0 === am || am.call(Qm, this.config, this._shouldDisableFlags()), null === (Xm = this.exceptionObserver) … [truncated]
+           }
+         }
+         _overrideSDKInfo(mm, xm) {
+           Om.LIB_NAME = mm, Om.LIB_VERSION = xm
+         }
+         startSessionRecording(mm) {
+           const xm = !0 === mm,
+             Qm = {
+               sampling: xm || !!(null == mm ? void 0 : mm.sampling),
+ ... (251 more added lines; see GitHub link above)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9084-L9085` → after: `L7830-L8307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7830-L8307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L7830-L8307) · [Before (L9084-L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9084-L9085)

```diff
-       get wrapV() {
-         return this._cachedWrapV
+     };
+     const LK = "$copy_autocapture",
+       CK = En("[AutoCapture]");
+ 
+     function RK(mm, xm) {
+       return xm.length > mm ? xm.slice(0, mm) + "..." : xm
+     }
+ 
+     function HK(mm) {
+       if (mm.previousElementSibling) return mm.previousElementSibling;
+       let xm = mm;
+       do {
+         xm = xm.previousSibling
+       } while (xm && !Gg(xm));
+       return xm
+     }
+ ... (462 more added lines; see GitHub link above)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9087-L9088` → after: `L8309-L8358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8309-L8358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8309-L8358) · [Before (L9087-L9088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9087-L9088)

```diff
-       set wrapV(hh) {
-         this._cachedWrapV = hh
+     }
+     const ny = En("[TracingHeaders]"),
+       gy = En("[Web Vitals]"),
+       Yy = 9e5,
+       vy = ["CLS", "FCP", "INP", "LCP"],
+       cy = ["INP", "LCP"],
+       Ky = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       yy = "disabled",
+       ey = "lazy_loading",
+       Fy = En("[SessionRecording]"),
+       by = [sx, Gx, fx, hx, Ux, Nx, wx, Ix, Ex],
+       Vy = En("[Heatmaps]");
+ 
+     function Dy(mm) {
+       return AQ(mm) && "clientX" in mm && "clientY" in mm && dQ(mm.clientX) && dQ(mm.clientY)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9090-L9091` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8360-L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8360-L8364) · [Before (L9090-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9090-L9091)

```diff
-       get wrapR() {
-         return this._cachedWrapR
+       dispose() {
+         var mm, xm, Qm, am, Xm;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, null === (xm = this._surveyEventReceiver) || void 0  … [truncated]
+           mm.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (Xm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Xm || Xm.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9093-L9094` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8366-L8367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8366-L8367) · [Before (L9093-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9093-L9094)

```diff
-       set wrapR(hh) {
-         this._cachedWrapR = hh
+       get _config() {
+         return this._configSource.get()
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9096-L9097` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8369-L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8369-L8370) · [Before (L9096-L9097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9096-L9097)

```diff
-       get anisotropicFilteringLevel() {
-         return this._cachedAnisotropicFilteringLevel
+       initialize() {
+         this.loadIfEnabled()
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9099-L9100` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8372-L8415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8372-L8415) · [Before (L9099-L9100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9099-L9100)

```diff
-       set anisotropicFilteringLevel(hh) {
-         this._cachedAnisotropicFilteringLevel = hh
+       reset() {
+         var mm, xm;
+         null === (mm = this._surveyManager) || void 0 === mm || null === (xm = mm.clearInMemoryInProgressSurveyState) || void 0 === xm || xm.call(mm);
+         try {
+           var Qm;
+           null === (Qm = this._surveyEventReceiver) || void 0 === Qm || Qm.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const mm = [];
+           for (let xm = 0; xm < localStorage.length; xm++) {
+             const Qm = localStorage.key(xm);
+             ((null == Qm ? void 0 : Qm.startsWith("seenSurvey_")) || (null == Qm ? void 0 : Qm.startsWith("inProgressSurvey_"))) && mm.push(Qm)
+           }
+           mm.forEach((mm => localStorage.removeItem(mm)))
+         } catch (mm) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9102-L9103` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8417-L8424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8417-L8424) · [Before (L9102-L9103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9102-L9103)

```diff
-       get comparisonFunction() {
-         return this._comparisonFunction
+       _completeSurveyInitialization(mm, xm) {
+         var Qm, am;
+         if (this._disposed) return;
+         this._surveyManager = mm(xm), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const Xm = null === (Qm = null !== (am = this._client) && void 0 !== am ? am : this._initialClientState) || void 0 === Qm ? void 0 : Qm.kv.get(gx);
+         Xm && this._registerEventOrActionBasedSurveys(Xm), eK.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9105-L9106` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8426-L8433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8426-L8433) · [Before (L9105-L9106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9105-L9106)

```diff
-       set comparisonFunction(hh) {
-         this._comparisonFunction = hh
+       _handleSurveyLoadError(mm, xm) {
+         this._surveyInitializationFailed = !0, eK.error(mm, xm), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: mm
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: mm
+         })
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9108-L9109` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8435-L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8435-L8440) · [Before (L9108-L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9108-L9109)

```diff
-       get useMipMaps() {
-         return this._useMipMaps
+       onSurveysLoaded(mm) {
+         return this._surveyCallbacks.push(mm), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((xm => xm !== mm))
+         }
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9111-L9112` → after: `L8442-L8492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8442-L8492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8442-L8492) · [Before (L9111-L9112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9111-L9112)

```diff
-       set useMipMaps(hh) {
-         this._useMipMaps = hh
+       getSurveys(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var Qm;
+         const am = null !== (Qm = this._client) && void 0 !== Qm ? Qm : this._initialClientState;
+         if (!am || this._disposed) return;
+         if (this._config.disableSurveys) return eK.info(oy), mm([]);
+         const Xm = am.kv.get(gx);
+         if (Xm && !xm) return mm(Xm, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((xm => {
+           let {
+             surveys: Qm,
+             context: am
+           } = xm;
+           this._disposed || mm(Qm, am)
+ ... (35 more added lines; see GitHub link above)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9114-L9115` → after: `L8494-L8523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8494-L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8494-L8523) · [Before (L9114-L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9114-L9115)

```diff
-       constructor() {
-         this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
+       _handleSurveyResponse(mm, xm) {
+         if (this._disposed) return {
+           surveys: [],
+           context: {
+             isLoaded: !1,
+             error: ky
+           }
+         };
+         const Qm = xm.statusCode;
+         if (200 !== Qm || !xm.json) {
+           const mm = `Surveys API could not be loaded, status: ${Qm}`;
+           return 0 !== Qm ? eK.error(mm) : xm.error || eK.warn(mm), this._lastSurveyRefreshFailedAt = Date.now(), {
+             surveys: [],
+             context: {
+               isLoaded: !1,
+               error: mm
+ ... (14 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9117-L9124` → after: `L8525-L8533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8525-L8533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8525-L8533) · [Before (L9117-L9124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9117-L9124)

```diff
-       setParameters() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
-           kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return this._cachedWrapU = hh, this._cachedWrapV = bh, this._cachedWrapR = Bh, this._cachedAnisotropicFilteringLevel = xh, this.samplingMode = Vh, this._comparisonFunction = kh, this
+       _registerEventOrActionBasedSurveys(mm) {
+         var xm;
+         const Qm = mm.filter((mm => function(mm) {
+           return !(!mm.start_date || mm.end_date)
+         }(mm) && (QK(mm) || function(mm) {
+           var xm;
+           return !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.actions) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length)
+         }(mm))));
+         null === (xm = this._surveyEventReceiver) || void 0 === xm || xm.replace(Qm)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9126-L9127` → after: `L8535-L8536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8535-L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8535-L8536) · [Before (L9126-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9126-L9127)

```diff
-       compareSampler(hh) {
-         return this._cachedWrapU === hh._cachedWrapU && this._cachedWrapV === hh._cachedWrapV && this._cachedWrapR === hh._cachedWrapR && this._cachedAnisotropicFilteringLevel === hh._cachedAnisotropicFilteringLevel && this.samplingMode === hh.samplingMode && this._comparisonFunc … [truncated]
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9129-L9134` → after: `L8538-L8541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8538-L8541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8538-L8541) · [Before (L9129-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9129-L9134)

```diff
-     }! function(hh) {
-       hh[hh.Unknown = 0] = "Unknown", hh[hh.Url = 1] = "Url", hh[hh.Temp = 2] = "Temp", hh[hh.Raw = 3] = "Raw", hh[hh.Dynamic = 4] = "Dynamic", hh[hh.RenderTarget = 5] = "RenderTarget", hh[hh.MultiRenderTarget = 6] = "MultiRenderTarget", hh[hh.Cube = 7] = "Cube", hh[hh.CubeRaw =  … [truncated]
-     }(xh || (xh = {}));
-     class Oh extends kh {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       _isSurveyCacheStale() {
+         var mm, xm;
+         const Qm = null === (mm = null !== (xm = this._client) && void 0 !== xm ? xm : this._initialClientState) || void 0 === mm ? void 0 : mm.kv.get(Yx);
+         return dQ(Qm) && Date.now() - Qm > 3e5
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9136-L9137` → after: `L8543-L8544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8543-L8544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8543-L8544) · [Before (L9136-L9137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9136-L9137)

```diff
-       set useMipMaps(hh) {
-         this._useMipMaps = hh
+       _isSurveyRefreshBackingOff() {
+         return dQ(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9139-L9140` → after: `L8546-L8556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8546-L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8546-L8556) · [Before (L9139-L9140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9139-L9140)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       markSurveyAsSeen(mm, xm) {
+         var Qm;
+         const am = {
+           id: mm,
+           current_iteration: null !== (Qm = null == xm ? void 0 : xm.iteration) && void 0 !== Qm ? Qm : null
+         };
+         FK(am);
+         try {
+           localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
+         } catch (mm) {}
+         this._notifyActiveMatchingSurveyCallbacks()
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9142-L9143` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8558-L8564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8558-L8564) · [Before (L9142-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9142-L9143)

```diff
-       _setUniqueId(hh) {
-         this._uniqueId = hh
+       _notifySurveyCallbacks(mm) {
+         for (const xm of this._surveyCallbacks) try {
+           if (!mm.isLoaded) return xm([], mm);
+           this.getSurveys(xm)
+         } catch (mm) {
+           eK.error("Error in survey callback", mm)
+         }
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9145-L9146` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8566-L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8566-L8569) · [Before (L9145-L9146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9145-L9146)

```diff
-       NK() {
-         return this._engine
+       getActiveMatchingSurveys(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!rQ(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(mm, xm);
+         eK.warn("init was not called")
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9148-L9149` → after: `L8571-L8586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8571-L8586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8571-L8586) · [Before (L9148-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9148-L9149)

```diff
-       get source() {
-         return this._source
+       onActiveMatchingSurveysChanged(mm) {
+         var xm, Qm;
+         if (this._disposed) return () => {};
+         const am = {
+           callback: mm,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(am), this._startActiveMatchingSurveyConditions();
+         const Xm = null === (xm = null !== (Qm = this._client) && void 0 !== Qm ? Qm : this._initialClientState) || void 0 === xm ? void 0 : xm.kv.get(gx);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Xm && !rQ(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(am, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(am), () => {
+           var mm;
+           am.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((mm => mm !== am)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (mm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === mm || mm.call(this), t … [truncated]
+         }
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9151-L9153` → after: `L8588-L8590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8588-L8590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8588-L8590) · [Before (L9151-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9151-L9153)

```diff
-       constructor(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       _startActiveMatchingSurveyConditions() {
+         var mm, xm, Qm;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (mm = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== mm || (this._activeMatchingSurveyConditionsUnsubscribe = null === (xm = (Qm = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9155-L9156` → after: `L8592-L8611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8592-L8611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8592-L8611) · [Before (L9155-L9156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9155-L9156)

```diff
-       incrementReferences() {
-         this._references++
+       _notifyActiveMatchingSurveyCallback(mm, xm) {
+         if (this._disposed || !mm.active) return;
+         const Qm = ++mm.revision,
+           am = am => {
+             if (!this._disposed && mm.active && Qm === mm.revision) try {
+               const Qm = null != xm ? xm : {
+                   isLoaded: !0
+                 },
+                 Xm = JSON.stringify([am, Qm]);
+               if (Xm === mm.lastResult) return;
+               mm.lastResult = Xm, mm.callback(am, Qm)
+             } catch (mm) {
+               eK.error("Error in active matching surveys callback", mm)
+             }
+           };
+         try {
+ ... (4 more added lines; see GitHub link above)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9158-L9160` → after: `L8613-L8618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8613-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8613-L8618) · [Before (L9158-L9160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9158-L9160)

```diff
-       updateSize(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, hh, bh, Bh), this.width = hh, this.height = bh, this.depth = Bh, this.baseWidth = hh, this.baseHeight = bh, this.baseDepth = Bh, this._size = hh * bh * Bh
+       _getSurveyById(mm) {
+         let xm = null;
+         return this.getSurveys((Qm => {
+           var am;
+           xm = null !== (am = Qm.find((xm => xm.id === mm))) && void 0 !== am ? am : null
+         })), xm
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9162-L9215` → after: `L8620-L8628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8620-L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8620-L8628) · [Before (L9162-L9215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9162-L9215)

```diff
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const hh = this.onRebuildCallback(this),
-             bh = bh => {
-               bh._swapAndDie(this, !1), this.isReady = hh.isReady
-             };
-           return void(hh.isAsync ? hh.proxy.then(bh) : bh(hh.proxy))
-         }
-         let hh;
-         switch (this.source) {
-           case 2:
-           case 12:
-           case 14:
-           case 15:
-             break;
-           case 1:
- ... (38 more removed lines; see GitHub link above)
+       _checkSurveyEligibility(mm) {
+         if (rQ(this._surveyManager)) return {
+           eligible: !1,
+           reason: ky
+         };
+         const xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
+         return xm ? this._surveyManager.checkSurveyEligibility(xm) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9218-L9222` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8631-L8644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8631-L8644) · [Before (L9218-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9218-L9222)

```diff
-       _swapAndDie(hh) {
-         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(hh._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), hh._hardwareTexture = this._hardwareTexture, hh._setUniqueId(Oh._Counter++), bh && (hh._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const Bh = this._engine.getLoadedTexturesCache();
-         let xh = Bh.indexOf(this); - 1 !== xh && Bh.splice(xh, 1), xh = Bh.indexOf(hh), -1 === xh && Bh.push(hh)
+       _checkSurveyRenderability(mm) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+         if (rQ(this._surveyManager)) return {
+           eligible: !1,
+           reason: ky
+         };
+         const xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
+         return xm ? this._surveyManager.checkSurveyRenderability(xm) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9224-L9225` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8646-L8655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8646-L8655) · [Before (L9224-L9225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9224-L9225)

```diff
-       dispose() {
-         this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
+       canRenderSurvey(mm) {
+         if (rQ(this._surveyManager)) return eK.warn("init was not called"), {
+           visible: !1,
+           disabledReason: ky
+         };
+         const xm = this._checkSurveyRenderability(mm);
+         return {
+           visible: xm.eligible,
+           disabledReason: xm.reason
+         }
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9227-L9323` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8657-L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8657-L8676) · [Before (L9227-L9323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9227-L9323)

```diff
-     }
-     Oh._Counter = 0
-   },
-   43853: (hh, bh, Bh) => {
-     function xh(hh) {
-       return 13 === hh || 14 === hh || 15 === hh || 16 === hh || 17 === hh || 18 === hh || 19 === hh
-     }
- 
-     function Vh(hh) {
-       return 8 === hh || 9 === hh || 10 === hh || 11 === hh
-     }
- 
-     function kh(hh) {
-       return 0 === hh || 5 === hh || 7 === hh || 11 === hh
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+       canRenderSurveyAsync(mm, xm) {
+         return rQ(this._surveyManager) ? (eK.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: ky
+         })) : new Promise((Qm => {
+           this.getSurveys((xm => {
+             var am;
+             const Xm = null !== (am = xm.find((xm => xm.id === mm))) && void 0 !== am ? am : null;
+             if (Xm) {
+               const mm = this._checkSurveyRenderability(Xm);
+               Qm({
+                 visible: mm.eligible,
+                 disabledReason: mm.reason
+               })
+             } else Qm({
+               visible: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9325-L9333` → after: `L8678-L8711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8678-L8711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8678-L8711) · [Before (L9325-L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9325-L9333)

```diff
-       dispose() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.effect) {
-           const bh = this.effect;
-           hh ? bh.dispose() : xh.d.SetImmediate((() => {
-             bh.NK().onEndFrameObservable.addOnce((() => {
-               bh.dispose()
-             }))
-           })), this.effect = null
+       renderSurvey(mm, xm, Qm) {
+         var am;
+         if (!this._configSource.isCapturing()) return;
+         if (rQ(this._surveyManager)) return void eK.warn("init was not called");
+         const Xm = "string" == typeof mm ? this._getSurveyById(mm) : mm;
+         if (!(null == Xm ? void 0 : Xm.id)) return void eK.warn("Survey not found");
+         if (!bK.includes(Xm.type)) return void eK.warn(`Surveys of type ${Xm.type} cannot be rendered in the app`);
+         const Om = null == mQ ? void 0 : mQ.querySelector(xm);
+         if (Om) {
+           if (null === (am = Xm.appearance) || void 0 === am ? void 0 : am.surveyPopupDelaySeconds) {
+             eK.info(`Rendering survey ${Xm.id} with delay of ${Xm.appearance.surveyPopupDelaySeconds} seconds`);
+             const mm = setTimeout((() => {
+               var xm, am;
+               this._renderTimeouts.delete(mm), !this._disposed && this._configSource.isCapturing() && (eK.info(`Rendering survey ${Xm.id} with delay of ${null===(xm=Xm.appearance)||void 0===xm?void 0:xm.surveyPopupDelaySeconds} seconds`), null === (am = this._surveyManager) || vo … [truncated]
+             }), 1e3 * Xm.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(mm)
+ ... (18 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9335` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8713) · [Before (L9335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9335)

```diff
-         this.drawContext?.dispose()
+         xm.displayType !== fv ? this._surveyManager.handlePopoverSurvey(Xm, xm) : this.renderSurvey(Xm, xm.selector, xm.properties)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9337-L9363` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8715-L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8715-L8716) · [Before (L9337-L9363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9337-L9363)

```diff
-     }
-   },
-   43767: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => oh,
-       i: () => Th,
-       k: () => Rh,
-       n: () => nh
-     });
-     var xh = Bh(43775),
-       Vh = Bh(43780),
-       kh = Bh(43762),
-       Oh = Bh(43759),
-       vh = Bh(43796),
-       Zh = Bh(43785);
- 
- ... (11 more removed lines; see GitHub link above)
+       cancelPendingSurvey(mm) {
+         rQ(this._surveyManager) ? eK.warn("init was not called") : this._surveyManager.cancelSurvey(mm)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9365` → after: `L8718-L8722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8718-L8722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8718-L8722) · [Before (L9365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9365)

```diff
-     }
+       handlePageUnload() {
+         var mm, xm;
+         null === (mm = this._surveyManager) || void 0 === mm || null === (xm = mm.handlePageUnload) || void 0 === xm || xm.call(mm)
+       }
+     };
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9367-L9394` → after: `L8724-L8737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8724-L8737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8724-L8737) · [Before (L9367-L9394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9367-L9394)

```diff
-     function oh(hh, bh, Bh, Vh, kh, Oh, Zh) {
-       let Rh, nh;
-       const oh = (0, xh.f)() ? Oh?.getHostDocument() : null;
-       Rh = "string" === typeof bh ? bh : "string" === typeof bh.vertexSource ? "source:" + bh.vertexSource : "string" === typeof bh.vertexElement ? oh?.getElementById(bh.vertexElement) || bh.vertexElement : bh.vertex || bh, nh = "string" === typeof bh ? bh : "string" === typeof b … [truncated]
-       const Th = [void 0, void 0],
-         Hh = () => {
-           if (Th[0] && Th[1]) {
-             const [xh, Rh] = Th;
-             (0, vh.e)(hh), (0, vh.l)(xh, hh, ((xh, nh) => {
-               Zh && (Zh._vertexSourceCodeBeforeMigration = nh), Bh && (xh = Bh("vertex", xh)), hh.isFragment = !0, (0, vh.l)(Rh, hh, ((Oh, Rh) => {
-                 Zh && (Zh._fragmentSourceCodeBeforeMigration = Rh), Bh && (Oh = Bh("fragment", Oh));
-                 const nh = (0, vh.d)(xh, Oh, hh);
-                 hh = null;
-                 const oh = function(hh, bh, Bh, xh) {
-                   if (Bh) {
-                     return {
- ... (12 more removed lines; see GitHub link above)
+     function Ty(mm, xm, Qm) {
+       if (rQ(mm)) return !1;
+       switch (Qm) {
+         case "exact":
+           return mm === xm;
+         case "contains": {
+           const Qm = xm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(Qm, "i").test(mm)
+         }
+         case "regex":
+           try {
+             return new RegExp(xm).test(mm)
+           } catch (mm) {
+             return !1
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9396-L9410` → after: `L8739-L8740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8739-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8739-L8740) · [Before (L9396-L9410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9396-L9410)

```diff
-         };
-       Wh(Rh, "Vertex", "", (hh => {
-         Zh && (Zh._rawVertexSourceCode = hh), Th[0] = hh, Hh()
-       }), kh), Wh(nh, "Fragment", "Pixel", (hh => {
-         Zh && (Zh._rawFragmentSourceCode = hh), Th[1] = hh, Hh()
-       }), kh)
-     }
- 
-     function Wh(hh, bh, Bh, Vh, Oh, vh) {
-       if ("undefined" !== typeof HTMLElement && hh instanceof HTMLElement) {
-         return void Vh((0, xh.c)(hh))
-       }
-       if ("source:" === hh.substring(0, 7)) return void Vh(hh.substring(7));
-       if ("base64:" === hh.substring(0, 7)) {
-         return void Vh(window.atob(hh.substring(7)))
+         default:
+           return !1
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9419-L9426` → after: `L8743-L8779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8743-L8779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8743-L8779) · [Before (L9419-L9426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9419-L9426)

```diff
-     const Th = (hh, bh, Bh, xh) => {
-       try {
-         const kh = hh.context ? (0, Vh.B)(hh.context) : null;
-         kh && (kh.disableParallelShaderCompile = hh.disableParallelCompilation);
-         const Oh = hh.existingPipelineContext || bh(hh.shaderProcessingContext);
-         return Oh._name = hh.name, hh.name && kh && (kh.cachedPipelines[hh.name] = Oh), Bh(Oh, hh.vertex, hh.fragment, !!hh.createAsRaw, "", "", hh.rebuildRebind, hh.defines, hh.transformFeedbackVaryings, "", (() => {
-           xh(Oh, (() => {
-             hh.onRenderingStateCompiled?.(Oh)
+     var ry = class {
+         constructor(mm) {
+           this._instance = mm, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new zc, this._checkStep = (mm, xm) => this._checkStepEvent(mm, xm) && this._checkStepUrl(mm, xm) && this._checkStepElement(mm, xm) && this._checkStepProperties(m … [truncated]
+         }
+         init() {
+           var mm, xm;
+           kQ(null === (mm = this._instance) || void 0 === mm ? void 0 : mm._addCaptureHook) || (this._captureHookUnsubscribe = null === (xm = this._instance) || void 0 === xm ? void 0 : xm._addCaptureHook(((mm, xm) => {
+             this.on(mm, xm)
+           })))
+         }
+         dispose() {
+           var mm, xm;
+           null === (mm = this._captureHookUnsubscribe) || void 0 === mm || mm.call(this), this._captureHookUnsubscribe = void 0, null === (xm = this._instance) || void 0 === xm || null === (xm = xm.autocapture) || void 0 === xm || xm.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(mm) {
+           var xm, Qm;
+ ... (21 more added lines; see GitHub link above)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9428-L9521` → after: `L8781-L8788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8781-L8788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8781-L8788) · [Before (L9428-L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9428-L9521)

```diff
-         })), Oh
-       } catch (kh) {
-         throw Oh.c.Error("Error compiling effect"), kh
-       }
-     }
-   },
-   43755: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Zh
-     });
-     var xh = Bh(43744),
-       Vh = Bh(43759),
-       kh = Bh(43762),
-       Oh = Bh(43767),
-       vh = Bh(43799);
-     class Zh {
- ... (78 more removed lines; see GitHub link above)
+         }
+         _addActionHook(mm) {
+           this.onAction("actionCaptured", (xm => mm(xm)))
+         }
+         _checkAction(mm, xm) {
+           if (null == (null == xm ? void 0 : xm.steps)) return !1;
+           for (const Qm of xm.steps)
+             if (this._checkStep(mm, Qm)) return !0;
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9524-L9620` → after: `L8791-L8792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8791-L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8791-L8792) · [Before (L9524-L9620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9524-L9620)

```diff
-       }
-       _isReadyInternal() {
-         return !!this._engine.lBh || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
-       }
-       NK() {
-         return this._engine
-       }
-       getPipelineContext() {
-         return this._pipelineContext
-       }
-       getAttributesNames() {
-         return this._attributesNames
-       }
-       getAttributeLocation(hh) {
-         return this._attributes[hh]
-       }
- ... (81 more removed lines; see GitHub link above)
+         onAction(mm, xm) {
+           return this._debugEventEmitter.on(mm, xm)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9622-L9637` → after: `L8794-L8799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8794-L8799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8794-L8799) · [Before (L9622-L9637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9622-L9637)

```diff
-       }
-       _rebuildProgram(hh, bh, Bh, xh) {
-         this._isReady = !1, this._vertexSourceCodeOverride = hh, this._fragmentSourceCodeOverride = bh, this.onError = (hh, bh) => {
-           xh && xh(bh)
-         }, this.onCompiled = () => {
-           const hh = this.NK().scenes;
-           if (hh)
-             for (let bh = 0; bh < hh.length; bh++) hh[bh].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(Bh)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(hh) {
-         if (this._pipelineContext = hh, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let bh = 0; bh < this._attributesNames.length; bh++) {
-             const hh = this._attributesNames[bh];
-             this._attributeLocationByName[hh] = this._attributes[bh]
+         _checkStepUrl(mm, xm) {
+           if (null == xm ? void 0 : xm.url) {
+             var Qm;
+             const am = null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$current_url;
+             if (!am || "string" != typeof am) return !1;
+             if (!Ty(am, xm.url, xm.url_matching || "contains")) return !1
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9639-L9668` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8801) · [Before (L9639-L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9639-L9668)

```diff
-         this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Zh.AutomaticallyC … [truncated]
-       }
-       _prepareEffect() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const bh = this._pipelineContext;
-         this._isReady = !1;
-         try {
-           const Bh = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
-             xh = Bh ? null : this.defines,
-             Vh = Bh ? this._vertexSourceCodeOverride : this._vertexSourceCode,
-             kh = Bh ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
-             vh = this._engine;
-           this._pipelineContext = (0, Oh.i)({
-             existingPipelineContext: hh ? bh : null,
-             vertex: Vh,
-             fragment: kh,
- ... (14 more removed lines; see GitHub link above)
+           return !0
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9670-L9680` → after: `L8803-L8804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8803-L8804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8803-L8804) · [Before (L9670-L9680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9670-L9680)

```diff
-       }
-       _getShaderCodeAndErrorLine(hh, bh, Bh) {
-         const xh = Bh ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let Vh = null;
-         if (bh && hh) {
-           const kh = bh.match(xh);
-           if (kh && 2 === kh.length) {
-             const bh = parseInt(kh[1]),
-               xh = hh.split("\n", -1);
-             xh.length >= bh && (Vh = `Offending line [${bh}] in ${Bh?"fragment":"vertex"} code: ${xh[bh-1]}`)
-           }
+         _checkStepElement(mm, xm) {
+           return !!this._checkStepHref(mm, xm) && !!this._checkStepText(mm, xm) && !!this._checkStepSelector(mm, xm)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9682-L9718` → after: `L8806-L8841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8806-L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8806-L8841) · [Before (L9682-L9718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9682-L9718)

```diff
-         return [hh, Vh]
-       }
-       _processCompilationErrors(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof hh?.stack ? hh.stack : hh?.message ?? String(hh);
-         const Bh = this._attributesNames,
-           xh = this._fallbacks;
-         if (Vh.c.Error("Unable to compile effect:"), Vh.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Vh.c.Error(`Attributes: ${Bh.join(" ")}`), Vh.c.Error("Defines:\n" + this.defines), Zh.LogShaderCodeOnCompilationError) {
-           let hh, bh = null,
-             Bh = null;
-           this._pipelineContext?._getVertexShaderCode() && ([hh, bh] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), hh && (Vh.c.Error("Vertex code:"), Vh.c.Error(hh))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
-         }
-         Vh.c.Error("Error: " + this._compilationError);
-         const kh = () => {
-           this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
-             effect: this,
- ... (21 more removed lines; see GitHub link above)
+         _checkStepHref(mm, xm) {
+           var Qm;
+           if (!(null == xm ? void 0 : xm.href)) return !0;
+           const am = this._getElementsList(mm);
+           if (am.length > 0) return am.some((mm => Ty(mm.href, xm.href, xm.href_matching || "exact")));
+           const Xm = (null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$elements_chain) || "";
+           return !!Xm && Ty(function(mm) {
+             const xm = mm.match(/(?::|")href="(.*?)"/);
+             return xm ? xm[1] : ""
+           }(Xm), xm.href, xm.href_matching || "exact")
+         }
+         _checkStepText(mm, xm) {
+           var Qm;
+           if (!(null == xm ? void 0 : xm.text)) return !0;
+           const am = this._getElementsList(mm);
+           if (am.length > 0) return am.some((mm => Ty(mm.text, xm.text, xm.text_matching || "exact") || Ty(mm.$el_text, xm.text, xm.text_matching || "exact")));
+ ... (20 more added lines; see GitHub link above)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9720-L9721` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8843) · [Before (L9720-L9721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9720-L9721)

```diff
-           let Vh = 0;
-           for (const hh of this._samplerList) this._samplers[hh] = Vh, Vh += 1
+           return !1
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9723-L9859` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8845-L8847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8845-L8847) · [Before (L9723-L9859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9723-L9859)

```diff
-         this._engine.setTextureArray(this._samplers[hh], this._uniforms[hh], bh, hh)
-       }
-       bindUniformBuffer(hh, bh) {
-         const Bh = this._uniformBuffersNames[bh];
-         void 0 === Bh || Zh._BaseCache[Bh] === hh && this._engine._features.useUBOBindingCache || (Zh._BaseCache[Bh] = hh, this._engine.bindUniformBufferBase(hh, Bh, bh))
-       }
-       bindUniformBlock(hh, bh) {
-         this._engine.bindUniformBlock(this._pipelineContext, hh, bh)
-       }
-       setInt(hh, bh) {
-         return this._pipelineContext.setInt(hh, bh), this
-       }
-       setInt2(hh, bh, Bh) {
-         return this._pipelineContext.setInt2(hh, bh, Bh), this
-       }
-       setInt3(hh, bh, Bh, xh) {
- ... (121 more removed lines; see GitHub link above)
+         _getElementsList(mm) {
+           var xm;
+           return null == (null == mm || null === (xm = mm.properties) || void 0 === xm ? void 0 : xm.$elements) ? [] : null == mm ? void 0 : mm.properties.$elements
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9861-L9915` → after: `L8849-L8856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8849-L8856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8849-L8856) · [Before (L9861-L9915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9861-L9915)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Oh.n)(this._pipelineContext), this._engine._r … [truncated]
-       }
-       static RegisterShader(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         bh && (kh.d.GetShadersStore(xh)[`${hh}PixelShader`] = bh), Bh && (kh.d.GetShadersStore(xh)[`${hh}VertexShader`] = Bh)
-       }
-       static ResetCache() {
-         Zh._BaseCache = {}
-       }
-     }
-     Zh.LogShaderCodeOnCompilationError = !0, Zh.PersistentMode = !1, Zh.AutomaticallyClearCodeCache = !1, Zh._UniqueIdSeed = 0, Zh._BaseCache = {}, Zh.ShadersStore = kh.d.ShadersStore, Zh.IncludesShadersStore = kh.d.IncludesShadersStore
-   },
-   44195: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => xh
-     });
- ... (39 more removed lines; see GitHub link above)
+         _checkStepProperties(mm, xm) {
+           return !(null == xm ? void 0 : xm.properties) || 0 === xm.properties.length || nK(xm.properties.reduce(((mm, xm) => {
+             const Qm = tQ(xm.value) ? xm.value.map(String) : null != xm.value ? [String(xm.value)] : [];
+             return mm[xm.key] = {
+               values: Qm,
+               operator: xm.operator || "exact"
+             }, mm
+           }), {}), null == mm ? void 0 : mm.properties)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9917-L9993` → after: `L8858-L8969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8858-L8969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8858-L8969) · [Before (L9917-L9993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9917-L9993)

```diff
-         return hh
-       }
-     }
-   },
-   44043: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => nh,
-       d: () => ih,
-       f: () => Ch
-     });
-     var xh = Bh(43755),
-       Vh = Bh(43880),
-       kh = Bh(43900),
-       Oh = Bh(44026);
-     const vh = new Vh.d,
-       Zh = new Vh.d,
- ... (61 more removed lines; see GitHub link above)
+       },
+       dy = class {
+         constructor(mm, xm) {
+           var Qm, am;
+           this._pendingActivatedItems = [], this._instance = mm, this._onActivationChanged = xm, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Qm = this._instance) || void 0 === Qm || null = … [truncated]
+         }
+         _shouldPersistArmedActivation(mm) {
+           return !1
+         }
+         _getActivationTimestampsKey() {
+           return null
+         }
+         _writeActivationTimestamps(mm) {}
+         _clearActivationTimestampsStore() {}
+         _doesEventMatchFilter(mm, xm) {
+           return !!mm && nK(mm.propertyFilters, null == xm ? void 0 : xm.properties)
+ ... (96 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9995-L10137` → after: `L8971-L8985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8971-L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8971-L8985) · [Before (L9995-L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L9995-L10137)

```diff
-           return bh
-       }
-     }
-     const Kh = Oh.d,
-       mh = xh.d,
-       wh = Kh.prototype._updateMatrixForUniform,
-       lh = xh.d.prototype.setMatrix;
- 
-     function Ch() {
-       xh.d.prototype.setMatrix = lh, mh._setMatrixOverride = void 0, Kh.prototype._updateMatrixForUniform = wh, Kh.prototype._updateMatrixForUniformOverride = void 0
-     }
- 
-     function ih() {
-       mh.prototype._setMatrixOverride = lh, mh.prototype.setMatrix = function(hh, bh) {
-         return this._setMatrixOverride(hh, Xh(hh, bh)), this
-       }, Kh.prototype._updateMatrixForUniformOverride = wh, Kh.prototype._updateMatrixForUniform = function(hh, bh) {
- ... (127 more removed lines; see GitHub link above)
+           if (this._cancelEventToItems.has(mm)) {
+             const Qm = this._getMatchingItems(mm, xm, Jv);
+             Qm.length > 0 && (Xm.info("cancel event matched, cancelling items", {
+               event: mm,
+               itemsToCancel: Qm.map((mm => mm.id))
+             }), this._deactivateItems(Qm.map((mm => mm.id))), Qm.forEach((mm => this._cancelPendingItem(mm.id))))
+           }
+           if (!this._eventToItems.has(mm)) return;
+           Xm.info("event name matched", {
+             event: mm,
+             eventPayload: xm,
+             items: this._eventToItems.get(mm)
+           });
+           const nm = this._getMatchingItems(mm, xm, tv);
+           this._activateItems(nm.map((mm => mm.id)))
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10139-L10140` → after: `L8987-L8988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8987-L8988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8987-L8988) · [Before (L10139-L10140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10139-L10140)

```diff
-         get globalHue() {
-           return this._globalHue
+         onAction(mm) {
+           this._actionToItems.has(mm) && this._activateItems(this._actionToItems.get(mm) || [])
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10142-L10143` → after: `L8990-L9018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8990-L9018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L8990-L9018) · [Before (L10142-L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10142-L10143)

```diff
-         set globalHue(hh) {
-           this._globalHue = hh, this._dirty = !0
+         _activateItems(mm) {
+           var xm, Qm;
+           if (0 === mm.length) return;
+           const am = !!(null === (xm = this._instance) || void 0 === xm || null === (Qm = xm.get_session_id) || void 0 === Qm ? void 0 : Qm.call(xm)),
+             Xm = [];
+           for (const Om of mm) am && this._shouldPersistArmedActivation(Om) ? this._persistActivation(Om) && this._recordActivationTimestamp(Om) : Xm.push(Om);
+           Xm.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Xm])]), this._getLogger().info("updating activated items", {
+             activatedItems: this.getActivatedIds()
+           }), this._notifyActivationChanged()
+         }
+         _persistActivation(mm) {
+           this._pendingActivatedItems = this._pendingActivatedItems.filter((xm => xm !== mm));
+           const xm = this._getPersistedActivatedIds();
+           return !xm.includes(mm) && (this._setActivatedItems([...xm, mm]), this._stampActivationSession(), !0)
+         }
+         _deactivateItems(mm) {
+ ... (13 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10145-L10146` → after: `L9020-L9032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9020-L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9020-L9032) · [Before (L10145-L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10145-L10146)

```diff
-         get globalDensity() {
-           return this._globalDensity
+         _getRawActivationTimestamps() {
+           var mm;
+           const xm = this._getActivationTimestampsKey();
+           if (!xm) return {};
+           const Qm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[xm];
+           return Qm && "object" == typeof Qm ? Qm : {}
+         }
+         _recordActivationTimestamp(mm) {
+           if (!this._getActivationTimestampsKey()) return;
+           const xm = this._getRawActivationTimestamps();
+           this._writeActivationTimestamps(PX(PX({}, xm), {}, {
+             [mm]: Date.now()
+           }))
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10148-L10149` → after: `L9034-L9040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9034-L9040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9034-L9040) · [Before (L10148-L10149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10148-L10149)

```diff
-         set globalDensity(hh) {
-           this._globalDensity = hh, this._dirty = !0
+         _clearActivationTimestamps(mm) {
+           if (!this._getActivationTimestampsKey()) return;
+           const xm = this._getRawActivationTimestamps(),
+             Qm = {};
+           let am = !1;
+           for (const [Xm, Om] of Object.entries(xm)) mm.includes(Xm) ? am = !0 : Qm[Xm] = Om;
+           am && (ZQ(Qm) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Qm))
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10151-L10152` → after: `L9042-L9043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9042-L9043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9042-L9043) · [Before (L10151-L10152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10151-L10152)

```diff
-         get globalSaturation() {
-           return this._globalSaturation
+         _clearAllActivationTimestamps() {
+           this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10154-L10155` → after: `L9045-L9048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9045-L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9045-L9048) · [Before (L10154-L10155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10154-L10155)

```diff
-         set globalSaturation(hh) {
-           this._globalSaturation = hh, this._dirty = !0
+         getActivationTimestamp(mm) {
+           if (!this._getPersistedActivatedIds().includes(mm)) return;
+           const xm = this._getRawActivationTimestamps()[mm];
+           return dQ(xm) ? xm : void 0
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10157-L10158` → after: `L9050-L9078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9050-L9078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9050-L9078) · [Before (L10157-L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10157-L10158)

```diff
-         get globalExposure() {
-           return this._globalExposure
+         _getRawPersistedActivatedIds() {
+           var mm;
+           const xm = this._getActivatedKey();
+           return (null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[xm]) || []
+         }
+         _getPersistedActivatedIds() {
+           var mm, xm, Qm;
+           const am = this._getRawPersistedActivatedIds();
+           if (0 === am.length) return [];
+           const Xm = null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm ? void 0 : mm.props[this._getActivatedSessionKey()],
+             Om = null === (xm = this._instance) || void 0 === xm || null === (Qm = xm.get_session_id) || void 0 === Qm ? void 0 : Qm.call(xm);
+           return Om && Xm === Om ? am : []
+         }
+         _stampActivationSession() {
+           var mm, xm;
+           const Qm = null === (mm = this._instance) || void 0 === mm || null === (xm = mm.get_session_id) || void 0 === xm ? void 0 : xm.call(mm);
+ ... (13 more added lines; see GitHub link above)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10160-L10161` → after: `L9080-L9081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9080-L9081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9080-L9081) · [Before (L10160-L10161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10160-L10161)

```diff
-         set globalExposure(hh) {
-           this._globalExposure = hh, this._dirty = !0
+         getActivatedIds() {
+           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((mm => !this._isItemPermanentlyIneligible(mm)))
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10163-L10164` → after: `L9083-L9085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9083-L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9083-L9085) · [Before (L10163-L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10163-L10164)

```diff
-         get highlightsHue() {
-           return this._highlightsHue
+         dispose() {
+           var mm, xm, Qm;
+           null === (mm = this._sessionIdUnsubscribe) || void 0 === mm || mm.call(this), this._sessionIdUnsubscribe = void 0, null === (xm = this._captureHookUnsubscribe) || void 0 === xm || xm.call(this), this._captureHookUnsubscribe = void 0, null === (Qm = this._actionMatcher)  … [truncated]
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10166-L10167` → after: `L9087-L9088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9087-L9088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9087-L9088) · [Before (L10166-L10167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10166-L10167)

```diff
-         set highlightsHue(hh) {
-           this._highlightsHue = hh, this._dirty = !0
+         reset() {
+           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10169-L10170` → after: `L9090-L9091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9090-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9090-L9091) · [Before (L10169-L10170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10169-L10170)

```diff
-         get highlightsDensity() {
-           return this._highlightsDensity
+         getEventToItemsMap() {
+           return this._eventToItems
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10172-L10173` → after: `L9093-L9094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9093-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9093-L9094) · [Before (L10172-L10173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10172-L10173)

```diff
-         set highlightsDensity(hh) {
-           this._highlightsDensity = hh, this._dirty = !0
+         _getActionMatcher() {
+           return this._actionMatcher
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10175-L10176` → after: `L9096-L9099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9096-L9099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9096-L9099) · [Before (L10175-L10176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10175-L10176)

```diff
-         get highlightsSaturation() {
-           return this._highlightsSaturation
+       },
+       sy = class extends dy {
+         constructor(mm, xm) {
+           super(mm, xm)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10178-L10179` → after: `L9101-L9102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9101-L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9101-L9102) · [Before (L10178-L10179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10178-L10179)

```diff
-         set highlightsSaturation(hh) {
-           this._highlightsSaturation = hh, this._dirty = !0
+         _getActivatedKey() {
+           return vx
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10181-L10182` → after: `L9104-L9105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9104-L9105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9104-L9105) · [Before (L10181-L10182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10181-L10182)

```diff
-         get highlightsExposure() {
-           return this._highlightsExposure
+         _getActivatedSessionKey() {
+           return cx
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10184-L10185` → after: `L9107-L9108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9107-L9108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9107-L9108) · [Before (L10184-L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10184-L10185)

```diff
-         set highlightsExposure(hh) {
-           this._highlightsExposure = hh, this._dirty = !0
+         _getActivationTimestampsKey() {
+           return Kx
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10187-L10188` → after: `L9110-L9114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9110-L9114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9110-L9114) · [Before (L10187-L10188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10187-L10188)

```diff
-         get midtonesHue() {
-           return this._midtonesHue
+         _writeActivationTimestamps(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated_timestamps: mm
+           })
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10190-L10191` → after: `L9116-L9118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9116-L9118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9116-L9118) · [Before (L10190-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10190-L10191)

```diff
-         set midtonesHue(hh) {
-           this._midtonesHue = hh, this._dirty = !0
+         _clearActivationTimestampsStore() {
+           var mm;
+           null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_timestamps")
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10193-L10194` → after: `L9120-L9127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9120-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9120-L9127) · [Before (L10193-L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10193-L10194)

```diff
-         get midtonesDensity() {
-           return this._midtonesDensity
+         _shouldPersistArmedActivation(mm) {
+           var xm;
+           let Qm;
+           this._getItems((xm => {
+             Qm = xm.find((xm => xm.id === mm))
+           }));
+           const am = null == Qm || null === (xm = Qm.appearance) || void 0 === xm ? void 0 : xm.surveyPopupDelaySeconds;
+           return dQ(am) && am > 0
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10196-L10197` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9129-L9130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9129-L9130) · [Before (L10196-L10197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10196-L10197)

```diff
-         set midtonesDensity(hh) {
-           this._midtonesDensity = hh, this._dirty = !0
+         _getShownEventName() {
+           return ov
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10199-L10200` → after: `L9132-L9134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9132-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9132-L9134) · [Before (L10199-L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10199-L10200)

```diff
-         get midtonesSaturation() {
-           return this._midtonesSaturation
+         _getItems(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || xm.getSurveys(mm)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10202-L10203` → after: `L9136-L9138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9136-L9138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9136-L9138) · [Before (L10202-L10203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10202-L10203)

```diff
-         set midtonesSaturation(hh) {
-           this._midtonesSaturation = hh, this._dirty = !0
+         _cancelPendingItem(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || xm.cancelPendingSurvey(mm)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10205-L10206` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9140-L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9140-L9141) · [Before (L10205-L10206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10205-L10206)

```diff
-         get midtonesExposure() {
-           return this._midtonesExposure
+         _getLogger() {
+           return eK
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10208-L10209` → after: `L9143-L9147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9143-L9147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9143-L9147) · [Before (L10208-L10209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10208-L10209)

```diff
-         set midtonesExposure(hh) {
-           this._midtonesExposure = hh, this._dirty = !0
+         _setActivatedItems(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated: mm
+           })
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10211-L10212` → after: `L9149-L9153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9149-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9149-L9153) · [Before (L10211-L10212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10211-L10212)

```diff
-         get shadowsHue() {
-           return this._shadowsHue
+         _setActivatedSession(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated_session: mm
+           })
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10214-L10215` → after: `L9155-L9157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9155-L9157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9155-L9157) · [Before (L10214-L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10214-L10215)

```diff
-         set shadowsHue(hh) {
-           this._shadowsHue = hh, this._dirty = !0
+         _clearActivatedSession() {
+           var mm;
+           null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_session")
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10217-L10218` → after: `L9159-L9160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9159-L9160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9159-L9160) · [Before (L10217-L10218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10217-L10218)

```diff
-         get shadowsDensity() {
-           return this._shadowsDensity
+         _isItemPermanentlyIneligible() {
+           return !1
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10220-L10221` → after: `L9162-L9171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9162-L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9162-L9171) · [Before (L10220-L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10220-L10221)

```diff
-         set shadowsDensity(hh) {
-           this._shadowsDensity = hh, this._dirty = !0
+         _activationOutcome(mm, xm, Qm) {
+           var am;
+           if (mm === Tv && !1 === (null == Qm || null === (am = Qm.properties) || void 0 === am ? void 0 : am.$survey_completed)) return "ignore";
+           let Xm;
+           return this._getItems((mm => {
+             Xm = mm.find((mm => mm.id === xm))
+           })), !Xm || function(mm) {
+             var xm;
+             return QK(mm) && !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.events) || void 0 === xm ? void 0 : xm.repeatedActivation) || "always" === mm.schedule
+           }(Xm) ? mm === ov ? "consume" : "ignore" : mm === ov ? "persist" : mm === Sv || mm === Tv ? "consume" : "ignore"
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10223-L10224` → after: `L9173-L9174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9173-L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9173-L9174) · [Before (L10223-L10224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10223-L10224)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         getSurveys() {
+           return this.getActivatedIds()
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10226-L10227` → after: `L9176-L9177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9176-L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9176-L9177) · [Before (L10226-L10227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10226-L10227)

```diff
-         set shadowsSaturation(hh) {
-           this._shadowsSaturation = hh, this._dirty = !0
+         getEventToSurveys() {
+           return this.getEventToItemsMap()
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10229-L10230` → after: `L9179-L9182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9179-L9182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9179-L9182) · [Before (L10229-L10230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10229-L10230)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+       },
+       Gy = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10232-L10233` → after: `L9184-L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9184-L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9184-L9192) · [Before (L10232-L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10232-L10233)

```diff
-         set shadowsExposure(hh) {
-           this._shadowsExposure = hh, this._dirty = !0
+         initialize() {}
+         get(mm) {
+           if ("string" == typeof mm) return this._instance.get_property(mm);
+           const xm = {};
+           for (const Qm of mm) {
+             const mm = this._instance.get_property(Qm);
+             kQ(mm) || (xm[Qm] = mm)
+           }
+           return xm
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10235-L10236` → after: `L9194-L9197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9194-L9197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9194-L9197) · [Before (L10235-L10236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10235-L10236)

```diff
-         getClassName() {
-           return "ColorCurves"
+         set(mm, xm) {
+           this._instance.register("string" == typeof mm ? {
+             [mm]: xm
+           } : mm)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10238-L10239` → after: `L9199-L9200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9199-L9200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9199-L9200) · [Before (L10238-L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10238-L10239)

```diff
-         _getColorGradingDataToRef(bh, Bh, xh, Vh, kh) {
-           null != bh && (bh = hh._Clamp(bh, 0, 360), Bh = hh._Clamp(Bh, -100, 100), xh = hh._Clamp(xh, -100, 100), Vh = hh._Clamp(Vh, -100, 100), Bh = hh._ApplyColorGradingSliderNonlinear(Bh), Bh *= .5, Vh = hh._ApplyColorGradingSliderNonlinear(Vh), Bh < 0 && (Bh *= -1, bh = (bh  … [truncated]
+         remove(mm) {
+           "string" != typeof mm ? mm.forEach((mm => this._instance.unregister(mm))) : this._instance.unregister(mm)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10241-L10244` → after: `L9202-L9205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9202-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9202-L9205) · [Before (L10241-L10244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10241-L10244)

```diff
-         static _ApplyColorGradingSliderNonlinear(hh) {
-           hh /= 100;
-           let bh = Math.abs(hh);
-           return bh = Math.pow(bh, 2), hh < 0 && (bh *= -1), bh *= 100, bh
+       },
+       fy = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10246-L10276` → after: `L9207-L9213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9207-L9213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9207-L9213) · [Before (L10246-L10276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10246-L10276)

```diff
-         static _FromHSBToRef(bh, Bh, xh, Vh) {
-           let kh = hh._Clamp(bh, 0, 360);
-           const Oh = hh._Clamp(Bh / 100, 0, 1),
-             vh = hh._Clamp(xh / 100, 0, 1);
-           if (0 === Oh) Vh.r = vh, Vh.g = vh, Vh.b = vh;
-           else {
-             kh /= 60;
-             const hh = Math.floor(kh),
-               bh = kh - hh,
-               Bh = vh * (1 - Oh),
-               xh = vh * (1 - Oh * bh),
-               Zh = vh * (1 - Oh * (1 - bh));
-             switch (hh) {
-               case 0:
-                 Vh.r = vh, Vh.g = Zh, Vh.b = Bh;
-                 break;
- ... (15 more removed lines; see GitHub link above)
+         get() {
+           const mm = this._instance.config;
+           return {
+             disableSurveys: mm.disable_surveys,
+             cookielessMode: !!mm.cookieless_mode,
+             advancedEnableSurveys: mm.advanced_enable_surveys,
+             requestTimeoutMs: mm.surveys_request_timeout_ms
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10280-L10281` → after: `L9216-L9217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9216-L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9216-L9217) · [Before (L10280-L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10280-L10281)

```diff
-         static _Clamp(hh, bh, Bh) {
-           return Math.min(Math.max(hh, bh), Bh)
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10283-L10372` → after: `L9219-L9629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9219-L9629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9219-L9629) · [Before (L10283-L10372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10283-L10372)

```diff
-         clone() {
-           return lh.d.Clone((() => new hh), this)
-         }
-         serialize() {
-           return lh.d.Serialize(this)
-         }
-         _bind(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
-         }
-       }, (() => {
-         const Oh = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         bh = [(0, Vh.A)()], Bh = [(0, Vh.A)()], kh = [(0, Vh.A)()], vh = [(0, Vh.A)()], Zh = [(0, Vh.A)()], Rh = [(0, Vh.A)()], nh = [(0, Vh.A)()], oh = [(0, Vh.A)()], Wh = [(0, Vh.A)()], Th = [(0, Vh.A)()], Hh = [(0, Vh.A)()], th = [(0, Vh.A)()], (0, xh.h)(null, null, bh, {
-           kind: "field",
- ... (74 more removed lines; see GitHub link above)
+         isCapturing() {
+           return this._instance.is_capturing()
+         }
+         getExtensions() {
+           const mm = null == YQ ? void 0 : YQ.__PosthogExtensions__;
+           if (!mm) return;
+           const {
+             generateSurveys: xm,
+             loadExternalDependency: Qm
+           } = mm;
+           return {
+             generateSurveys: xm ? mm => xm(this._instance, mm) : void 0,
+             loadExternalDependency: Qm ? mm => Qm(this._instance, "surveys", mm) : void 0
+           }
+         }
+         createEventReceiver(mm) {
+ ... (395 more added lines; see GitHub link above)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10374-L10385` → after: `L9631-L9645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9631-L9645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9631-L9645) · [Before (L10374-L10385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10374-L10385)

```diff
-           metadata: Oh
-         }, dh, Ih), (0, xh.h)(null, null, nh, {
-           kind: "field",
-           name: "_highlightsSaturation",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "_highlightsSaturation" in hh,
-             get: hh => hh._highlightsSaturation,
-             set: (hh, bh) => {
-               hh._highlightsSaturation = bh
-             }
+           em = mm => {
+             var xm, Qm;
+             const Xm = null !== (xm = mm.json) && void 0 !== xm ? xm : {},
+               Om = 200 !== mm.statusCode;
+             if (this._requestInFlight = !1, Ym !== this._requestGeneration) return void ym();
+             if (this._trackStatusZeroReachability(mm.statusCode), Om || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), am.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Km, "skipped");
+             this._flagsLoadedFromRemote = !Om;
+             const gm = [];
+             mm.error ? gm.push(mm.error instanceof Error && "AbortError" === mm.error.name ? "timeout" : mm.error instanceof Error ? ly : "unknown_error") : 200 !== mm.statusCode && gm.push(`api_error_${mm.statusCode}`), Xm.errorsWhileComputingFlags && gm.push("errors_while_compu … [truncated]
+             const em = !!(null === (Qm = Xm.quotaLimited) || void 0 === Qm ? void 0 : Qm.includes("feature_flags"));
+             em && gm.push("quota_limited"), this._set({
+               [cm]: gm
+             }), em ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : am.disable_flags || this._receivedFeatureFlags … [truncated]
+               partialResponse: nm
+             }), this._settleReloads(Km, am.disable_flags ? "skipped" : gm.length || !Xm.flags && !Xm.featureFlags ? "error" : "loaded"), ym()
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10387-L10397` → after: `L9647-L9669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9647-L9669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9647-L9669) · [Before (L10387-L10397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10387-L10397)

```diff
-           metadata: Oh
-         }, Jh, Sh), (0, xh.h)(null, null, oh, {
-           kind: "field",
-           name: "_highlightsExposure",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "_highlightsExposure" in hh,
-             get: hh => hh._highlightsExposure,
-             set: (hh, bh) => {
-               hh._highlightsExposure = bh
+           Fm = mm => {
+             this._requestInFlight = !1, Ym === this._requestGeneration ? (this._set({
+               [cm]: [ly]
+             }), this._logger.error("Feature flag request failed", mm), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Km, "error"), ym()) : ym()
+           };
+         let Vm = null !== (xm = this._config.requestMaxRetries) && void 0 !== xm ? xm : 1;
+         const Dm = () => Vm > 0 && Ym === this._requestGeneration,
+           um = () => {
+             if (Ym !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Km, "skipped"), void ym();
+             try {
+               Qm.sendRequest(gm, {
+                 target: "flags",
+                 method: "POST",
+                 body: am,
+                 compression: this._config.compression,
+                 sentAt: "body",
+ ... (7 more added lines; see GitHub link above)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10399-L10478` → after: `L9671-L9681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9671-L9681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9671-L9681) · [Before (L10399-L10478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10399-L10478)

```diff
-           },
-           metadata: Oh
-         }, ah, Nh), (0, xh.h)(null, null, Wh, {
-           kind: "field",
-           name: "_midtonesHue",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "_midtonesHue" in hh,
-             get: hh => hh._midtonesHue,
-             set: (hh, bh) => {
-               hh._midtonesHue = bh
-             }
-           },
-           metadata: Oh
-         }, gh, Fh), (0, xh.h)(null, null, Th, {
- ... (64 more removed lines; see GitHub link above)
+           };
+         um()
+       }
+       _hasStatusZeroCircuitBreakerTripped() {
+         return IY(this._consecutiveStatusZeroFailures, 3)
+       }
+       _trackStatusZeroReachability(mm) {
+         this._consecutiveStatusZeroFailures = EY(mm, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
+       }
+       getFeatureFlag(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10480-L10623` → after: `L9683-L9797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9683-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9683-L9797) · [Before (L10480-L10623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10480-L10623)

```diff
-         let bh, Bh, Rh, Th, Hh, th, Xh, Ch, dh, Ih, Jh, Sh, ah, Nh, gh, Fh, sh, qh, zh, ch, Dh, jh, eh, Gh, yh, Ph, rh, Uh, Ah = [],
-           Mh = [],
-           Eh = [],
-           uh = [],
-           hb = [],
-           bb = [],
-           Bb = [],
-           xb = [],
-           Vb = [],
-           kb = [],
-           Ob = [],
-           vb = [],
-           Zb = [],
-           Rb = [],
-           nb = [],
-           ob = [],
- ... (128 more removed lines; see GitHub link above)
+         if (xm.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + mm + Ey);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const am = this.getFeatureFlagResult(mm, xm);
+         return null !== (Qm = null == am ? void 0 : am.variant) && void 0 !== Qm ? Qm : null == am ? void 0 : am.enabled
+       }
+       getFeatureFlagDetails(mm) {
+         return this.getFlagsWithDetails()[mm]
+       }
+       getFeatureFlagPayload(mm) {
+         const xm = this.getFeatureFlagResult(mm, {
+           send_event: !1
+         });
+         return null == xm ? void 0 : xm.payload
+       }
+       getFeatureFlagResult(mm) {
+ ... (99 more added lines; see GitHub link above)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10625-L10626` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9799-L9802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9799-L9802) · [Before (L10625-L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10625-L10626)

```diff
-           get vignetteCentreX() {
-             return this.vignetteCenterX
+           try {
+             xm(gm)
+           } catch (mm) {
+             Qm._logger.error("Remote config feature flag callback failed", mm)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10628-L10629` → after: `L9804-L9867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9804-L9867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9804-L9867) · [Before (L10628-L10629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10628-L10629)

```diff
-           set vignetteCentreX(hh) {
-             this.vignetteCenterX = hh
+         }))()
+       }
+       isFeatureEnabled(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (xm.fresh && !this._flagsLoadedFromRemote) return xm.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + mm + Ey), xm.defaultValue;
+         const Qm = this.getFeatureFlag(mm, xm);
+         return kQ(Qm) ? xm.defaultValue : !!Qm
+       }
+       addFeatureFlagsHandler(mm) {
+         this.featureFlagEventHandlers.push(mm)
+       }
+       removeFeatureFlagsHandler(mm) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((xm => xm !== mm))
+       }
+       receivedFeatureFlags(mm, xm, Qm) {
+ ... (48 more added lines; see GitHub link above)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10631-L10632` → after: `L9869-L9948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9869-L9948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9869-L9948) · [Before (L10631-L10632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10631-L10632)

```diff
-           get vignetteBlendMode() {
-             return this._vignetteBlendMode
+           let tm = bm,
+             Jm = Vm,
+             Am = cm;
+           if (null == Xm ? void 0 : Xm.partialResponse) {
+             const mm = Object.keys(tm),
+               Xm = Jm || {};
+             tm = PX(PX({}, xm), tm), Jm = PX(PX({}, Qm), Xm), mm.forEach((mm => {
+               mm in Xm || null == Jm || delete Jm[mm]
+             })), Am = PX(PX({}, am), Am)
+           } else if (mm.errorsWhileComputingFlags)
+             if (cm) {
+               const mm = new Set(Object.keys(cm).filter((mm => {
+                 var xm;
+                 return !(null === (xm = cm[mm]) || void 0 === xm ? void 0 : xm.failed)
+               })));
+               tm = PX(PX({}, xm), Object.fromEntries(Object.entries(tm).filter((xm => {
+ ... (64 more added lines; see GitHub link above)
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10634-L10635` → after: `L9950-L9969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9950-L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9950-L9969) · [Before (L10634-L10635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10634-L10635)

```diff
-           set vignetteBlendMode(hh) {
-             this._vignetteBlendMode !== hh && (this._vignetteBlendMode = hh, this._updateParameters())
+           if (mm && "object" == typeof mm) return this._set({
+             [tm]: mm
+           }), this._fireFeatureFlagsCallbacks(), void Iy.info("Flag overrides set", {
+             flags: mm
+           });
+           this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
+             overrideOptions: mm
+           })
+         } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
+       }
+       onFeatureFlags(mm) {
+         if (this.addFeatureFlagsHandler(mm), this._hasLoadedFlags) {
+           const {
+             flags: xm,
+             flagVariants: Qm
+           } = this._prepareFeatureFlagsForCallbacks();
+ ... (4 more added lines; see GitHub link above)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10637-L10638` → after: `L9971-L10029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9971-L10029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L9971-L10029) · [Before (L10637-L10638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10637-L10638)

```diff
-           get vignetteEnabled() {
-             return this._vignetteEnabled
+         }
+         return () => this.removeFeatureFlagsHandler(mm)
+       }
+       updateEarlyAccessFeatureEnrollment(mm, xm, Qm) {
+         var am;
+         const Xm = (this._prop("$early_access_features") || []).find((xm => xm.flagKey === mm)),
+           Om = {
+             [`$feature_enrollment/${mm}`]: xm
+           },
+           nm = {
+             $feature_flag: mm,
+             $feature_enrollment: xm,
+             $set: Om
+           };
+         Xm && (nm.$early_access_feature_name = Xm.name), Qm && (nm.$feature_enrollment_stage = Qm);
+         const Ym = PX(PX({}, this.getFlagVariants()), {}, {
+ ... (43 more added lines; see GitHub link above)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10640-L10641` → after: `L10031-L10034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10031-L10034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10031-L10034) · [Before (L10640-L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10640-L10641)

```diff
-           set vignetteEnabled(hh) {
-             this._vignetteEnabled !== hh && (this._vignetteEnabled = hh, this._updateParameters())
+           try {
+             mm(Om)
+           } catch (mm) {
+             Qm._logger.error("Early access feature callback failed", mm)
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10643-L10644` → after: `L10036-L10058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10036-L10058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10036-L10058) · [Before (L10643-L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10643-L10644)

```diff
-           get ditheringEnabled() {
-             return this._ditheringEnabled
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

#### 471. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10646-L10647` → after: `L10060-L10231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10060-L10231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10060-L10231) · [Before (L10646-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10646-L10647)

```diff
-           set ditheringEnabled(hh) {
-             this._ditheringEnabled !== hh && (this._ditheringEnabled = hh, this._updateParameters())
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

#### 472. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10649-L10650` → after: `L10233-L10251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10233-L10251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10233-L10251) · [Before (L10649-L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10649-L10650)

```diff
-           get ditheringIntensity() {
-             return this._ditheringIntensity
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

#### 473. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10652-L10665` → after: `L10253-L10339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10253-L10339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10253-L10339) · [Before (L10652-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10652-L10665)

```diff
-           set ditheringIntensity(hh) {
-             this._ditheringIntensity !== hh && (this._ditheringIntensity = hh, this._updateParameters())
-           }
-           get skipFinalColorClamp() {
-             return this._skipFinalColorClamp
-           }
-           set skipFinalColorClamp(hh) {
-             this._skipFinalColorClamp !== hh && (this._skipFinalColorClamp = hh, this._updateParameters())
-           }
-           get applyByPostProcess() {
-             return this._applyByPostProcess
-           }
-           set applyByPostProcess(hh) {
-             this._applyByPostProcess !== hh && (this._applyByPostProcess = hh, this._updateParameters())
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
+ ... (71 more added lines; see GitHub link above)
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10667-L10714` → after: `L10341-L10450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10341-L10450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10341-L10450) · [Before (L10667-L10714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10667-L10714)

```diff
-           get isEnabled() {
-             return this._isEnabled
-           }
-           set isEnabled(hh) {
-             this._isEnabled !== hh && (this._isEnabled = hh, this._updateParameters())
-           }
-           _updateParameters() {
-             this.onUpdateParameters.notifyObservers(this)
-           }
-           getClassName() {
-             return "ImageProcessingConfiguration"
-           }
-           prepareDefines(bh) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return bh.WHITEBALANCE = !1, bh.VIGNETTE = !1, bh.TONEMAPPING = 0, bh.CONTRAST = !1, bh.EXPOSURE = !1, bh.COLORCURVES = !1, bh.COLORGRADING = !1, bh. … [truncated]
-             if (bh.WHITEBALANCE = this._whiteBalanceEnabled, bh.VIGNETTE = this.vignetteEnabled, bh.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === hh._VIGNETTEMODE_MULTIPLY, bh.VIGNETTEBLENDMODEOPAQUE = !bh.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case hh.TONEMAPPING_KHR_PBR_NEUTRAL:
- ... (32 more removed lines; see GitHub link above)
+           Om && this._consoleRecorderUnpatchers.push(Oy(this._window.console, Xm, (mm => {
+             const nm = function() {
+               for (var Om = arguments.length, nm = new Array(Om), gm = 0; gm < Om; gm++) nm[gm] = arguments[gm];
+               try {
+                 am && xm._recordConsoleEntry(Xm, nm, Qm)
+               } catch (Xm) {}
+               return mm.apply(xm._window.console, nm)
+             };
+             return nm.__rrweb_original__ = Om, nm
+           })))
+         }
+         this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
+           this._stopConsoleRecorder()
+         }), 3e4)
+       }
+       _recordConsoleEntry(mm, xm, Qm) {
+ ... (94 more added lines; see GitHub link above)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L10716-L11078` → after: `L10452-L10480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10452-L10480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10452-L10480) · [Before (L10716-L11078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L10716-L11078)

```diff
-           clone() {
-             return lh.d.Clone((() => new hh), this)
-           }
-           serialize() {
-             return lh.d.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const kh = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           bh = [(0, Vh.d)()], Bh = [(0, Vh.A)()], Rh = [(0, Vh.v)("colorGradingTexture")], Th = [(0, Vh.A)()], Hh = [(0, Vh.A)()], th = [(0, Vh.A)()], Xh = [(0, Vh.A)()], Ch = [(0, Vh.A)()], dh = [(0, Vh.A)()], Ih = [(0, Vh.A)()], Jh = [(0, Vh.A)()], Sh = [(0, Vh.A)()], ah = [(0, … [truncated]
-             kind: "field",
- ... (347 more removed lines; see GitHub link above)
+         } else this._stopConsoleRecorder()
+       }
+       _createHost(mm, xm) {
+         const Qm = this._client;
+         return {
+           get isDisabled() {
+             return !1
+           },
+           get optedOut() {
+             return !Qm.canCapture
+           },
+           getPersistedProperty: xm => xm === vQ.LogsQueue ? mm() : void 0,
+           setPersistedProperty(mm, Qm) {
+             mm === vQ.LogsQueue && xm(null != Qm ? Qm : [])
+           },
+           _sendLogsBatch: mm => this._sendLogsBatch(mm),
+ ... (13 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11080-L11091` → after: `L10482-L10579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10482-L10579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10482-L10579) · [Before (L11080-L11091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11080-L11091)

```diff
-             metadata: kh
-           }, Ab, Mb), (0, xh.h)(null, null, Uh, {
-             kind: "field",
-             name: "outputTextureHeight",
-             static: !1,
-             private: !1,
-             access: {
-               has: hh => "outputTextureHeight" in hh,
-               get: hh => hh.outputTextureHeight,
-               set: (hh, bh) => {
-                 hh.outputTextureHeight = bh
-               }
+             Xm = setTimeout((() => {
+               this._logger.warn("Logs request timed out before receiving a response"), am({
+                 kind: "retry-later",
+                 error: ce(void 0, "logs request timed out")
+               })
+             }), 9e4),
+             Om = this._isRequestReady;
+           this._client.sendRequest("/i/v1/logs", {
+             method: "POST",
+             query: {
+               token: this._client.projectToken
+             },
+             body: mm,
+             compression: "best-available",
+             timeoutMs: 6e4
+           }).then((mm => {
+ ... (82 more added lines; see GitHub link above)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11093-L11098` → after: `L10581-L10609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10581-L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10581-L10609) · [Before (L11093-L11098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11093-L11098)

```diff
-             metadata: kh
-           }, Eb, ub), kh && Object.defineProperty(hh, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: kh
+             bm = JQ(cm.name) ? cm.name(Fm) : oQ(cm.name) ? cm.name : "http.client.request.duration";
+           if (!bm) return;
+           const Vm = nm && !Km ? void 0 : ((mm, xm) => mm ? 400 > mm ? void 0 : String(mm) : (null == xm ? void 0 : xm.name) || "_OTHER")(Km, Om),
+             Dm = PX(PX(PX(PX(PX({}, (mm => {
+               const xm = Ve.has(mm) ? mm : "_OTHER";
+               return PX({
+                 "http.request.method": xm
+               }, "_OTHER" === xm && mm !== xm ? {
+                 "http.request.method_original": mm
+               } : {})
+             })(Fm.method)), em ? (mm => {
+               return {
+                 "server.address": mm.hostname.startsWith("[") && mm.hostname.endsWith("]") ? mm.hostname.slice(1, -1) : mm.hostname,
+                 "server.port": Number(mm.port) || be[mm.protocol],
+                 "url.scheme": mm.protocol.slice(0, -1),
+                 "url.template": (xm = mm.pathname, xm.split("/").map((mm => (mm => /^\d+$/.test(mm) || mm.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(mm))(mm) ? ":id" : mm)).join("/"))
+ ... (13 more added lines; see GitHub link above)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11100-L11102` → after: `L10611-L10674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10611-L10674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10611-L10674) · [Before (L11100-L11102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11100-L11102)

```diff
-         })(), hh.TONEMAPPING_STANDARD = 0, hh.TONEMAPPING_ACES = 1, hh.TONEMAPPING_KHR_PBR_NEUTRAL = 2, hh.PrepareUniforms = Lh, hh.PrepareSamplers = ph, hh._VIGNETTEMODE_MULTIPLY = 0, hh._VIGNETTEMODE_OPAQUE = 1, hh
-       })(),
-       Jh = !1;
+         } catch (mm) {
+           ee.error("Failed to record network metric", mm)
+         }
+       },
+       Pe = () => {},
+       te = (mm, xm) => JQ(null == Cx ? void 0 : Cx.fetch) ? Oy(Cx, "fetch", (Qm => function() {
+         for (var am = arguments.length, Xm = new Array(am), Om = 0; Om < am; Om++) Xm[Om] = arguments[Om];
+         const nm = Fe(),
+           gm = Qm.apply(this, Xm);
+         if (!xm()) return gm;
+         try {
+           var Ym, cm, Km;
+           const [Qm, am] = Xm, Om = De(null !== (Ym = null !== (cm = null == am ? void 0 : am.method) && void 0 !== cm ? cm : null == Qm ? void 0 : Qm.method) && void 0 !== Ym ? Ym : "GET", null !== (Km = null == Qm ? void 0 : Qm.url) && void 0 !== Km ? Km : Qm);
+           return gm.then((Qm => (ue(mm, Om, null == Qm ? void 0 : Qm.status, nm, xm, void 0, !0), Qm)), (Qm => {
+             throw ue(mm, Om, void 0, nm, xm, Qm), Qm
+           }))
+ ... (48 more added lines; see GitHub link above)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11105-L11106` → after: `L10677-L10683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10677-L10683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10677-L10683) · [Before (L11105-L11106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11105-L11106)

```diff
-       const bh = lh.d.Parse((() => new Ih), hh, null, null);
-       return void 0 !== hh.vignetteCentreX && (bh.vignetteCenterX = hh.vignetteCentreX), void 0 !== hh.vignetteCentreY && (bh.vignetteCenterY = hh.vignetteCentreY), bh
+       if (mm) return !0 === mm ? {
+         intent: !0,
+         model: !0
+       } : {
+         intent: !1 !== mm.intent,
+         model: !1 !== mm.model
+       }
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11109-L11110` → after: `L10686-L10687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10686-L10687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10686-L10687) · [Before (L11109-L11110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11109-L11110)

```diff
-     function ah() {
-       Jh || (Jh = !0, Ih.Parse = Sh, lh.d._ImageProcessingConfigurationParser = Sh, (0, dh.e)("BABYLON.ImageProcessingConfiguration", Ih))
+     function Se(mm, xm) {
+       return {}.hasOwnProperty.call(mm, xm)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11112-L11220` → after: `L10689-L10758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10689-L10758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10689-L10758) · [Before (L11112-L11220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11112-L11220)

```diff
-   },
-   44140: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Kh
-     });
-     var xh = Bh(43917),
-       Vh = Bh(43923),
-       kh = Bh(43999),
-       Oh = Bh(43744),
-       vh = Bh(43747),
-       Zh = Bh(44146),
-       Rh = Bh(44026),
-       nh = Bh(43759),
-       oh = Bh(44086),
-       Wh = Bh(44163),
-       Th = Bh(43936);
- ... (93 more removed lines; see GitHub link above)
+ 
+     function Te(mm, xm) {
+       const Qm = Object.create(mm);
+       return xm && Object.defineProperty(Qm, "inputSchema", {
+         configurable: !0,
+         enumerable: !0,
+         writable: !0,
+         value: xm
+       }), Qm
+     }
+ 
+     function re(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       if (!oQ(mm)) return;
+       const am = mm.trim();
+       return am ? (Qm ? function(mm, xm) {
+ ... (54 more added lines; see GitHub link above)
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11222-L11518` → after: `L10760-L10764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10760-L10764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10760-L10764) · [Before (L11222-L11518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11222-L11518)

```diff
-       }, (() => {
-         const Th = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         bh = [(0, Vh.A)()], Bh = [(0, Vh.A)()], kh = [(0, Vh.A)()], Oh = [(0, Vh.A)()], vh = [(0, Vh.A)()], Zh = [(0, Vh.A)()], Rh = [(0, Vh.A)()], nh = [(0, Vh.A)()], oh = [(0, Vh.A)()], Wh = [(0, Vh.A)()], Hh = [(0, Vh.A)()], th = [(0, Vh.A)()], (0, xh.h)(hh, null, bh, {
-           kind: "getter",
-           name: "func",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "func" in hh,
-             get: hh => hh.func
-           },
-           metadata: Th
-         }, null, fh), (0, xh.h)(hh, null, Bh, {
-           kind: "getter",
-           name: "backFunc",
-           static: !1,
- ... (281 more removed lines; see GitHub link above)
+       },
+       Ge = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11520-L11529` → after: `L10766-L10767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10766-L10767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10766-L10767) · [Before (L11520-L11529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11520-L11529)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(bh) {
-           this.fillMode = bh ? hh.WireFrameFillMode : hh.TriangleFillMode
-         }
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case hh.PointFillMode:
-             case hh.PointListDrawMode:
-               return !0
+           get _persistence() {
+             return this._instance.persistence
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11531-L11678` → after: `L10769-L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10769-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10769-L10791) · [Before (L11531-L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11531-L11678)

```diff
-           return this._scene.forcePointsCloud
-         }
-         set pointsCloud(bh) {
-           this.fillMode = bh ? hh.PointFillMode : hh.TriangleFillMode
-         }
-         get fillMode() {
-           return this._fillMode
-         }
-         set fillMode(bh) {
-           this._fillMode !== bh && (this._fillMode = bh, this.markAsDirty(hh.MiscDirtyFlag))
-         }
-         get useLogarithmicDepth() {
-           return this._useLogarithmicDepth
-         }
-         set useLogarithmicDepth(hh) {
-           const bh = this.KBh().NK().getCaps().fragmentDepthSupported;
- ... (132 more removed lines; see GitHub link above)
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

#### 485. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11680-L11682` → after: `L10793-L10798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10793-L10798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10793-L10798) · [Before (L11680-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const hh = this._scene.NK();
-             this._cachedColorWriteState = hh.getColorWrite(), hh.setColorWrite(!1)
+           dispose() {
+             let {
+               discardBufferedEvents: mm = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var xm;
+             this._sessionRecordingDisposed = !0, null == mQ || null === (xm = mQ.removeEventListener) || void 0 === xm || xm.call(mQ, "visibilitychange", this._onVisibilityChange), mm ? this._discardRecording(!0) : this.stopRecording()
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11684-L11686` → after: `L10800-L10805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10800-L10805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10800-L10805) · [Before (L11684-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const hh = this._scene.NK();
-             this._cachedDepthFunctionState = hh.getDepthFunction() || 0, hh.setDepthFunction(this.depthFunction)
+           get _isRecordingEnabled() {
+             var mm;
+             const xm = !!(null === (mm = this._instance.get_property("$session_recording_remote_config")) || void 0 === mm ? void 0 : mm.enabled),
+               Qm = !this._config.disable_session_recording,
+               am = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return Cx && xm && Qm && !am
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11688-L11691` → after: `L10807-L10827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10807-L10827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10807-L10827) · [Before (L11688-L11691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11688-L11691)

```diff
-         }
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.NK().setDepthFunction(this._cachedDepthFunctionState)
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
+ ... (5 more added lines; see GitHub link above)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11693-L11694` → after: `L10829-L10831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10829-L10831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10829-L10831) · [Before (L11693-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.NK().setDepthWrite(this._cachedDepthWriteState)
+           stopRecording() {
+             var mm, xm;
+             null === (mm = this._persistFlagsOnSessionListener) || void 0 === mm || mm.call(this), this._persistFlagsOnSessionListener = void 0, null === (xm = this._lazyLoadedSessionRecording) || void 0 === xm || xm.stop()
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11696-L11697` → after: `L10833-L10838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10833-L10838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10833-L10838) · [Before (L11696-L11697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.NK().setColorWrite(this._cachedColorWriteState)
+           _discardRecording() {
+             let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             var xm, Qm;
+             null === (xm = this._persistFlagsOnSessionListener) || void 0 === xm || xm.call(this), this._persistFlagsOnSessionListener = void 0, null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm || Qm.discard({
+               discardProducerEvents: mm
+             })
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11699-L11717` → after: `L10840-L10886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10840-L10886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10840-L10886) · [Before (L11699-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11699-L11717)

```diff
-         }
-         getAnimatables() {
-           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
-         }
-         getActiveTextures() {
-           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
-         }
-         hasTexture(hh) {
-           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = hh, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
-         }
-         clone(hh) {
-           return null
-         }
-         _clonePlugins(bh, Bh) {
-           const xh = {};
-           if (this._serializePlugins(xh), hh._ParsePlugins(xh, bh, this._scene, Bh), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           _resetSampling() {
+             var mm, xm;
+             null === (mm = this._persistence) || void 0 === mm || mm.unregister("$session_is_sampled"), null === (xm = this._persistence) || void 0 === xm || xm.unregister("$replay_sample_rate")
+           }
+           _validateSampleRate(mm, xm) {
+             if (rQ(mm)) return null;
+             const Qm = dQ(mm) ? mm : parseFloat(mm);
+             return "number" != typeof(am = Qm) || !Number.isFinite(am) || 0 > am || am > 1 ? (Fy.warn(`${xm} must be between 0 and 1. Ignoring invalid value:`, mm), null) : Qm;
+             var am
+           }
+           _persistRemoteConfig(mm) {
+             if (this._persistence) {
+               var xm, Qm;
+               const am = this._persistence,
+                 Xm = () => {
+                   var xm;
+ ... (31 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11719-L11725` → after: `L10888-L10958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10888-L10958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10888-L10958) · [Before (L11719-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const hh = [];
-             for (const bh in this.meshMap) {
-               const Bh = this.meshMap[bh];
-               Bh && hh.push(Bh)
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

#### 492. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11727` → after: `L10960-L10970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10960-L10970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10960-L10970) · [Before (L11727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11727)

```diff
-             return hh
+             return PX(PX({}, xm), (null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm ? void 0 : mm.sdkDebugProperties) || {
+               $recording_status: this.status
+             })
+           }
+           tryAddCustomEvent(mm, xm) {
+             var Qm;
+             return !!(null === (Qm = this._lazyLoadedSessionRecording) || void 0 === Qm ? void 0 : Qm.tryAddCustomEvent(mm, xm))
+           }
+           flushBeforeIdentityReset() {
+             var mm, xm;
+             null === (mm = this._lazyLoadedSessionRecording) || void 0 === mm || null === (xm = mm.flushBeforeIdentityReset) || void 0 === xm || xm.call(mm)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11820-L11827` → after: `L10973-L11009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10973-L11009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L10973-L11009) · [Before (L11820-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11820-L11827)

```diff
-         _checkScenePerformancePriority() {
-           if (0 !== this._scene.performancePriority) {
-             this.checkReadyOnlyOnce = !0;
-             const hh = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
-               this.checkReadyOnlyOnce = !1
-             }));
-             this.mBh.add((() => {
-               this._scene.onScenePerformancePriorityChangedObservable.remove(hh)
+       },
+       fe = {
+         autocapture: class extends my {
+           constructor(mm) {
+             super(new xy(mm)), this.instance = mm
+           }
+         },
+         historyAutocapture: class {
+           constructor(mm) {
+             this._isFlushingPageview = !1, this._instance = mm, this._lastLocation = this._getCurrentLocation()
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get isEnabled() {
+             const mm = this._getCaptureOptions();
+ ... (21 more added lines; see GitHub link above)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L11830-L12027` → after: `L11012-L11017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11012-L11017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11012-L11017) · [Before (L11830-L12027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L11830-L12027)

```diff
-         }
-         setPrePassRenderer(hh) {
-           return !1
-         }
-         dispose(hh, bh, Bh) {
-           const xh = this.KBh();
-           if (xh.stopAnimation(this), xh.freeProcessedMaterials(), xh.removeMaterial(this), this._eventInfo.forceDisposeTextures = bh, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const hh = this._parentContainer.materials.indexOf(this);
-             hh > -1 && this._parentContainer.materials.splice(hh, 1), this._parentContainer = null
-           }
-           if (!0 !== Bh)
-             if (this.meshMap)
-               for (const Vh in this.meshMap) {
-                 const hh = this.meshMap[Vh];
-                 this._disposeMeshResources(hh)
-               } else {
- ... (182 more removed lines; see GitHub link above)
+           _getCurrentLocation() {
+             const mm = null == Cx ? void 0 : Cx.location;
+             if (null == mm ? void 0 : mm.pathname) return {
+               pathname: mm.pathname,
+               search: mm.search,
+               hash: mm.hash
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L12029-L12040` → after: `L11019-L11048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11019-L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11019-L11048) · [Before (L12029-L12040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L12029-L12040)

```diff
-           },
-           metadata: kh
-         }, kb, Ob), (0, xh.h)(null, null, Ch, {
-           kind: "field",
-           name: "_alpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "_alpha" in hh,
-             get: hh => hh._alpha,
-             set: (hh, bh) => {
-               hh._alpha = bh
+           }
+           _getCaptureOptions() {
+             const mm = this._instance.config.capture_pageview;
+             return "history_change" === mm ? {
+               path: !0
+             } : AQ(mm) ? mm : {}
+           }
+           _shouldCaptureHashChanges() {
+             return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
+           }
+           _hasLocationChanged(mm) {
+             const xm = this._getCaptureOptions(),
+               Qm = this._lastLocation;
+             return !(!Qm || !(xm.path && mm.pathname !== Qm.pathname || xm.search && mm.search !== Qm.search || this._shouldCaptureHashChanges(xm) && mm.hash !== Qm.hash))
+           }
+           _capturePageview(mm) {
+ ... (14 more added lines; see GitHub link above)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L12042-L12053` → after: `L11050-L11066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11050-L11066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11050-L11066) · [Before (L12042-L12053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L12042-L12053)

```diff
-           },
-           metadata: kh
-         }, vb, Zb), (0, xh.h)(null, null, ih, {
-           kind: "field",
-           name: "_backFaceCulling",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "_backFaceCulling" in hh,
-             get: hh => hh._backFaceCulling,
-             set: (hh, bh) => {
-               hh._backFaceCulling = bh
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
+                 In.error("Error capturing deferred pageview", mm)
+               } finally {
+                 this._isFlushingPageview = !1
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L12055-L12066` → after: `L11068-L11075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11068-L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11068-L11075) · [Before (L12055-L12066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L12055-L12066)

```diff
-           },
-           metadata: kh
-         }, Rb, nb), (0, xh.h)(null, null, Yh, {
-           kind: "field",
-           name: "_textureRepetitionMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "_textureRepetitionMode" in hh,
-             get: hh => hh._textureRepetitionMode,
-             set: (hh, bh) => {
-               hh._textureRepetitionMode = bh
+           }
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const mm = () => {
+               this._capturePageview("popstate")
+             };
+             Rn(Cx, "popstate", mm), this._popstateListener = () => {
+               Cx && Cx.removeEventListener("popstate", mm)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L12068-L12079` → after: `L11077-L11084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11077-L11084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11077-L11084) · [Before (L12068-L12079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L12068-L12079)

```diff
-           },
-           metadata: kh
-         }, ob, Wb), (0, xh.h)(null, null, Qh, {
-           kind: "field",
-           name: "textureRepetitionHexTilingParams",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "textureRepetitionHexTilingParams" in hh,
-             get: hh => hh.textureRepetitionHexTilingParams,
-             set: (hh, bh) => {
-               hh.textureRepetitionHexTilingParams = bh
+           }
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const mm = () => {
+               this._capturePageview("hashchange")
+             };
+             Rn(Cx, "hashchange", mm), this._hashchangeListener = () => {
+               Cx && Cx.removeEventListener("hashchange", mm)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L12081-L12092` → after: `L11086-L11112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11086-L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11086-L11112) · [Before (L12081-L12092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L12081-L12092)

```diff
-           },
-           metadata: kh
-         }, Tb, Hb), (0, xh.h)(null, null, Lh, {
-           kind: "field",
-           name: "_cullBackFaces",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "_cullBackFaces" in hh,
-             get: hh => hh._cullBackFaces,
-             set: (hh, bh) => {
-               hh._cullBackFaces = bh
+           }
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
+           }
+           constructor(mm) {
+             var xm;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = mm, this._enabledServerSide = !!(null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.props[Nm]), this.rageclicks = new zK(mm.config.rageclick)
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get flushIntervalMilliseconds() {
+             let mm = 5e3;
+             return AQ(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (mm = this._config.capture_heatmaps.flush_interval_milliseconds), mm
+ ... (11 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L12094-L12105` → after: `L11114-L11173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11114-L11173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11114-L11173) · [Before (L12094-L12105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L12094-L12105)

```diff
-           },
-           metadata: kh
-         }, tb, fb), (0, xh.h)(null, null, ph, {
-           kind: "field",
-           name: "sideOrientation",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "sideOrientation" in hh,
-             get: hh => hh.sideOrientation,
-             set: (hh, bh) => {
-               hh.sideOrientation = bh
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

#### 501. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30368-L30370` → after: `L11176-L11201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11176-L11201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11176-L11201) · [Before (L30368-L30370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30368-L30370)

```diff
-           const kh = xh.hasThinInstances || "InstancedMesh" === xh.getClassName() || "InstancedLinesMesh" === xh.getClassName() || Bh.getCaps().instancedArrays && xh.instances.length > 0;
-           for (let hh = 0, bh = this._isReadyForMeshStage; hh < bh.length; hh++) {
-             bh[hh].action(xh, kh) || (Vh = !1)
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
+ ... (10 more added lines; see GitHub link above)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30372-L30383` → after: `L11203-L11274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11203-L11274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11203-L11274) · [Before (L30372-L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30372-L30383)

```diff
-           if (!bh) continue;
-           const Oh = xh.material || this.defaultMaterial;
-           if (Oh)
-             if (Oh._storeEffectOnSubMeshes)
-               for (const hh of xh.wBh) {
-                 const bh = hh.FBh();
-                 bh && bh.hasRenderTargetTextures && null != bh.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(bh) && (this._processedMaterials.push(bh), this._materialsRenderTargets.concatWithNoDuplicate(bh.getRenderTargetTextures()))
-               } else Oh.hasRenderTargetTextures && null != Oh.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Oh) && (this._processedMaterials.push(Oh), this._materialsRenderTargets.concatWithNoDuplicate(Oh.getRenderTargetTextures()))
-         }
-         if (bh) {
-           for (hh = 0; hh < this._materialsRenderTargets.length; ++hh) {
-             this._materialsRenderTargets.data[hh].isReadyForRendering() || (Vh = !1)
+         },
+         deadClicksAutocapture: kY,
+         webVitalsAutocapture: class {
+           constructor(mm) {
+             var xm;
+             this._instance = mm, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
+               navigationKey: void 0,
+               url: void 0,
+               metrics: [],
+               firstMetricTimestamp: void 0
+             }, this._flushToCapture = () => {
+               clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", PX({
+                 $current_url: this._buffer.url
+               }, this._buffer.metrics.reduce(((mm, xm) => PX(PX({}, mm), {}, {
+                 [`$web_vitals_${xm.name}_event`]: PX({}, xm),
+                 [`$web_vitals_${xm.name}_value`]: xm.value
+ ... (56 more added lines; see GitHub link above)
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30385-L30386` → after: `L11276-L11277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11276-L11277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11276-L11277) · [Before (L30385-L30386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30385-L30386)

```diff
-           for (hh = 0; hh < this.customRenderTargets.length; ++hh) {
-             this.customRenderTargets[hh].isReadyForRendering() || (Vh = !1)
+           get _perfConfig() {
+             return this._instance.config.capture_performance
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30388-L30543` → after: `L11279-L11282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11279-L11282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11279-L11282) · [Before (L30388-L30543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30388-L30543)

```diff
-         }
-         for (hh = 0; hh < this.geometries.length; hh++) {
-           2 === this.geometries[hh].delayLoadState && (Vh = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const kh of this.activeCameras) kh.isReady(!0) || (Vh = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (Vh = !1));
-         for (const kh of this.particleSystems) kh.isReady() || (Vh = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const kh of this.proceduralTextures) kh.isReady() || (Vh = !1);
-         if (this.layers)
-           for (const kh of this.layers) kh.isReady() || (Vh = !1);
-         if (this.effectLayers)
-           for (const kh of this.effectLayers) kh.isLayerReady() || (Vh = !1);
-         for (const kh of this._isReadyChecks) kh.isReady() || (Vh = !1);
-         return Bh.areAllEffectsReady() || (Vh = !1), Bh.currentRenderPassId = xh, Vh
- ... (140 more removed lines; see GitHub link above)
+           get allowedMetrics() {
+             var mm, xm;
+             const Qm = AQ(this._perfConfig) ? null === (mm = this._perfConfig) || void 0 === mm ? void 0 : mm.web_vitals_allowed_metrics : void 0;
+             return rQ(Qm) ? (null === (xm = this._instance.persistence) || void 0 === xm ? void 0 : xm.props.$web_vitals_allowed_metrics) || vy : Qm
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30545-L30594` → after: `L11284-L11285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11284-L11285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11284-L11285) · [Before (L30545-L30594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30545-L30594)

```diff
-           hh._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), hh.parent || hh._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(hh), bh
-       }
-       removeSkeleton(hh) {
-         const bh = this.skeletons.indexOf(hh);
-         return -1 !== bh && (this.skeletons.splice(bh, 1), this.onSkeletonRemovedObservable.notifyObservers(hh), this._executeActiveContainerCleanup(this._activeSkeletons)), bh
-       }
-       removeMorphTargetManager(hh) {
-         const bh = this.morphTargetManagers.indexOf(hh);
-         return -1 !== bh && this.morphTargetManagers.splice(bh, 1), bh
-       }
-       removeLight(hh) {
-         const bh = this.lights.indexOf(hh);
-         if (-1 !== bh) {
-           for (const bh of this.meshes) bh._removeLightSource(hh, !1);
- ... (34 more removed lines; see GitHub link above)
+           get flushToCaptureTimeoutMs() {
+             return (AQ(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30596-L30726` → after: `L11287-L11341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11287-L11341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11287-L11341) · [Before (L30596-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30596-L30726)

```diff
-           hh._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(hh), bh
-       }
-       removeActionManager(hh) {
-         const bh = this.actionManagers.indexOf(hh);
-         return -1 !== bh && this.actionManagers.splice(bh, 1), bh
-       }
-       removeTexture(hh) {
-         const bh = this.textures.indexOf(hh);
-         return -1 !== bh && this.textures.splice(bh, 1), this.onTextureRemovedObservable.notifyObservers(hh), bh
-       }
-       removeFrameGraph(hh) {
-         const bh = this.frameGraphs.indexOf(hh);
-         return -1 !== bh && this.frameGraphs.splice(bh, 1), this.onFrameGraphRemovedObservable.notifyObservers(hh), bh
-       }
- ... (115 more removed lines; see GitHub link above)
+           get attributionMetrics() {
+             const mm = AQ(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
+             return GQ(mm) ? mm ? vy : [] : tQ(mm) ? mm : cy
+           }
+           get useAttribution() {
+             return this.attributionMetrics.length > 0
+           }
+           get useSoftNavs() {
+             const mm = AQ(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
+             return null != mm && mm
+           }
+           get _maxAllowedValue() {
+             const mm = AQ(this._perfConfig) && dQ(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Yy;
+             return mm > 0 && 6e4 >= mm ? Yy : mm
+           }
+           get isEnabled() {
+ ... (39 more added lines; see GitHub link above)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30849-L30907` → after: `L11344-L11688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11344-L11688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11344-L11688) · [Before (L30849-L30907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30849-L30907)

```diff
-         return this._geometriesByUniqueId && (this._geometriesByUniqueId[hh.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(hh), !0
-       }
-       getGeometries() {
-         return this.geometries
-       }
-       getMeshById(hh) {
-         for (let bh = 0; bh < this.meshes.length; bh++)
-           if (this.meshes[bh].id === hh) return this.meshes[bh];
-         return null
-       }
-       getMeshesById(hh) {
-         return this.meshes.filter((function(bh) {
-           return bh.id === hh
-         }))
-       }
-       getTransformNodeById(hh) {
- ... (43 more removed lines; see GitHub link above)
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
+ ... (329 more added lines; see GitHub link above)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30909-L30975` → after: `L11690-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11690-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11690-L11805) · [Before (L30909-L30975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(hh) {
-         const bh = this.getMeshById(hh);
-         if (bh) return bh;
-         const Bh = this.getTransformNodeById(hh);
-         if (Bh) return Bh;
-         const xh = this.getLightById(hh);
-         if (xh) return xh;
-         const Vh = this.getCameraById(hh);
-         if (Vh) return Vh;
-         const kh = this.getBoneById(hh);
-         return kh || null
-       }
-       getNodeByName(hh) {
-         const bh = this.getMeshByName(hh);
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

#### 509. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30978-L30985` → after: `L11808-L12016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11808-L12016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L11808-L12016) · [Before (L30978-L30985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(hh) {
-         for (let bh = 0; bh < this.morphTargetManagers.length; ++bh) {
-           const Bh = this.morphTargetManagers[bh];
-           for (let bh = 0; bh < Bh.numTargets; ++bh) {
-             const xh = Bh.getTarget(bh);
-             if (xh.name === hh) return xh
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

#### 510. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30988-L30993` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12019-L12053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12019-L12053) · [Before (L30988-L30993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(hh) {
-         for (let bh = 0; bh < this.postProcesses.length; ++bh) {
-           const Bh = this.postProcesses[bh];
-           if (Bh.name === hh) return Bh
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

#### 511. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L30995-L31018` → after: `L12055-L12083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12055-L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12055-L12083) · [Before (L30995-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(hh) {
-         return -1 !== this._activeMeshes.indexOf(hh)
-       }
-       get uid() {
-         return this._uid || (this._uid = xh.h.RandomId()), this._uid
-       }
-       addExternalData(hh, bh) {
-         return this._externalData || (this._externalData = new Zh), this._externalData.add(hh, bh)
-       }
-       getExternalData(hh) {
-         return this._externalData ? this._externalData.get(hh) : null
-       }
-       getOrAddExternalDataWithFactory(hh, bh) {
-         return this._externalData || (this._externalData = new Zh), this._externalData.getOrAddWithFactory(hh, bh)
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

#### 512. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31023-L31037` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12086-L12090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12086-L12090) · [Before (L31023-L31037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31023-L31037)

```diff
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(hh) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== hh && (hh && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = hh)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let hh = 0; hh < this.activeCameras.length; hh++) {
-             const bh = this.activeCameras[hh];
-             bh && bh._activeMeshes && bh._activeMeshes.dispose()
+       }, se),
+       Ee = {
+         toolbar: class {
+           constructor(mm) {
+             this.instance = mm
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31039-L31044` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12092-L12093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12092-L12093) · [Before (L31039-L31044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let hh = 0; hh < this.textures.length; hh++) {
-             const bh = this.textures[hh];
-             bh && bh.renderList && bh.freeRenderingGroups()
+           _setToolbarState(mm) {
+             YQ.ph_toolbar_state = mm
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31046-L31078` → after: `L12095-L12152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12095-L12152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12095-L12152) · [Before (L31046-L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31046-L31078)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           bh = arguments.length > 1 ? arguments[1] : void 0,
-           Bh = arguments.length > 2 ? arguments[2] : void 0,
-           xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const Oh = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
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

#### 515. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31080-L31093` → after: `L12154-L12164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12154-L12164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12154-L12164) · [Before (L31080-L31093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = kh, this._skipEvaluateActiveMeshesCompletely = hh, xh)
-               for (let hh = 0; hh < this._activeMeshes.length; hh++) this._activeMeshes.data[hh]._freeze();
-             bh && bh()
-           } else Bh && Bh("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let hh = 0; hh < this.meshes.length; hh++) {
-           const bh = this.meshes[hh];
-           bh._internalAbstractMeshDataInfo && (bh._internalAbstractMeshDataInfo._isActive = !1)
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

#### 516. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31095-L31111` → after: `L12166-L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12166-L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12166-L12207) · [Before (L31095-L31111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const hh = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const bh of hh) bh.objectRenderer._unfreezeActiveMeshes()
-         } else
-           for (let hh = 0; hh < this._activeMeshes.length; hh++) this._activeMeshes.data[hh]._unFreeze();
-         return this._activeMeshesFrozen = !1, this
-       }
-       _executeActiveContainerCleanup(hh) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => hh.dispose()))
-       }
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const hh = this._activeMeshes.length;
-             for (let bh = 0; bh < hh; bh++) {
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

#### 517. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31114-L31141` → after: `L12210-L12248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12210-L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12210-L12248) · [Before (L31114-L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const hh = this._activeParticleSystems.length;
-             for (let bh = 0; bh < hh; bh++) this._activeParticleSystems.data[bh].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let Vh = 0, kh = this._beforeEvaluateActiveMeshStage; Vh < kh.length; Vh++) {
-           kh[Vh].action()
-         }
-         const hh = this.getActiveMeshCandidates(),
-           bh = hh.length,
-           Bh = Gh.c.Enabled,
-           xh = this.customLODSelector;
-         for (let Vh = 0; Vh < bh; Vh++) {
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

#### 518. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31144-L31151` → after: `L12252-L12287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12252-L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12252-L12287) · [Before (L31144-L31151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let hh = 0; hh < this.particleSystems.length; hh++) {
-             const bh = this.particleSystems[hh];
-             if (!bh.isStarted() || !bh.emitter) continue;
-             const Bh = bh.emitter;
-             Bh.position && !Bh.isEnabled() || (this._activeParticleSystems.push(bh), bh.animate(), this._renderingManager.dispatchParticles(bh))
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

#### 519. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31155-L31168` → after: `L12290-L12392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12290-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12290-L12392) · [Before (L31155-L31168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(hh) {
-         this._skeletonsEnabled && hh.skeleton && (this._activeSkeletons.pushNoDuplicate(hh.skeleton) && (hh.skeleton.prepare(), this._activeBones.addCount(hh.skeleton.bones.length, !1)), hh.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(hh) && this.frameG … [truncated]
-       }
-       _activeMesh(hh, bh) {
-         this._prepareSkeleton(bh);
-         let Bh = hh.hasInstances || hh.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || bh.pD;
-         if (bh && bh.wBh && bh.wBh.length > 0) {
-           const xh = this.getActiveSubMeshCandidates(bh),
-             Vh = xh.length;
-           Bh = Bh || 1 === Vh;
-           for (let kh = 0; kh < Vh; kh++) {
-             const Vh = xh.data[kh];
-             this._evaluateSubMesh(Vh, bh, hh, Bh)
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

#### 520. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31170-L31224` → after: `L12394-L12398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12394-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12394-L12398) · [Before (L31170-L31224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(hh) {
-         const bh = this.activeCamera;
-         if (bh)
-           if (bh._renderingMultiview) {
-             const Bh = bh._rigCameras[0],
-               xh = bh._rigCameras[1];
-             this.setTransformMatrix(Bh.getViewMatrix(), Bh.getProjectionMatrix(hh), xh.getViewMatrix(), xh.getProjectionMatrix(hh))
-           } else this.setTransformMatrix(bh.getViewMatrix(), bh.getProjectionMatrix(hh))
-       }
-       _bindFrameBuffer(hh) {
-         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (hh && hh._multiviewTexture ? hh._multiviewTexture._bindFrameBuffer() : hh && hh.outputRenderTarget ? hh.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(hh) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var mm = this;
+             return iQ((function*() {
+               return mm._conversationsManager ? mm._conversationsManager.restoreFromUrlToken() : (ae.warn(Xe), null)
+             }))()
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31226-L31232` → after: `L12400-L12402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12400-L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12400-L12402) · [Before (L31226-L31232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const bh = this.getBoundingBoxRenderer?.();
-             bh && !hh && (hh = bh.renderList.length > 0 ? bh.renderList.data.slice() : [], hh.length = bh.renderList.length);
-             for (let hh = 0, Bh = this._cameraDrawRenderTargetStage; hh < Bh.length; hh++) {
-               kh = Bh[hh].action(this.activeCamera) || kh
-             }
-             bh && hh && (bh.renderList.data = hh, bh.renderList.length = hh.length)
+           getCurrentTicketId() {
+             var mm, xm;
+             return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getCurrentTicketId()) && void 0 !== mm ? mm : null
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31234-L31308` → after: `L12404-L12406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12404-L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12404-L12406) · [Before (L31234-L31308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         kh && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || hh._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let xh = 0, vh = this._beforeCameraDrawStage; xh < vh.length; xh++) {
-           vh[xh].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const Oh = Vh.snapshotRendering && 1 === Vh.snapshotRenderingMode;
-         Oh && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Oh), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let xh = 0, vh = this._afterCameraDrawStage; xh < vh.length; xh++) {
-           vh[xh].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !hh._multiviewTexture) {
-           const bh = hh.outputRenderTarget ? hh.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(hh.isIntermediate, bh)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var mm, xm;
+             return null !== (mm = null === (xm = this._conversationsManager) || void 0 === xm ? void 0 : xm.getWidgetSessionId()) && void 0 !== mm ? mm : null
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31310-L31337` → after: `L12408-L12414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12408-L12414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12408-L12414) · [Before (L31310-L31337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(hh) {
-         if (this.meshes)
-           for (const bh of this.meshes) bh.resetDrawCache(hh)
-       }
-       _renderWithFrameGraph() {
-         let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, hh)
-           for (const Bh of this.cameras)
-             if (Bh.update(), 0 !== Bh.cameraRigMode)
-               for (let hh = 0; hh < Bh._rigCameras.length; hh++) Bh._rigCameras[hh].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(bh)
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

#### 524. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31345-L31353` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12417-L12429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12417-L12429) · [Before (L31345-L31353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const bh = this.getActiveMeshCandidates(),
-             Bh = bh.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let hh = 0; hh < Bh; hh++) {
-                 const Bh = bh.data[hh];
-                 Bh._internalAbstractMeshDataInfo._wasActiveLastFrame && Bh.computeWorldMatrix()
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

#### 525. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31355-L31370` → after: `L12431-L12445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12431-L12445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12431-L12445) · [Before (L31355-L31370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const hh = this._activeParticleSystems.length;
-               for (let bh = 0; bh < hh; bh++) this._activeParticleSystems.data[bh].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let xh = 0; xh < Bh; xh++) {
-               const Bh = bh.data[xh];
-               Bh._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Bh.isBlocked || (this._totalVertices.addCount(Bh.getTotalVertices(), !1), Bh.isReady() && Bh.isEnabled() && !Bh.YW.hasAZeroComponent && (Bh.computeWorldMatrix(hh), Bh.actionManager && Bh.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let hh = 0; hh < this.particleSystems.length; hh++) {
-                 const bh = this.particleSystems[hh];
-                 if (!bh.isStarted() || !bh.emitter) continue;
-                 const Bh = bh.emitter;
-                 Bh.position && !Bh.isEnabled() || (this._activeParticleSystems.push(bh), bh.animate())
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

#### 526. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31374-L31420` → after: `L12473-L12533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12473-L12533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12473-L12533) · [Before (L31374-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, hh._shouldRender()) {
-           if (this._renderId++, this.activeCamera = bh, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), hh.render(Bh, xh)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.lBh) return;
-         const Bh = this._renderingMeshEvaluationDepth;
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

#### 527. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31422` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12535) · [Before (L31422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31422)

```diff
-             xh.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((mm => this._logger.error("PostHog metrics flush failed:", mm)))
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31424-L31426` → after: `L12537-L12539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12537-L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12537-L12539) · [Before (L31424-L31426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = hh?.renderPassId ?? 0, this.activeCamera = hh, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let bh = 0, Bh = this._beforeClearStage; bh < Bh.length; bh++) {
-             Bh[bh].action()
+           reset() {
+             var mm;
+             null === (mm = this._core) || void 0 === mm || mm.reset()
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31428-L31430` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12541-L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12541-L12543) · [Before (L31428-L31430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let bh = 0, Bh = this._gatherRenderTargetsStage; bh < Bh.length; bh++) {
-             Bh[bh].action(this._renderTargets)
+           dispose() {
+             var mm, xm;
+             this._disposed = !0, null === (mm = this._stopNetworkMetrics) || void 0 === mm || mm.call(this), this._stopNetworkMetrics = void 0, null === (xm = this._core) || void 0 === xm || xm.reset()
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31432-L31436` → after: `L12545-L12558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12545-L12558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12545-L12558) · [Before (L31432-L31436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let bh = 0; bh < this.activeCameras.length; bh++) this._processSubCameras(this.activeCameras[bh], bh > 0);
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

#### 531. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31438-L31446` → after: `L12560-L12604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12560-L12604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12560-L12604) · [Before (L31438-L31446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let Bh = 0, xh = this._afterRenderStage; Bh < xh.length; Bh++) {
-           xh[Bh].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let hh = 0; hh < this._toBeDisposed.length; hh++) {
-             const bh = this._toBeDisposed[hh];
-             bh && bh.dispose()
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

#### 532. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31473-L31488` → after: `L12607-L12765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12607-L12765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12607-L12765) · [Before (L31473-L31488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31473-L31488)

```diff
-         this.detachControl();
-         const bh = this._engine.getInputElement?.();
-         if (bh)
-           for (let kh = 0; kh < this.cameras.length; kh++) this.cameras[kh].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (hh => hh.dispose(!0))), this._disp … [truncated]
-         const Bh = this.cameras;
-         this._disposeList(Bh), this._disposeList(this.particleSystems), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo &&  … [truncated]
-         let xh = this._engine.scenes.indexOf(this);
-         if (xh > -1 && this._engine.scenes.splice(xh, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, fh.f)(), wh.e._LastCreatedScene === this) {
-           wh.e._LastCreatedScene = null;
-           let hh = wh.e.Instances.length - 1;
-           for (; hh >= 0;) {
-             const bh = wh.e.Instances[hh];
-             if (bh.scenes.length > 0) {
-               wh.e._LastCreatedScene = bh.scenes[this._engine.scenes.length - 1];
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

#### 533. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L31493-L31852` → after: `L12769-L12783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R12769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L12769-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L12769-L12783) · [Before (L31493-L31852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L31493-L31852)

```diff
-         xh = this._engine._virtualScenes.indexOf(this), xh > -1 && this._engine._virtualScenes.splice(xh, 1), this._engine.wipeCaches(!0), this.mBh.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(hh, bh) {
-         const Bh = hh.slice(0);
-         bh = bh ?? (hh => hh.dispose());
-         for (const xh of Bh) bh(xh);
-         hh.length = 0
-       }
-       get lBh() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let hh = 0; hh < this.meshes.length; hh++) {
-           const bh = this.meshes[hh].geometry;
-           bh && bh.clearCachedData()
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L4)

```diff
-   44289: (hh, bh, Bh) => {
+   43426: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L6)

```diff
-       default: () => qB
+       playDocsSound: () => Ym
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L36) · [Before (L8-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L281)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh);
-     const Oh = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       vh = 3e3;
- 
-     function Zh(hh) {
-       return hh.down && hh.inPlay && !hh.bound
-     }
- 
-     function Rh(hh, bh) {
-       let Bh = 0,
-         xh = hh.length;
-       for (; Bh < xh;) {
-         const Vh = Bh + xh >> 1;
-         hh[Vh].atMs <= bh ? Bh = Vh + 1 : xh = Vh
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L38-L39) · [Before (L283-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L283-L284)

```diff
-         onPointerUp: hh => {
-           null !== ph.current && (bh.seekToPosition(sh(hh.clientX).positionMs), ph.current = null)
+         Dm = () => {
+           cm.onPlay(Fm())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L41-L42) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           ph.current = null, Lh(null)
+         um = () => {
+           Vm(!1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L44-L45) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           Lh(null)
+         Pm = (xm, Qm) => {
+           console.error(`Could not play docs sound ${mm}`, Qm), Vm(!0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L48) · [Before (L573-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L573-L577)

```diff
-           const Bh = Vh[hh];
-           void 0 !== Bh && (xh.push({
-             startMs: Bh.sinceMs,
-             endMs: Math.min(bh, Bh.sinceMs + 6e4)
-           }), delete Vh[hh])
+           xm || gm.get(mm) !== Km || (gm.delete(mm), Km.unload()), Pm(Qm, am)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L50-L52) · [Before (L579-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L579-L1154)

```diff
-       let Oh = 0;
-       const vh = hh => {
-         for (; Oh < Bh.length && Bh[Oh].startMs <= hh; Oh++) kh("mouse", Bh[Oh].startMs), kh("touch", Bh[Oh].startMs)
-       };
-       for (const Zh of hh) {
-         const hh = bh.toEpoch(Zh.timestamp);
-         vh(hh);
-         for (const bh of ["mouse", "touch"]) void 0 !== Vh[bh] && hh - Vh[bh].sinceMs > 6e4 && kh(bh, hh);
-         if (uh(Zh)) kh("touch", hh);
-         else {
-           const bh = Eh(Zh),
-             Bh = null === bh ? void 0 : Vh[bh.kind];
-           1 === (null === bh || void 0 === bh ? void 0 : bh.change) && void 0 === Bh ? Vh[bh.kind] = {
-             count: 1,
-             sinceMs: hh
-           } : null !== bh && void 0 !== Bh && (Bh.count += bh.change, 0 === Bh.count && kh(bh.kind, hh))
- ... (560 more removed lines; see GitHub link above)
+       return Km.on("play", Dm, em), Km.once("end", um, em), Km.once("loaderror", tm), Km.once("playerror", Pm, em), {
+         pause: () => {
+           Km.pause(em)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L54-L55) · [Before (L1156-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       Fb = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       sb = "(min-width: 0px)",
-       qb = "(not (min-width: 0px))",
-       zb = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           Km.play(em)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L57-L60) · [Before (L1437-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L1437-L2253)

```diff
-         kh = hh => Vh(hh) * 2 ** 24 + 65536 * Vh(hh + 1) + 256 * Vh(hh + 2) + Vh(hh + 3);
-       let Oh = 0,
-         vh = !1,
-         Zh = !1,
-         Rh = 0;
-       for (; Oh + 8 <= Bh;) {
-         const hh = String.fromCharCode(Vh(Oh + 4), Vh(Oh + 5), Vh(Oh + 6), Vh(Oh + 7));
-         let bh = kh(Oh);
-         if (1 === bh) {
-           if (Oh + 16 > Bh) break;
-           bh = kh(Oh + 8) * 2 ** 32 + kh(Oh + 12)
-         } else 0 === bh && (bh = Bh - Oh);
-         if (bh < 8 || Oh + bh > Bh) break;
-         Oh += bh, "moov" === hh ? vh = !0 : "moof" === hh ? Zh = !0 : "mdat" === hh && Zh ? (Zh = !1, Rh = Oh) : !Zh && Rh > 0 && (Rh = Oh)
-       }
-       return vh && Rh > 0 ? Rh : null
- ... (801 more removed lines; see GitHub link above)
+         seek: mm => {
+           const xm = Fm(),
+             Qm = Math.max(mm, 0);
+           Km.seek(xm > 0 ? Math.min(Qm, xm) : Qm, em)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L2255-L2395` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L62-L64) · [Before (L2255-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L2255-L2395)

```diff
-         children: [(0, fh.jsxs)("div", {
-           ref: Zh,
-           className: "brv-viewport",
-           "data-click-sound": "on",
-           onClick: () => {
-             null === Th || void 0 === Th || Th.togglePlay()
-           },
-           children: [null !== th && null !== th.notice && (0, fh.jsx)("div", {
-             className: "brv-overlay",
-             children: Oh[th.notice]
-           }), null !== Th && mh && ih && (0, fh.jsx)(mB, {
-             controller: Th,
-             labels: Oh
-           })]
-         }), null !== Th && null !== th && (0, fh.jsxs)(fh.Fragment, {
-           children: [(0, fh.jsx)(Ch, {
- ... (125 more removed lines; see GitHub link above)
+         gJ: () => {
+           const mm = Km.seek(em);
+           return "number" === typeof mm ? Math.max(0, mm) : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L2397-L2434` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/339.js#L66-L71) · [Before (L2397-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/339.js#L2397-L2434)

```diff
-         telemetryUrls: {
-           load: async hh => (await LB.e.getReplaySegmentUrls(Vh, bh, Bh, [], hh)).telemetrySegments,
-           maxSequences: Sh.f
-         }
-       })), [bh, Bh]);
-       return (0, xh.useEffect)((() => {
-         let hh = !1;
-         return Zh({
-           status: "loading"
-         }), (0, Ih.B)({
-           getReplay: () => LB.e.getReplay(Vh, bh, Bh),
-           loadDomEvents: Ih.z,
-           onPreparing: () => {
-             Zh({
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (595 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5)

```diff
-   44297: (hh, bh, Bh) => {
+   44033: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6-L7) · [Before (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7-L9)

```diff
-       e: () => dO,
-       g: () => IO,
-       h: () => JO,
+       c: () => gm,
+       f: () => cm,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L10-L16) · [Before (L12-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L12-L67)

```diff
-     var xh, Vh = Object.defineProperty,
-       kh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Vh(hh, bh, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Bh
-       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
-       Oh = Object.defineProperty,
-       vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Oh(hh, bh, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Bh
-       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
-       Zh = (hh => (hh[hh.Document = 0] = "Document", hh[hh.DocumentType = 1] = "DocumentType", hh[hh.Element = 2] = "Element", hh[hh.Text = 3] = "Text", hh[hh.CDATA = 4] = "CDATA", hh[hh.Comment = 5] = "Comment", hh))(Zh || {});
-     const Rh = {
- ... (40 more removed lines; see GitHub link above)
+     var am = Qm(43830),
+       Xm = Qm(43756),
+       Om = Qm(43982),
+       nm = Qm(43863);
+     class gm {
+       get Pxm() {
+         return this._isDisposed
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L18-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L18-L55) · [Before (L69-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L69-L157)

```diff
-     }
-     const Hh = {};
- 
-     function th(hh, bh, Bh) {
-       var xh, Vh;
-       const kh = null == (xh = Hh[hh]) ? void 0 : xh[Bh];
-       if (kh) return kh.call(bh);
-       const Oh = Th(hh),
-         vh = null == (Vh = Object.getOwnPropertyDescriptor(Oh, Bh)) ? void 0 : Vh.get;
-       return vh ? ((Hh[hh] || (Hh[hh] = {}))[Bh] = vh, vh.call(bh)) : bh[Bh]
-     }
-     const fh = {};
- 
-     function Xh(hh, bh, Bh) {
-       const xh = `${hh}.${String(Bh)}`;
-       if (fh[xh]) return fh[xh].bind(bh);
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L58-L59) · [Before (L160-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L160-L184)

```diff
-     };
- 
-     function wh(hh) {
-       return hh.nodeType === hh.ELEMENT_NODE
-     }
- 
-     function lh(hh) {
-       const bh = hh && "host" in hh && "mode" in hh && mh.host(hh) || null;
-       return Boolean(bh && "shadowRoot" in bh && mh.shadowRoot(bh) === hh)
-     }
- 
-     function Ch(hh) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(hh)
-     }
- 
-     function ih(hh) {
- ... (9 more removed lines; see GitHub link above)
+       update(mm) {
+         this.create(mm)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L61-L69) · [Before (L186-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L186-L214)

```diff
-       var bh
-     }
- 
-     function Yh(hh, bh) {
-       if (function(hh) {
-           return "styleSheet" in hh
-         }(hh)) {
-         let bh;
-         try {
-           bh = ih(hh.styleSheet) || function(hh) {
-             const {
-               cssText: bh
-             } = hh;
-             if (bh.split('"').length < 3) return bh;
-             const Bh = ["@import", `url(${JSON.stringify(hh.href)})`];
-             return "" === hh.layerName ? Bh.push("layer") : hh.layerName && Bh.push(`layer(${hh.layerName})`), hh.supportsText && Bh.push(`supports(${hh.supportsText})`), hh.media.length && Bh.push(hh.media.mediaText), Bh.join(" ") + ";"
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L73-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L73-L119) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L218-L219)

```diff
-       constructor() {
-         vh(this, "idNodeMap", new Map), vh(this, "nodeMetaMap", new WeakMap)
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L121-L122) · [Before (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L221-L224)

```diff
-       getId(hh) {
-         var bh;
-         if (!hh) return -1;
-         return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (Ym._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L124-L125) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L226-L227)

```diff
-       getNode(hh) {
-         return this.idNodeMap.get(hh) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L127-L128) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L130-L131) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L232-L233)

```diff
-       getMeta(hh) {
-         return this.nodeMetaMap.get(hh) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L133-L134) · [Before (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L235-L237)

```diff
-       removeNodeFromMap(hh) {
-         const bh = this.getId(hh);
-         this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
+       getData() {
+         return this._buffer.getData()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L136-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L136-L138) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L239-L240)

```diff
-       has(hh) {
-         return this.idNodeMap.has(hh)
+       getFloatData(mm, xm) {
+         const Qm = this.getData();
+         return Qm ? (0, Om.o)(Qm, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, mm, xm) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L140-L141) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L242-L243)

```diff
-       hasNode(hh) {
-         return this.nodeMetaMap.has(hh)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L143-L144) · [Before (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L245-L247)

```diff
-       add(hh, bh) {
-         const Bh = bh.id;
-         this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L146-L147) · [Before (L249-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L249-L255)

```diff
-       replace(hh, bh) {
-         const Bh = this.getNode(hh);
-         if (Bh) {
-           const hh = this.nodeMetaMap.get(Bh);
-           hh && this.nodeMetaMap.set(bh, hh)
-         }
-         this.idNodeMap.set(hh, bh)
+       getStrideSize() {
+         return this.byteStride / (0, Om.q)(this.type)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L149-L150) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       rxm() {
+         return this.byteOffset / (0, Om.q)(this.type)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L260-L276` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L152-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L152-L179) · [Before (L260-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L260-L276)

```diff
-     }
- 
-     function Lh() {
-       return new Qh
-     }
- 
-     function ph(hh) {
-       let {
-         element: bh,
-         maskInputOptions: Bh,
-         tagName: xh,
-         type: Vh,
-         value: kh,
-         maskInputFn: Oh
-       } = hh, vh = kh || "";
-       const Zh = Vh && dh(Vh);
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L280` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L183-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L183-L204) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L280)

```diff
-       return hh.toLowerCase()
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L285-L286` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L208) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L285-L286)

```diff
-       const bh = hh.type;
-       return hh.hasAttribute("data-rr-is-password") ? "password" : bh ? dh(bh) : null
+       return mm instanceof Int8Array ? Ym.BYTE : mm instanceof Uint8Array ? Ym.UNSIGNED_BYTE : mm instanceof Int16Array ? Ym.SHORT : mm instanceof Uint16Array ? Ym.UNSIGNED_SHORT : mm instanceof Int32Array ? Ym.INT : mm instanceof Uint32Array ? Ym.UNSIGNED_INT : Ym.FLOAT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L289-L294` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L224-L251) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L289-L294)

```diff
-     function Sh(hh, bh) {
-       let Bh;
-       try {
-         Bh = new URL(hh, bh ?? window.location.href)
-       } catch (Vh) {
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L304-L319` → after: `L255-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L255-L283) · [Before (L304-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L304-L319)

```diff
-     function sh(hh, bh) {
-       return (hh || "").replace(ah, ((hh, Bh, xh, Vh, kh, Oh) => {
-         const vh = xh || kh || Oh,
-           Zh = Bh || Vh || "";
-         if (!vh) return hh;
-         if (Nh.test(vh) || gh.test(vh)) return `url(${Zh}${vh}${Zh})`;
-         if (Fh.test(vh)) return `url(${Zh}${vh}${Zh})`;
-         if ("/" === vh[0]) return `url(${Zh}${function(hh){let bh="";return bh=hh.indexOf("//")>-1?hh.split("/").slice(0,3).join("/"):hh.split("/")[0],bh=bh.split("?")[0],bh}(bh)+vh}${Zh})`;
-         const Rh = vh.split("#")[0],
-           nh = vh.substring(Rh.length),
-           oh = bh.split("#")[0].split("/"),
-           Wh = Rh.split("/");
-         oh.pop();
-         for (const bh of Wh) "." !== bh && (".." === bh ? oh.pop() : oh.push(bh));
-         return `url(${Zh}${oh.join("/")}${nh}${Zh})`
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L326` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L287-L301) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? hh.replace(ch, "") : hh.replace(zh, "$1")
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L329-L375` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L304-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L304-L314) · [Before (L329-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L329-L375)

```diff
-     function jh(hh, bh) {
-       return function(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const xh = Array.from(bh.childNodes),
-           Vh = [];
-         let kh = 0;
-         if (xh.length > 1 && hh && "string" === typeof hh) {
-           let bh = Dh(hh, Bh);
-           const Oh = bh.length / hh.length;
-           for (let vh = 1; vh < xh.length; vh++)
-             if (xh[vh].textContent && "string" === typeof xh[vh].textContent) {
-               const Zh = Dh(xh[vh].textContent, Bh),
-                 Rh = 100;
-               let nh = 3;
-               for (; nh < Zh.length && (Zh[nh].match(/[a-zA-Z0-9]/) || -1 !== Zh.indexOf(Zh.substring(0, nh), 1)); nh++);
-               for (; nh < Zh.length; nh++) {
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

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L377-L404` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L316-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L316-L325) · [Before (L377-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L377-L404)

```diff
-         return Vh.push(hh), Vh
-       }(hh, bh).join("/* rr_split */")
-     }
-     let eh = 1;
-     const Gh = new RegExp("[^a-z0-9-_:]");
- 
-     function yh() {
-       return eh++
-     }
-     let Ph, rh;
-     const Uh = /^[^ \t\n\r\u000c]+/,
-       Ah = /^[, \t\n\r\u000c]+/;
-     const Mh = new WeakMap;
- 
-     function Eh(hh, bh) {
-       return bh && "" !== bh.trim() ? hb(hh, bh) : bh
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L407-L415` → after: `L328-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L328-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L328-L340) · [Before (L407-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L407-L415)

```diff
-     function bb(hh, bh, Bh, xh) {
-       return xh ? "src" === Bh || "href" === Bh && ("use" !== bh || "#" !== xh[0]) || "xlink:href" === Bh && "#" !== xh[0] || "background" === Bh && ["table", "td", "th"].includes(bh) ? Eh(hh, xh) : "srcset" === Bh ? function(hh, bh) {
-         if ("" === bh.trim()) return bh;
-         let Bh = 0;
- 
-         function xh(hh) {
-           let xh;
-           const Vh = hh.exec(bh.substring(Bh));
-           return Vh ? (xh = Vh[0], Bh += xh.length, xh) : ""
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L417-L441` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L342-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L342-L344) · [Before (L417-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L417-L441)

```diff
-         const Vh = [];
-         for (; xh(Ah), !(Bh >= bh.length);) {
-           let kh = xh(Uh);
-           if ("," === kh.slice(-1)) kh = Eh(hh, kh.substring(0, kh.length - 1)), Vh.push(kh);
-           else {
-             let xh = "";
-             kh = Eh(hh, kh);
-             let Oh = !1;
-             for (;;) {
-               const hh = bh.charAt(Bh);
-               if ("" === hh) {
-                 Vh.push((kh + xh).trim());
-                 break
-               }
-               if (Oh) ")" === hh && (Oh = !1);
-               else {
- ... (9 more removed lines; see GitHub link above)
+         if (ArrayBuffer.isView(mm)) {
+           const xm = mm.byteOffset + Xm;
+           return 0 !== (3 & xm) && (am.c.Warn("Float array must be aligned to 4-bytes border"), Km = !0), Km ? new Float32Array(mm.buffer.slice(xm, xm + em * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(mm.buffer, xm, em)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L443-L456` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L346) · [Before (L443-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L443-L456)

```diff
-         return Vh.join(", ")
-       }(hh, xh) : "style" === Bh ? sh(xh, hb(hh)) : "object" === bh && "data" === Bh ? Eh(hh, xh) : xh : xh
-     }
- 
-     function Bb(hh, bh, Bh) {
-       return ["video", "audio"].includes(hh) && "autoplay" === dh(bh)
-     }
- 
-     function xb(hh, bh, Bh) {
-       if (!hh) return !1;
-       if (hh.nodeType !== hh.ELEMENT_NODE) return !!Bh && xb(mh.parentNode(hh), bh, Bh);
-       for (let xh = hh.classList.length; xh--;) {
-         const Bh = hh.classList[xh];
-         if (bh.test(Bh)) return !0
+         return new Float32Array(mm, Xm, em)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L458` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L348) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L458)

```diff
-       return !!Bh && xb(mh.parentNode(hh), bh, Bh)
+       return Km ? mm.slice() : mm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L461-L467` → after: `L351-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L351-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L351-L387) · [Before (L461-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L461-L467)

```diff
-     function Vb(hh, bh, Bh, xh) {
-       let Vh;
-       if (wh(hh)) {
-         if (Vh = hh, !mh.childNodes(Vh).length) return !1
-       } else {
-         if (null === mh.parentElement(hh)) return !1;
-         Vh = mh.parentElement(hh)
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L469-L694` → after: `L389-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L389-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L389-L400) · [Before (L469-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L469-L694)

```diff
-       try {
-         if ("string" === typeof bh) {
-           if (xh) {
-             if (Vh.closest(`.${bh}`)) return !0
-           } else if (Vh.classList.contains(bh)) return !0
-         } else if (xb(Vh, bh, xh)) return !0;
-         if (Bh)
-           if (xh) {
-             if (Vh.closest(Bh)) return !0
-           } else if (Vh.matches(Bh)) return !0
-       } catch (kh) {}
-       return !1
-     }
- 
-     function kb(hh, bh) {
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L698-L699` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L405-L423) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L698-L699)

```diff
-     function Ob(hh) {
-       return void 0 === hh || null === hh ? "" : hh.toLowerCase()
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

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L703-L715` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L427-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L427-L430) · [Before (L703-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L703-L715)

```diff
-       return !0 === hh || "all" === hh ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === hh,
-         headMetaDescKeywords: "all" === hh,
-         headTitleMutations: "all" === hh
-       } : hh || {}
+       const xm = mm.buffer;
+       if (xm instanceof ArrayBuffer) return mm;
+       const Qm = new ArrayBuffer(mm.byteLength);
+       return new Uint8Array(Qm).set(new Uint8Array(xm, mm.byteOffset, mm.byteLength)), Qm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L717-L839` → after: `L432-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L432-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L432-L442) · [Before (L717-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L717-L839)

```diff
- 
-     function Zb(hh, bh) {
-       const {
-         doc: Bh,
-         mirror: xh,
-         blockClass: Vh,
-         blockSelector: kh,
-         maskTextClass: Oh,
-         maskTextSelector: vh,
-         skipChild: Rh = !1,
-         inlineStylesheet: nh = !0,
-         maskInputOptions: oh = {},
-         maskTextFn: Wh,
-         maskInputFn: Th,
-         slimDOMOptions: Hh,
-         dataURLOptions: th = {},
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L937-L957` → after: `L445-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L445-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L445-L493) · [Before (L937-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L937-L957)

```diff
-     const Rb = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       nb = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(hh) {
-             hh.params.match(Rb) && (hh.params = hh.params.replace(Rb, "$1-$2"))
-           }
-         })
-       },
-       ob = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const hh = [];
-           return {
-             Rule: function(bh) {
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

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L959-L1070` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L495-L496) · [Before (L959-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L959-L1070)

```diff
-       };
- 
-     function Wb(hh) {
-       return hh && hh.__esModule && Object.prototype.hasOwnProperty.call(hh, "default") ? hh.default : hh
-     }
- 
-     function Tb(hh) {
-       if (hh.__esModule) return hh;
-       var bh = hh.default;
-       if ("function" == typeof bh) {
-         var Bh = function hh() {
-           return this instanceof hh ? Reflect.construct(bh, arguments, this.constructor) : bh.apply(this, arguments)
-         };
-         Bh.prototype = bh.prototype
-       } else Bh = {};
-       return Object.defineProperty(Bh, "__esModule", {
- ... (96 more removed lines; see GitHub link above)
+         set position(mm) {
+           this._position = mm
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1072-L1074` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L498-L499) · [Before (L1072-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1072-L1074)

```diff
-         toString() {
-           let hh = this.showSourceCode();
-           return hh && (hh = "\n\n" + hh + "\n"), this.name + ": " + this.message + hh
+         set upVector(mm) {
+           this._upVector = mm
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1076-L1104` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L501-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L501-L502) · [Before (L1076-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1076-L1104)

```diff
-       }
-       return Kb = Bh, Bh.default = Bh, Kb
-     }
-     var lb, Cb, ib, Yb, Qb, Lb, pb, db, Ib, Jb, Sb, ab, Nb, gb, Fb, sb, qb, zb, cb, Db, jb, eb, Gb, yb, Pb, rb, Ub, Ab, Mb, Eb, ub, hB, bB, BB, xB, VB, kB, OB, vB, ZB, RB, nB, oB, WB, TB, HB, tB, fB, XB, KB, mB, wB, lB, CB = {};
- 
-     function iB() {
-       return lb || (lb = 1, CB.isClean = Symbol("isClean"), CB.my = Symbol("my")), CB
-     }
- 
-     function YB() {
-       if (ib) return Cb;
-       ib = 1;
-       const hh = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get upVector() {
+           return this._upVector
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1106-L1109` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L504-L506) · [Before (L1106-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1106-L1109)

```diff
-         atrule(hh, bh) {
-           let Bh = "@" + hh.name,
-             xh = hh.params ? this.rawValue(hh, "params") : "";
-           if ("undefined" !== typeof hh.raws.afterName ? Bh += hh.raws.afterName : xh && (Bh += " "), hh.nodes) this.block(hh, Bh + xh);
+         get screenArea() {
+           let xm, Qm;
+           if (this.mode === mm.PERSPECTIVE_CAMERA) this.fovMode === mm.FOVMODE_VERTICAL_FIXED ? (Qm = 2 * this.minZ * Math.tan(this.fov / 2), xm = this.mD().getAspectRatio(this) * Qm) : (xm = 2 * this.minZ * Math.tan(this.fov / 2), Qm = xm / this.mD().getAspectRatio(this));
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1111-L1124` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L508-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L508-L510) · [Before (L1111-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1111-L1124)

```diff
-             let Vh = (hh.raws.between || "") + (bh ? ";" : "");
-             this.builder(Bh + xh + Vh, hh)
-           }
-         }
-         beforeAfter(hh, bh) {
-           let Bh;
-           Bh = "decl" === hh.type ? this.raw(hh, null, "beforeDecl") : "comment" === hh.type ? this.raw(hh, null, "beforeComment") : "before" === bh ? this.raw(hh, null, "beforeRule") : this.raw(hh, null, "beforeClose");
-           let xh = hh.parent,
-             Vh = 0;
-           for (; xh && "root" !== xh.type;) Vh += 1, xh = xh.parent;
-           if (Bh.includes("\n")) {
-             let bh = this.raw(hh, null, "indent");
-             if (bh.length)
-               for (let hh = 0; hh < Vh; hh++) Bh += bh
+             const mm = this.mD().getRenderWidth() / 2,
+               am = this.mD().getRenderHeight() / 2;
+             xm = (this.orthoRight ?? mm) - (this.orthoLeft ?? -mm), Qm = (this.orthoTop ?? am) - (this.orthoBottom ?? -am)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1126` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L512) · [Before (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1126)

```diff
-           return Bh
+           return xm * Qm
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1128-L1130` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L514-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L514-L516) · [Before (L1128-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1128-L1130)

```diff
-         block(hh, bh) {
-           let Bh, xh = this.raw(hh, "between", "beforeOpen");
-           this.builder(bh + xh + "{", hh, "start"), hh.nodes && hh.nodes.length ? (this.body(hh), Bh = this.raw(hh, "after")) : Bh = this.raw(hh, "after", "emptyBody"), Bh && this.builder(Bh), this.builder("}", hh, "end")
+         set orthoLeft(mm) {
+           this._orthoLeft = mm;
+           for (const xm of this._rigCameras) xm.orthoLeft = mm
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1132-L1140` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L518-L519) · [Before (L1132-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1132-L1140)

```diff
-         body(hh) {
-           let bh = hh.nodes.length - 1;
-           for (; bh > 0 && "comment" === hh.nodes[bh].type;) bh -= 1;
-           let Bh = this.raw(hh, "semicolon");
-           for (let xh = 0; xh < hh.nodes.length; xh++) {
-             let Vh = hh.nodes[xh],
-               kh = this.raw(Vh, "before");
-             kh && this.builder(kh), this.stringify(Vh, bh !== xh || Bh)
-           }
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1142-L1145` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L521-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L521-L523) · [Before (L1142-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1142-L1145)

```diff
-         comment(hh) {
-           let bh = this.raw(hh, "left", "commentLeft"),
-             Bh = this.raw(hh, "right", "commentRight");
-           this.builder("/*" + bh + hh.text + Bh + "*/", hh)
+         set orthoRight(mm) {
+           this._orthoRight = mm;
+           for (const xm of this._rigCameras) xm.orthoRight = mm
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1147-L1150` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L525-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L525-L526) · [Before (L1147-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1147-L1150)

```diff
-         decl(hh, bh) {
-           let Bh = this.raw(hh, "between", "colon"),
-             xh = hh.prop + Bh + this.rawValue(hh, "value");
-           hh.important && (xh += hh.raws.important || " !important"), bh && (xh += ";"), this.builder(xh, hh)
+         get orthoRight() {
+           return this._orthoRight
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1152-L1153` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L528-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L528-L530) · [Before (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1152-L1153)

```diff
-         document(hh) {
-           this.body(hh)
+         set orthoBottom(mm) {
+           this._orthoBottom = mm;
+           for (const xm of this._rigCameras) xm.orthoBottom = mm
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1155-L1174` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L532-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L532-L533) · [Before (L1155-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1155-L1174)

```diff
-         raw(bh, Bh, xh) {
-           let Vh;
-           if (xh || (xh = Bh), Bh && (Vh = bh.raws[Bh], "undefined" !== typeof Vh)) return Vh;
-           let kh = bh.parent;
-           if ("before" === xh) {
-             if (!kh || "root" === kh.type && kh.first === bh) return "";
-             if (kh && "document" === kh.type) return ""
-           }
-           if (!kh) return hh[xh];
-           let Oh = bh.root();
-           if (Oh.rawCache || (Oh.rawCache = {}), "undefined" !== typeof Oh.rawCache[xh]) return Oh.rawCache[xh];
-           if ("before" === xh || "after" === xh) return this.beforeAfter(bh, xh);
-           {
-             let hh = "raw" + ((vh = xh)[0].toUpperCase() + vh.slice(1));
-             this[hh] ? Vh = this[hh](Oh, bh) : Oh.walk((hh => {
-               if (Vh = hh.raws[Bh], "undefined" !== typeof Vh) return !1
- ... (4 more removed lines; see GitHub link above)
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1176-L1180` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L535-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L535-L537) · [Before (L1176-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1176-L1180)

```diff
-         rawBeforeClose(hh) {
-           let bh;
-           return hh.walk((hh => {
-             if (hh.nodes && hh.nodes.length > 0 && "undefined" !== typeof hh.raws.after) return bh = hh.raws.after, bh.includes("\n") && (bh = bh.replace(/[^\n]+$/, "")), !1
-           })), bh && (bh = bh.replace(/\S/g, "")), bh
+         set orthoTop(mm) {
+           this._orthoTop = mm;
+           for (const xm of this._rigCameras) xm.orthoTop = mm
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1182-L1186` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L539-L540) · [Before (L1182-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1182-L1186)

```diff
-         rawBeforeComment(hh, bh) {
-           let Bh;
-           return hh.walkComments((hh => {
-             if ("undefined" !== typeof hh.raws.before) return Bh = hh.raws.before, Bh.includes("\n") && (Bh = Bh.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Bh ? Bh = this.raw(bh, null, "beforeDecl") : Bh && (Bh = Bh.replace(/\S/g, "")), Bh
+         get orthoTop() {
+           return this._orthoTop
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1188-L1192` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L542-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L542-L544) · [Before (L1188-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1188-L1192)

```diff
-         rawBeforeDecl(hh, bh) {
-           let Bh;
-           return hh.walkDecls((hh => {
-             if ("undefined" !== typeof hh.raws.before) return Bh = hh.raws.before, Bh.includes("\n") && (Bh = Bh.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Bh ? Bh = this.raw(bh, null, "beforeRule") : Bh && (Bh = Bh.replace(/\S/g, "")), Bh
+         setFocalLength(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(xm / (2 * mm))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1198` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L546-L547) · [Before (L1194-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1194-L1198)

```diff
-         rawBeforeOpen(hh) {
-           let bh;
-           return hh.walk((hh => {
-             if ("decl" !== hh.type && (bh = hh.raws.between, "undefined" !== typeof bh)) return !1
-           })), bh
+         get inertia() {
+           return this._baseInertia
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1200-L1204` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L549-L550) · [Before (L1200-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1200-L1204)

```diff
-         rawBeforeRule(hh) {
-           let bh;
-           return hh.walk((Bh => {
-             if (Bh.nodes && (Bh.parent !== hh || hh.first !== Bh) && "undefined" !== typeof Bh.raws.before) return bh = Bh.raws.before, bh.includes("\n") && (bh = bh.replace(/[^\n]+$/, "")), !1
-           })), bh && (bh = bh.replace(/\S/g, "")), bh
+         set inertia(mm) {
+           this._baseInertia = mm
```
