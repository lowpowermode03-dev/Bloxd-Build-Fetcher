# Changed — Bundle Modifications Report (Part 023 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `23 / 182` (**262** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (529 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 209. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4668-L4695` → after: `L4279-L4285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4279-L4285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4279-L4285) · [Before (L4668-L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4668-L4695)

```diff
-       wrapWebGLTexture(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Dm = new hm.e(mm, this._gl),
-           Bm = new dm.e(this, 15, !0);
-         return Bm._hardwareTexture = Dm, Bm.baseWidth = xm, Bm.baseHeight = Am, Bm.width = xm, Bm.height = Am, Bm.isReady = !0, Bm.useMipMaps = Hm, this.updateTextureSamplingMode(Um, Bm), Bm
-       }
-       updateWrappedWebGLTexture(mm, Hm) {
-         if (15 !== mm.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const dm of this._renderTargetWrapperCache)
-           if (dm.textures?.includes(mm)) {
-             if (dm.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (dm._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } mm._hardwareTexture = new hm.e(Hm, this._gl), mm.isReady = !0, mm._cachedCoordinatesMode = null, mm._cachedWrapU = null, mm._cachedWrapV = null, mm._cachedWrapR = null, mm._cachedAnisotropicFilteringLevel = null;
- ... (12 more removed lines; see GitHub link above)
+       _loadGroupEntries() {
+         for (const mm of GY) {
+           const xm = eg._parse(this._groupEntryName(mm));
+           if (xm && !ZQ(xm)) {
+             const Qm = this._slotWriteState(mm);
+             Qm.persisted = !0, this._mainCarriesGroupKey(mm) || (Qm.fingerprint = this._entryFingerprint(xm, mm)), this._groupEntryIsStale(mm, xm) || Mn(this.props, xm)
+           }
```

#### 210. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4698-L4733` → after: `L4288-L4291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4288-L4291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4288-L4291) · [Before (L4698-L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4698-L4733)

```diff
-       _uploadImageToTexture(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const xm = this._gl,
-           Am = this._getWebGLTextureType(mm.type),
-           Dm = this._getInternalFormat(mm.format),
-           Bm = this._getRGBABufferInternalSizedFormat(mm.type, Dm),
-           Pm = mm.isCube ? xm.TEXTURE_CUBE_MAP : xm.TEXTURE_2D;
-         this._bindTextureDirectly(Pm, mm, !0), this._unpackFlipY(mm.invertY);
-         let Lm = xm.TEXTURE_2D;
-         mm.isCube && (Lm = xm.TEXTURE_CUBE_MAP_POSITIVE_X + Um), xm.texImage2D(Lm, dm, Bm, Dm, Am, Hm), this._bindTextureDirectly(Pm, null, !0)
-       }
-       updateTextureComparisonFunction(mm, Hm) {
-         if (1 === this.webGLVersion) return void Fm.c.Error("WebGL 1 does not support texture comparison.");
-         const Um = this._gl;
-         mm.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, mm, !0), 0 === Hm ? (Um.texParameteri(Um.TEXTURE_CUBE_MAP, Um.TEXTURE_COMPARE_FUNC, 515), Um.texParameteri(Um.TEXTURE_CUBE_MAP, Um.TEXTURE_COMPARE_MODE, Um.NONE)) : (Um.texParameteri(Um.TEXTURE_CUBE_MAP, Um … [truncated]
- ... (20 more removed lines; see GitHub link above)
+       _mainCarriesGroupKey(mm) {
+         return Object.keys(this.props).some((xm => {
+           var Qm;
+           return (null === (Qm = UY(xm)) || void 0 === Qm ? void 0 : Qm.storageGroup) === mm
```

#### 211. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4736-L4750` → after: `L4294-L4299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4294-L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4294-L4299) · [Before (L4736-L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4736-L4750)

```diff
-       _readPixelsAsync(mm, Hm, Um, dm, xm, Am, Dm) {
-         if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
-         const Bm = this._gl,
-           Pm = Bm.createBuffer();
-         Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, Pm), Bm.bufferData(Bm.PIXEL_PACK_BUFFER, Dm.byteLength, Bm.STREAM_READ), Bm.readPixels(mm, Hm, Um, dm, xm, Am, 0), Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, null);
-         const Lm = Bm.fenceSync(Bm.SYNC_GPU_COMMANDS_COMPLETE, 0);
-         return Lm ? (Bm.flush(), this._clientWaitAsync(Lm, 0, 10).then((() => (Bm.deleteSync(Lm), Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, Pm), Bm.getBufferSubData(Bm.PIXEL_PACK_BUFFER, 0, Dm), Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, null), Bm.deleteBuffer(Pm), Dm)))) : null
-       }
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(mm, Hm) {
-             1 === xm.e.Instances.length && bm.e.audioEngine && (bm.e.audioEngine.dispose(), bm.e.audioEngine = null);
-             const Um = mm.getHostWindow();
-             Um && "function" === typeof Um.removeEventListener && (Um.removeEventListener("blur", mm._onBlur), Um.removeEventListener("focus", mm._onFocus)), Hm && (Hm.removeEventListener("focus", mm._onCanvasFocus), Hm.removeEventListener("blur", mm._onCanvasBlur), Hm.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       _groupEntryIsStale(mm, xm) {
+         const Qm = nv[mm];
+         if (!Qm) return !1;
+         const am = xm[Qm],
+           Xm = this.props[Qm];
+         return dQ(am) && dQ(Xm) && Xm > am
```

#### 212. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4752-L4761` → after: `L4301-L4313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4301-L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4301-L4313) · [Before (L4752-L4761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4752-L4761)

```diff
-     }
-     Km.ALPHA_DISABLE = 0, Km.ALPHA_ADD = 1, Km.ALPHA_COMBINE = 2, Km.ALPHA_SUBTRACT = 3, Km.ALPHA_MULTIPLY = 4, Km.ALPHA_MAXIMIZED = 5, Km.ALPHA_ONEONE = 6, Km.ALPHA_PREMULTIPLIED = 7, Km.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Km.ALPHA_INTERPOLATE = 9, Km.ALPHA_SCREENMODE = 10, Km.D … [truncated]
-     let Qm = !1;
-     Qm || (Qm = !0, Am.ThinEngine.prototype.setAlphaMode = function(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       if (this._alphaMode[Um] === mm) {
-         if (!Hm) {
-           const Hm = 0 === mm;
-           this.depthCullingState.depthMask !== Hm && (this.depthCullingState.depthMask = Hm)
+       refreshKey(mm) {
+         var xm;
+         if (this._disabled) return;
+         if (this._metaIdentifierChangePending.has(mm)) return;
+         const Qm = this._splitStorage ? null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup : void 0,
+           am = Qm ? eg._parse(this._groupEntryName(Qm)) : this.Txm._parse(this._name);
+         if (am && mm in am) this._setProp(mm, am[mm], !1);
+         else {
+           if (Qm) {
+             const xm = this.Txm._parse(this._name);
+             if (xm && mm in xm) return void this._setProp(mm, xm[mm], !1)
+           }
+           this._deleteProp(mm, !1)
```

#### 213. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4765-L4800` → after: `L4316-L4321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4316-L4321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4316-L4321) · [Before (L4765-L4800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4765-L4800)

```diff
-       const dm = 0 === mm;
-       this._alphaState.setAlphaBlend(!dm, Um), this._alphaState.setAlphaMode(mm, Um), Hm || (this.depthCullingState.depthMask = dm), this._alphaMode[Um] = mm
-     });
-     let qm = !1;
-     ! function() {
-       if (qm) return;
-       qm = !0;
-       const mm = new WeakMap,
-         Hm = new WeakMap,
-         Um = new WeakMap,
-         dm = new WeakMap;
-       Am.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return mm.get(this) ?? !1
-       }, Am.ThinEngine.prototype.setAlphaToCoverage = function(Um) {
-         (mm.get(this) !== Um || this._gl && Hm.get(this) !== this._gl) && (mm.set(this, Um), this._gl && (Um ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Hm.set(this, this._gl)))
-       }, Object.defineProperty(Am.ThinEngine.prototype, "currentSampleCount", {
- ... (20 more removed lines; see GitHub link above)
+       save() {
+         if (this._disabled) return;
+         const mm = this._saveDebounceMs();
+         mm > 0 ? kQ(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), mm)) : this._writeNow()
```

#### 214. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4802-L4813` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4323-L4324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4323-L4324) · [Before (L4802-L4813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4802-L4813)

```diff
- 
-       function Hm(mm) {
-         return function(Hm, Um, xm, Am, Dm, Bm, Pm, Lm) {
-           let Fm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             hm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const bm = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             am = mm ? 10 : 11,
-             km = new dm.e(this, am);
-           km.baseWidth = Um, km.baseHeight = xm, km.baseDepth = Am, km.width = Um, km.height = xm, km.depth = Am, km.format = Dm, km.type = hm, km.generateMipMaps = Bm, km.samplingMode = Lm, mm ? km.is3D = !0 : km.is2DArray = !0, this._doNotHandleContextLost || (km._bufferView =  … [truncated]
-           const Rm = this._getSamplingParameters(Lm, Bm);
-           return this._gl.texParameteri(bm, this._gl.TEXTURE_MAG_FILTER, Rm.mag), this._gl.texParameteri(bm, this._gl.TEXTURE_MIN_FILTER, Rm.min), Bm && this._gl.generateMipmap(bm), this._bindTextureDirectly(bm, null), this._internalTexturesCache.push(km), km
-         }
+       flush() {
+         kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
```

#### 215. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4815-L4892` → after: `L4326-L4358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4326-L4358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4326-L4358) · [Before (L4815-L4892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4815-L4892)

```diff
- 
-       function Um(mm) {
-         return function(Hm, Um, dm, xm) {
-           let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const Bm = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Pm = this._getWebGLTextureType(Dm),
-             Lm = this._getInternalFormat(dm),
-             Fm = this._getRGBABufferInternalSizedFormat(Dm, dm);
-           this._bindTextureDirectly(Bm, Hm, !0), this._unpackFlipY(void 0 === xm || !!xm), this._doNotHandleContextLost || (Hm._bufferView = Um, Hm.format = dm, Hm.invertY = xm, Hm._compression = Am), Hm.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Am && … [truncated]
-         }
-       }
-       Xm || (Xm = !0, Am.ThinEngine.prototype.updateRawTexture = function(mm, Hm, Um, dm) {
-         let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Dm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
- ... (62 more removed lines; see GitHub link above)
+       _writeNow() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !mm) return;
+         mm || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || ev.forEach((mm => this.refreshKey(mm))));
+         const xm = !mm && !this._storageMigrationInProgress;
+         xm || (this._crossTabFeatureFlagIdentityMismatch = !1);
+         const Qm = !!xm && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
+         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && In.warn("skipping persistence write because storage belongs to a different distinct ID"));
+         if (this._splitStorage) return this._writeNowSplit(), void(Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm())));
+         const am = this._writeEntry(this.Txm, this._name, this.props, cv);
+         "written" === am && this._rememberCurrentCookieProperties(this.props), "failed" !== am && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Qm && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
+       }
+       _writeNowSplit() {
+         const {
+           main: mm,
+           groups: xm
+ ... (17 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4894-L4917` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4360) · [Before (L4894-L4917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4894-L4917)

```diff
-             if (!dm) return;
-             const Dm = dm instanceof Promise ? await dm : dm,
-               Fm = km.width;
-             if (Pm) {
-               const Hm = this._getWebGLTextureType(Am);
-               let Um = this._getInternalFormat(xm);
-               const dm = this._getRGBABufferInternalSizedFormat(Am);
-               let Bm = !1;
-               Um === am.RGB && (Um = am.RGBA, Bm = !0), this._bindTextureDirectly(am.TEXTURE_CUBE_MAP, km, !0), this._unpackFlipY(!1);
-               const Lm = Pm(Dm);
-               for (let xm = 0; xm < Lm.length; xm++) {
-                 const Dm = Fm >> xm;
-                 for (let Pm = 0; Pm < 6; Pm++) {
-                   let Fm = Lm[xm][Pm];
-                   Bm && (Fm = mm(Fm, Dm, Dm, Am)), am.texImage2D(Pm, xm, dm, Dm, Dm, 0, Um, Hm, Fm)
-                 }
- ... (8 more removed lines; see GitHub link above)
+             (null == xm ? void 0 : xm.storageGroup) !== Xm || "written" !== Qm && xm.volatile || this._pendingCrossTabFeatureFlagChanges.delete(mm)
```

#### 217. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4919-L5000` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4362) · [Before (L4919-L5000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4919-L5000)

```diff
-         }), void 0, Um?.offlineProvider, !0, Rm), km
-       }, Am.ThinEngine.prototype.createRawTexture2DArray = Hm(!1), Am.ThinEngine.prototype.createRawTexture3D = Hm(!0), Am.ThinEngine.prototype.updateRawTexture2DArray = Um(!1), Am.ThinEngine.prototype.updateRawTexture3D = Um(!0))
-     }();
-     var tm = Um(44131);
-     let jm = !1;
-     jm || (jm = !0, Am.ThinEngine.prototype._readTexturePixelsSync = function(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Dm = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         Bm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Pm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-         Lm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-       const Fm = this._gl;
-       if (!Fm) throw new Error("Engine does not have gl rendering context.");
-       if (!this._dummyFramebuffer) {
- ... (66 more removed lines; see GitHub link above)
+         }
```

#### 218. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5002-L5006` → after: `L4364-L4377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4364-L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4364-L4377) · [Before (L5002-L5006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5002-L5006)

```diff
-     });
-     var Cm = Um(44206);
-     class nm {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
+       _partitionProps() {
+         const mm = {},
+           xm = {
+             flags: {},
+             surveys: {}
+           };
+         return pn(this.props, ((Qm, am) => {
+           var Xm;
+           const Om = null === (Xm = UY(am)) || void 0 === Xm ? void 0 : Xm.storageGroup;
+           Om ? xm[Om][am] = Qm : mm[am] = Qm
+         })), {
+           main: mm,
+           groups: xm
+         }
```

#### 219. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5008-L5009` → after: `L4379-L4385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4379-L4385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4379-L4385) · [Before (L5008-L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5008-L5009)

```diff
-       setDepthStencilTexture(mm) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = mm, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, m … [truncated]
+       _entryFingerprint(mm, xm) {
+         if (xm === cv) return JSON.stringify(mm) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const Qm = {};
+         return pn(mm, ((mm, xm) => {
+           var am;
+           Qm[xm] = (null === (am = UY(xm)) || void 0 === am ? void 0 : am.volatile) ? "__volatile__" : mm
+         })), JSON.stringify(Qm)
```

#### 220. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5011-L5012` → after: `L4387-L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4387-L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4387-L4396) · [Before (L5011-L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5011-L5012)

```diff
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
+       _writeEntry(mm, xm, Qm, am) {
+         const Xm = this._slotWriteState(am);
+         if (am !== cv && !Xm.iG && !kQ(Xm.fingerprint)) return "skipped";
+         let Om;
+         try {
+           if (Om = this._entryFingerprint(Qm, am), Om === Xm.fingerprint) return Xm.iG = !1, "skipped"
+         } catch (mm) {
+           Om = void 0
+         }
+         return mm._set(xm, Qm, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Xm.iG = !1, am !== cv && (Xm.persisted = !0), kQ(Om) || (Xm.fingerprint = Om), this._splitStorageEligible && (Xm.storageValue = eg._get(xm)), "written") : (this._config.d … [truncated]
```

#### 221. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5014-L5015` → after: `L4398-L4404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4398-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4398-L4404) · [Before (L5014-L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5014-L5015)

```diff
-       get isCube() {
-         return this._isCube
+       remove() {
+         let {
+           keepGroupEntries: mm = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Txm._remove(this._name, !1), this.Txm._remove(this._name, !0), !mm && this._ownsSplitStorage)
+           for (const xm of GY) eg._remove(this._groupEntryName(xm));
+         mm ? delete this._slotState[cv] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 222. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5017-L5018` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4406-L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4406-L4407) · [Before (L5017-L5018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5017-L5018)

```diff
-       get isMulti() {
-         return this._isMulti
+       clear() {
+         this.remove(), this.props = {}
```

#### 223. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5020-L5021` → after: `L4409-L4417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4409-L4417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4409-L4417) · [Before (L5020-L5021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5020-L5021)

```diff
-       get is2DArray() {
-         return this.layers > 0
+       register_once(mm, xm, Qm) {
+         if (AQ(mm)) {
+           this.syncCookieProperties(), kQ(xm) && (xm = "None"), this._expire_days = kQ(Qm) ? this._default_expiry : Qm;
+           let am = !1;
+           if (pn(mm, ((mm, Qm) => {
+               this.props.hasOwnProperty(Qm) && this.props[Qm] !== xm || (this._setProp(Qm, mm), am = !0)
+             })), am) return this.save(), !0
+         }
+         return !1
```

#### 224. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5023-L5024` → after: `L4419-L4427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4419-L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4419-L4427) · [Before (L5023-L5024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5023-L5024)

```diff
-       get is3D() {
-         return this.depth > 0
+       register(mm, xm) {
+         if (AQ(mm)) {
+           this.syncCookieProperties(), this._expire_days = kQ(xm) ? this._default_expiry : xm;
+           let Qm = !1;
+           if (pn(mm, ((xm, am) => {
+               mm.hasOwnProperty(am) && (this.props[am] !== xm || AQ(xm) || tQ(xm)) && (this._setProp(am, xm), Qm = !0)
+             })), Qm) return this.save(), !0
+         }
+         return !1
```

#### 225. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5026-L5027` → after: `L4429-L4485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4429-L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4429-L4485) · [Before (L5026-L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5026-L5027)

```diff
-       get size() {
-         return this.width
+       unregister(mm) {
+         this.syncCookieProperties();
+         const xm = "string" == typeof mm ? [mm] : mm;
+         let Qm = !1;
+         for (const am of xm) am in this.props && (this._deleteProp(am), Qm = !0);
+         Qm && this.save()
+       }
+       update_campaign_params() {
+         const mm = null == mQ ? void 0 : mQ.URL;
+         if (mm === this._campaign_params_url) return;
+         const xm = LY(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           Qm = !ZQ(qn(xm));
+         return Qm && this.register(xm), this._campaign_params_url = mm, Qm ? xm : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (41 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5029-L5030` → after: `L4487-L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4487-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4487-L4490) · [Before (L5029-L5030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5029-L5030)

```diff
-       get width() {
-         return this._size.width ?? this._size
+       safe_merge(mm) {
+         return pn(this.props, (function(xm, Qm) {
+           Qm in mm || (mm[Qm] = xm)
+         })), mm
```

#### 227. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5032-L5033` → after: `L4492-L4520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4492-L4520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4492-L4520) · [Before (L5032-L5033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5032-L5033)

```diff
-       get height() {
-         return this._size.height ?? this._size
+       update_config(mm, xm, Qm) {
+         const am = mm.persistence !== xm.persistence,
+           Xm = !((mm, xm) => {
+             if (mm.length !== xm.length) return !1;
+             const Qm = [...mm].sort(),
+               am = [...xm].sort();
+             return Qm.every(((mm, xm) => mm === am[xm]))
+           })(mm.cookie_persisted_properties || [], xm.cookie_persisted_properties || []),
+           Om = am || Xm,
+           nm = mm.cookieWinsOnConflict !== xm.cookieWinsOnConflict,
+           gm = mm.disable_persistence || !!Qm,
+           Ym = !!this._disabled && !gm;
+         gm || this._syncCookieProperties(xm, Ym), this._config = mm, !gm && (am || Xm || nm) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(PX(PX({}, mm), {}, {
+           cookie_persisted_properties: xm.cookie_persisted_properties
+         }), Ym));
+         const cm = Om || nm ? this._buildStorage(mm) : this.Txm;
+ ... (13 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5035-L5036` → after: `L4522-L4530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4522-L4530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4522-L4530) · [Before (L5035-L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5035-L5036)

```diff
-       get layers() {
-         return this._size.layers || 0
+       _truncateExistingPersonInfoForCookie() {
+         const mm = this.props[kx];
+         if (!this._storesIdentityInCookie || !AQ(mm) || "string" != typeof mm.r) return;
+         const xm = vv(mm.r),
+           Qm = "string" == typeof mm.u ? vv(mm.u) : mm.u;
+         xm === mm.r && Qm === mm.u || this._setProp(kx, PX(PX({}, mm), {}, {
+           r: xm,
+           u: Qm
+         }))
```

#### 229. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5038-L5039` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4532-L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4532-L4533) · [Before (L5038-L5039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5038-L5039)

```diff
-       get depth() {
-         return this._size.depth || 0
+       set_disabled(mm) {
+         this._disabled = mm, this._disabled ? this.remove() : this.save()
```

#### 230. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5041-L5042` → after: `L4535-L4538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4535-L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4535-L4538) · [Before (L5041-L5042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5041-L5042)

```diff
-       get texture() {
-         return this._textures?.[0] ?? null
+       set_cross_subdomain(mm) {
+         mm !== this._cross_subdomain && (this._cross_subdomain = mm, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 231. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5044-L5045` → after: `L4540-L4543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4540-L4543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4540-L4543) · [Before (L5044-L5045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5044-L5045)

```diff
-       get textures() {
-         return this._textures
+       set_secure(mm) {
+         mm !== this._secure && (this._secure = mm, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 232. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5047-L5048` → after: `L4545-L4547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4545-L4547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4545-L4547) · [Before (L5047-L5048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5047-L5048)

```diff
-       get faceIndices() {
-         return this._faceIndices
+       set_event_timer(mm, xm) {
+         const Qm = this.props.__timers || {};
+         Qm[mm] = xm, this._setProp(hm, Qm), this.save()
```

#### 233. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5050-L5051` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4549-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4549-L4552) · [Before (L5050-L5051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5050-L5051)

```diff
-       get layerIndices() {
-         return this._layerIndices
+       remove_event_timer(mm) {
+         const xm = this.props.__timers || {},
+           Qm = xm[mm];
+         return kQ(Qm) || (delete xm[mm], this._setProp(hm, xm), this.save()), Qm
```

#### 234. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5053-L5058` → after: `L4554-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4554-L4555) · [Before (L5053-L5058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5053-L5058)

```diff
-       getBaseArrayLayer(mm) {
-         if (!this._textures) return -1;
-         const Hm = this._textures[mm],
-           Um = this._layerIndices?.[mm] ?? 0,
-           dm = this._faceIndices?.[mm] ?? 0;
-         return Hm.isCube ? 6 * Um + dm : Hm.is3D ? 0 : Um
+       get_property(mm) {
+         return this.props[mm]
```

#### 235. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5060-L5061` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4557-L4558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4557-L4558) · [Before (L5060-L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5060-L5061)

```diff
-       get samples() {
-         return this._samples
+       set_property(mm, xm) {
+         this._setProp(mm, xm), this.save()
```

#### 236. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5063-L5068` → after: `L4560-L4564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4560-L4564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4560-L4564) · [Before (L5063-L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5063-L5068)

```diff
-       setSamples(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.samples === mm && !Um) return mm;
-         const dm = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, mm, Hm) : this._engine.updateRenderTargetTextureSampleCount(this, mm);
-         return this._samples = mm, dm
+       _setProp(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var am;
+         const Xm = this.props[mm];
+         this.props[mm] = xm, Qm && ("distinct_id" !== mm && "$user_state" !== mm || Xm === xm || (this._localIdentityChangePending = !0), Fv(mm) && !bv(Xm, xm) && this._metaIdentifierChangePending.add(mm), this._markPendingCrossTabFeatureFlagChanges(mm, Xm, xm), (null === (am = U … [truncated]
```

#### 237. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5070-L5071` → after: `L4566-L4568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4566-L4568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4566-L4568) · [Before (L5070-L5071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5070-L5071)

```diff
-       resolveMSAATextures() {
-         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
+       _deleteProp(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[mm], xm && (yv(mm) && this._setCrossTabFeatureFlagChangesPending(mm, !0), Fv(mm) && this._metaIdentifierChangePending.add(mm), this._markGroupDirty(mm))
```

#### 238. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5073-L5074` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4570-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4570-L4573) · [Before (L5073-L5074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5073-L5074)

```diff
-       generateMipMaps() {
-         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
+       _markGroupDirty(mm) {
+         var xm;
+         const Qm = null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup;
+         Qm && (this._slotWriteState(Qm).iG = !0)
```

#### 239. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5076-L5077` → after: `L4575-L4576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4575-L4576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4575-L4576) · [Before (L5076-L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5076-L5077)

```diff
-       constructor(mm, Hm, Um, dm, xm) {
-         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
+       _slotWriteState(mm) {
+         return this._slotState[mm] || (this._slotState[mm] = {})
```

#### 240. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5079-L5080` → after: `L4578-L4606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4578-L4606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4578-L4606) · [Before (L5079-L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5079-L5080)

```diff
-       setTextures(mm) {
-         Array.isArray(mm) ? this._textures = mm : this._textures = mm ? [mm] : null
+     };
+     const Pv = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       tv = "events",
+       Jv = "cancelEvents",
+       Av = "popover",
+       Zv = "api",
+       kv = "widget",
+       ov = "survey shown",
+       Sv = "survey dismissed",
+       Tv = "survey sent",
+       rv = "$survey_id",
+       dv = "$survey_iteration",
+       sv = "$survey_last_seen_date",
+ ... (13 more added lines; see GitHub link above)
```

#### 241. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5082-L5085` → after: `L4608-L4626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4608-L4626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4608-L4626) · [Before (L5082-L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5082-L5085)

```diff
-       setTexture(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._textures || (this._textures = []), this._textures[Hm] !== mm && (this._textures[Hm] && Um && this._textures[Hm].dispose(), this._textures[Hm] = mm)
+     }
+     const Uv = "product tour shown",
+       Nv = "$product_tour_last_seen_date",
+       wv = "$product_tour_type",
+       Iv = En("[RateLimiter]");
+     var Ev = class {
+       constructor(mm) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = mm => {
+           const xm = mm.text;
+           if (xm && xm.length) try {
+             (JSON.parse(xm).quota_limited || []).forEach((mm => {
+               Iv.info(`${mm||"events"} is quota limited.`), this.serverLimits[mm] = (new Date).getTime() + 6e4
+             }))
+           } catch (mm) {
+             return void Iv.warn(`could not rate limit - continuing. Error: "${null==mm?void 0:mm.message}"`, {
+               text: xm
+ ... (3 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5087-L5088` → after: `L4628-L4630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4628-L4630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4628-L4630) · [Before (L5087-L5088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5087-L5088)

```diff
-       setLayerAndFaceIndices(mm, Hm) {
-         this._layerIndices = mm, this._faceIndices = Hm
+       get captureEventsPerSecond() {
+         var mm;
+         return (null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_per_second) || 10
```

#### 243. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5090-L5191` → after: `L4632-L4634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4632-L4634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4632-L4634) · [Before (L5090-L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5090-L5191)

```diff
-       setLayerAndFaceIndex() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = arguments.length > 1 ? arguments[1] : void 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0;
-         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Hm && Hm >= 0 && (this._layerIndices[mm] = Hm), void 0 !== Um && Um >= 0 && (this._faceIndices[mm] = Um)
-       }
-       createDepthStencilTexture() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Am = arguments.length > 5 ? arguments[5] : void 0;
-         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = Um, this._depthStencilTextureLabel = Am, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
-           bilinearFiltering: Hm,
-           comparisonFunction: mm,
- ... (86 more removed lines; see GitHub link above)
+       get captureEventsBurstLimit() {
+         var mm;
+         return Math.max((null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 244. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5193-L5202` → after: `L4636-L4654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4636-L4654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4636-L4654) · [Before (L5193-L5202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5193-L5202)

```diff
-       _rebuild() {
-         const mm = this._cloneRenderTargetWrapper();
-         if (mm) {
-           if (this._depthStencilTexture) {
-             const Hm = this._depthStencilTexture.samplingMode,
-               Um = this._depthStencilTexture.format,
-               dm = 2 === Hm || 3 === Hm || 11 === Hm;
-             mm.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, dm, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Um, this._depthStencilTextureLabel)
-           }
-           this.samples > 1 && mm.setSamples(this.samples), mm._swapRenderTargetWrapper(this), mm.dispose()
+       clientRateLimitContext() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var xm, Qm, am;
+         const {
+           captureEventsBurstLimit: Xm,
+           captureEventsPerSecond: Om
+         } = this, nm = (new Date).getTime(), gm = null !== (xm = null === (Qm = this.instance.persistence) || void 0 === Qm ? void 0 : Qm.get_property("$capture_rate_limit")) && void 0 !== xm ? xm : {
+           tokens: Xm,
+           last: nm
+         };
+         gm.tokens += (nm - gm.last) / 1e3 * Om, gm.last = nm, gm.tokens > Xm && (gm.tokens = Xm);
+         const Ym = 1 > gm.tokens;
+         if (Ym || mm || (gm.tokens = Math.max(0, gm.tokens - 1)), Ym && !mm) {
+           const mm = (dQ(gm.dropped) ? gm.dropped : 0) + 1;
+           gm.dropped = mm, !this.lastEventRateLimited && this._captureWarning(mm) && (gm.dropped = 0)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5205-L5208` → after: `L4657-L4659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4657-L4659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4657-L4659) · [Before (L5205-L5208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5205-L5208)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let mm = 0; mm < this._textures.length; ++mm) this._textures[mm].dispose();
-         this._textures = null
+       _isPropertyAllowed(mm) {
+         const xm = this.instance.config.property_denylist;
+         return !tQ(xm) || !xm.includes(mm)
```

#### 246. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5210-L5211` → after: `L4661-L4663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4661-L4663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4661-L4663) · [Before (L5210-L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5210-L5211)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       _triggeringPage() {
+         var mm;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == xQ ? void 0 : xQ.pathname)) return `${null!==(mm=xQ.origin)&&void 0!==mm?mm:""}${xQ.pathname}`
```

#### 247. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5213-L5224` → after: `L4665-L4675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4665-L4675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4665-L4675) · [Before (L5213-L5224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5213-L5224)

```diff
-     }
-     class om extends nm {
-       setDepthStencilTexture(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(mm, Hm), !mm) return;
-         const Um = this._engine,
-           dm = this._context,
-           xm = mm._hardwareTexture;
-         if (xm && mm._autoMSAAManagement && this._MSAAFramebuffer) {
-           const Hm = Um._currentFramebuffer;
-           Um._bindUnboundFramebuffer(this._MSAAFramebuffer), dm.framebufferRenderbuffer(dm.FRAMEBUFFER, (0, Cm.e)(mm.format) ? dm.DEPTH_STENCIL_ATTACHMENT : dm.DEPTH_ATTACHMENT, dm.RENDERBUFFER, xm.getMSAARenderBuffer()), Um._bindUnboundFramebuffer(Hm)
-         }
+       _captureWarning(mm) {
+         var xm, Qm;
+         const {
+           captureEventsBurstLimit: am,
+           captureEventsPerSecond: Xm
+         } = this, Om = this._triggeringPage(), nm = this._isPropertyAllowed("$session_id") ? null === (xm = (Qm = this.instance).get_session_id) || void 0 === xm ? void 0 : xm.call(Qm) : void 0, gm = [`${mm} event(s) dropped since the last warning`, Om ? `triggered on ${Om}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${gm}. Config is set to ${Xm} events per second and ${am} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 248. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5226-L5227` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4677-L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4677-L4679) · [Before (L5226-L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5226-L5227)

```diff
-       constructor(mm, Hm, Um, dm, xm) {
-         super(mm, Hm, Um, dm), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = xm
+       isServerRateLimited(mm) {
+         const xm = this.serverLimits[mm || "events"] || !1;
+         return !1 !== xm && (new Date).getTime() < xm
```

#### 249. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5229-L5284` → after: `L4681-L4685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4681-L4685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4681-L4685) · [Before (L5229-L5284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5229-L5284)

```diff
-       _cloneRenderTargetWrapper() {
-         let mm;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (mm = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), mm.texture.isReady = !0) : mm = super._cloneRenderTargetWrapper(), mm
-       }
-       _swapRenderTargetWrapper(mm) {
-         super._swapRenderTargetWrapper(mm), mm._framebuffer = this._framebuffer, mm._depthStencilBuffer = this._depthStencilBuffer, mm._MSAAFramebuffer = this._MSAAFramebuffer, mm._colorTextureArray = this._colorTextureArray, mm._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Am = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const mm = this._engine,
- ... (40 more removed lines; see GitHub link above)
+     };
+     const Bv = En("[RemoteConfig]");
+     var pv = class {
+       constructor(mm) {
+         this._instance = mm
```

#### 250. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5286-L5289` → after: `L4687-L4689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4687-L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4687-L4689) · [Before (L5286-L5289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5286-L5289)

```diff
-       setTexture(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(mm, Hm, Um), this._bindTextureRenderTarget(mm, Hm)
+       get remoteConfig() {
+         var mm;
+         return null === (mm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === mm || null === (mm = mm[this._instance.config.token]) || void 0 === mm ? void 0 : mm.config
```

#### 251. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5291-L5297` → after: `L4691-L4693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4691-L4693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4691-L4693) · [Before (L5291-L5297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5291-L5297)

```diff
-       setLayerAndFaceIndices(mm, Hm) {
-         if (super.setLayerAndFaceIndices(mm, Hm), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Um = this._attachments?.length ?? this.textures.length;
-         for (let dm = 0; dm < Um; dm++) {
-           const mm = this.textures[dm];
-           mm && (mm.is2DArray || mm.is3D ? this._bindTextureRenderTarget(mm, dm, this.layerIndices[dm]) : mm.isCube ? this._bindTextureRenderTarget(mm, dm, this.faceIndices[dm]) : this._bindTextureRenderTarget(mm, dm))
-         }
+       _loadRemoteConfigJs(mm) {
+         var xm, Qm, am;
+         (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.loadExternalDependency) ? null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "remote-config", (() = … [truncated]
```

#### 252. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5299-L5305` → after: `L4695-L4700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4695-L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4695-L4700) · [Before (L5299-L5305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5299-L5305)

```diff
-       setLayerAndFaceIndex() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = arguments.length > 1 ? arguments[1] : void 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(mm, Hm, Um), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const dm = this.textures[mm];
-         dm.is2DArray || dm.is3D ? this._bindTextureRenderTarget(this.textures[mm], mm, this.layerIndices[mm]) : dm.isCube && this._bindTextureRenderTarget(this.textures[mm], mm, this.faceIndices[mm])
+       _loadRemoteConfigJSON(mm) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: mm
+         })
```

#### 253. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5307-L5310` → after: `L4702-L4714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4702-L4714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4702-L4714) · [Before (L5307-L5310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5307-L5310)

```diff
-       resolveMSAATextures() {
-         const mm = this._engine,
-           Hm = mm._currentFramebuffer;
-         mm._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), mm._bindUnboundFramebuffer(Hm)
+       load() {
+         try {
+           if (this.remoteConfig) return Bv.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void Bv.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((mm => {
+             if (!mm) return Bv.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((mm => {
+               this._onRemoteConfig(mm.json, mm)
+             }));
+             this._onRemoteConfig(mm)
+           }))
+         } catch (am) {
+           Bv.error("Error loading remote config", am), this._onRemoteConfig()
+         }
```

#### 254. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5312-L5315` → after: `L4716-L4733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4716-L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4716-L4733) · [Before (L5312-L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5312-L5315)

```diff
-       dispose() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const Hm = this._context;
-         mm || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
+       _onRemoteConfig(mm, xm) {
+         !mm && xm && (0 === xm.statusCode ? xm.error || Bv.warn("Failed to fetch remote config from PostHog.") : Bv.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(mm ? {
+             ok: !0,
+             config: mm
+           } : {
+             ok: !1
+           })
+         } catch (mm) {
+           Bv.error("Error applying remote config", mm)
+         }
+         if (!1 !== (null == mm ? void 0 : mm.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var Qm;
+           null === (Qm = this._instance.featureFlags) || void 0 === Qm || Qm.ensureFlagsLoaded()
+         } catch (mm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5317-L5492` → after: `L4735-L4747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4735-L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4735-L4747) · [Before (L5317-L5492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5317-L5492)

```diff
-     }
-     let zm = !1;
-     zm || (zm = !0, Am.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(mm, Hm, Um) {
-       const dm = new om(mm, Hm, Um, this, this._gl);
-       return this._renderTargetWrapperCache.push(dm), dm
-     }, Am.ThinEngine.prototype.createRenderTargetTexture = function(mm, Hm) {
-       const Um = this._createHardwareRenderTargetWrapper(!1, !1, mm);
-       let dm, xm, Am = !0,
-         Dm = !1,
-         Bm = !1,
-         Pm = 1;
-       void 0 !== Hm && "object" === typeof Hm && (Am = Hm.generateDepthBuffer ?? !0, Dm = !!Hm.generateStencilBuffer, Bm = !!Hm.noColorAttachment, dm = Hm.colorAttachment, Pm = Hm.samples ?? 1, xm = Hm.label);
-       const Lm = dm || (Bm ? null : this._createInternalTexture(mm, Hm, !0, 5)),
-         Fm = mm.width || mm,
-         hm = mm.height || mm,
-         bm = this._currentFramebuffer,
- ... (160 more removed lines; see GitHub link above)
+     };
+     var lv = Uint8Array,
+       Mv = Uint16Array,
+       iv = Uint32Array,
+       Wv = new lv([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       jv = new lv([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       qv = new lv([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       zv = function(mm, xm) {
+         for (var Qm = new Mv(31), am = 0; 31 > am; ++am) Qm[am] = xm += 1 << mm[am - 1];
+         var Xm = new iv(Qm[30]);
+         for (am = 1; 30 > am; ++am)
+           for (var Om = Qm[am]; Qm[am + 1] > Om; ++Om) Xm[Om] = Om - Qm[am] << 5 | am;
+         return [Qm, Xm]
```

#### 256. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5494-L5495` → after: `L4749-L4768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4749-L4768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4749-L4768) · [Before (L5494-L5495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5494-L5495)

```diff
-       set: function(mm) {
-         this._loadingScreen = mm
+       Lv = zv(Wv, 2),
+       Cv = Lv[1];
+     Lv[0][28] = 258, Cv[258] = 28;
+     for (var Rv = zv(jv, 0)[1], Hv = new Mv(32768), mc = 0; 32768 > mc; ++mc) {
+       var xc = (43690 & mc) >>> 1 | (21845 & mc) << 1;
+       Hv[mc] = ((65280 & (xc = (61680 & (xc = (52428 & xc) >>> 2 | (13107 & xc) << 2)) >>> 4 | (3855 & xc) << 4)) >>> 8 | (255 & xc) << 8) >>> 1
+     }
+     var Qc = function(mm, xm, Qm) {
+         for (var am = mm.length, Xm = 0, Om = new Mv(xm); am > Xm; ++Xm) ++Om[mm[Xm] - 1];
+         var nm, gm = new Mv(xm);
+         for (Xm = 0; xm > Xm; ++Xm) gm[Xm] = gm[Xm - 1] + Om[Xm - 1] << 1;
+         if (Qm) {
+           nm = new Mv(1 << xm);
+           var Ym = 15 - xm;
+           for (Xm = 0; am > Xm; ++Xm)
+             if (mm[Xm])
+ ... (4 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5497-L5501` → after: `L4770-L4780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4770-L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4770-L4780) · [Before (L5497-L5501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5497-L5501)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(bm.e.prototype, "loadingUIText", {
-       set: function(mm) {
-         this.loadingScreen.loadingUIText = mm
+       ac = new lv(288);
+     for (mc = 0; 144 > mc; ++mc) ac[mc] = 8;
+     for (mc = 144; 256 > mc; ++mc) ac[mc] = 9;
+     for (mc = 256; 280 > mc; ++mc) ac[mc] = 7;
+     for (mc = 280; 288 > mc; ++mc) ac[mc] = 8;
+     var Xc = new lv(32);
+     for (mc = 0; 32 > mc; ++mc) Xc[mc] = 5;
+     var Oc = Qc(ac, 9, 0),
+       nc = Qc(Xc, 5, 0),
+       gc = function(mm) {
+         return (mm / 8 | 0) + (7 & mm && 1)
```

#### 258. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5503-L5507` → after: `L4782-L4785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4782-L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4782-L4785) · [Before (L5503-L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5503-L5507)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(bm.e.prototype, "loadingUIBackgroundColor", {
-       set: function(mm) {
-         this.loadingScreen.loadingUIBackgroundColor = mm
+       Yc = function(mm, xm, Qm) {
+         (null == xm || 0 > xm) && (xm = 0), (null == Qm || Qm > mm.length) && (Qm = mm.length);
+         var am = new(mm instanceof Mv ? Mv : mm instanceof iv ? iv : lv)(Qm - xm);
+         return am.set(mm.subarray(xm, Qm)), am
```

#### 259. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5509-L5663` → after: `L4787-L4851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4787-L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4787-L4851) · [Before (L5509-L5663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5509-L5663)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), pm();
-     let ym = !1;
-     ym || (ym = !0, bm.e.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, bm.e.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, bm.e.prototype.setDepthFunction = function(mm) {
-       this._depthCullingState.depthFunc = mm
-     }, bm.e.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, bm.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, bm.e.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (139 more removed lines; see GitHub link above)
+       vc = function(mm, xm, Qm) {
+         var am = xm / 8 | 0;
+         mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8
+       },
+       cc = function(mm, xm, Qm) {
+         var am = xm / 8 | 0;
+         mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8, mm[am + 2] |= Qm >>> 16
+       },
+       Kc = function(mm, xm) {
+         for (var Qm = [], am = 0; mm.length > am; ++am) mm[am] && Qm.push({
+           s: am,
+           f: mm[am]
+         });
+         var Xm = Qm.length,
+           Om = Qm.slice();
+         if (!Xm) return [new lv(0), 0];
+ ... (49 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5665-L5725` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4853) · [Before (L5665-L5725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5665-L5725)

```diff
-         dm.MatrixUse64Bits = mm, dm.MatrixCurrentType = dm.MatrixUse64Bits ? Array : Float32Array, dm.MatrixTrackedMatrices = null
-       }
-     }
-     dm.MatrixUse64Bits = !1, dm.MatrixTrackPrecisionChange = !0, dm.MatrixCurrentType = Float32Array, dm.MatrixTrackedMatrices = []
-   },
-   44116: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => dm
-     });
-     class dm {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dm.ShadersRepository : dm.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dm.ShadersStore : dm.ShadersStoreWGSL
-       }
- ... (45 more removed lines; see GitHub link above)
+           bm = xm
```

#### 261. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5727` → after: `L4855-L4920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4855-L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4855-L4920) · [Before (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5727)

```diff
-         xm.forEach(((mm, Hm) => {
+         return [new lv(Fm), bm]
+       },
+       yc = function(mm, xm, Qm) {
+         return -1 == mm.s ? Math.max(yc(mm.l, xm, Qm + 1), yc(mm.r, xm, Qm + 1)) : xm[mm.s] = Qm
+       },
+       ec = function(mm) {
+         for (var xm = mm.length; xm && !mm[--xm];);
+         for (var Qm = new Mv(++xm), am = 0, Xm = mm[0], Om = 1, nm = function(mm) {
+             Qm[am++] = mm
+           }, gm = 1; xm >= gm; ++gm)
+           if (mm[gm] == Xm && gm != xm) ++Om;
+           else {
+             if (!Xm && Om > 2) {
+               for (; Om > 138; Om -= 138) nm(32754);
+               Om > 2 && (nm(Om > 10 ? Om - 11 << 5 | 28690 : Om - 3 << 5 | 12305), Om = 0)
+             } else if (Om > 3) {
+ ... (50 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5749-L5888` → after: `L4923-L4926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4923-L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4923-L4926) · [Before (L5749-L5888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5749-L5888)

```diff
-         return void 0 === Am && (Am = this._matrixValueCache[mm] = new Float32Array(16)), Am.set(xm), this._valueCache[mm] = dm, !0
-       }
-       _cacheFloat2(mm, Hm, Um) {
-         let dm = this._valueCache[mm];
-         if (!dm || 2 !== dm.length) return dm = [Hm, Um], this._valueCache[mm] = dm, !0;
-         let xm = !1;
-         return dm[0] !== Hm && (dm[0] = Hm, xm = !0), dm[1] !== Um && (dm[1] = Um, xm = !0), xm
-       }
-       _cacheFloat3(mm, Hm, Um, dm) {
-         let xm = this._valueCache[mm];
-         if (!xm || 3 !== xm.length) return xm = [Hm, Um, dm], this._valueCache[mm] = xm, !0;
-         let Am = !1;
-         return xm[0] !== Hm && (xm[0] = Hm, Am = !0), xm[1] !== Um && (xm[1] = Um, Am = !0), xm[2] !== dm && (xm[2] = dm, Am = !0), Am
-       }
-       _cacheFloat4(mm, Hm, Um, dm, xm) {
-         let Am = this._valueCache[mm];
- ... (124 more removed lines; see GitHub link above)
+         return mm
+       }()),
+       Pc = function(mm, xm, Qm) {
+         for (; Qm; ++xm) mm[xm] = Qm, Qm >>>= 8
```

#### 263. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5890-L5893` → after: `L4928-L4934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4928-L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4928-L4934) · [Before (L5890-L5893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5890-L5893)

```diff
- 
-     function Bm(mm) {
-       let Hm = Am.get(mm);
-       if (!Hm) {
+     const tc = !!aQ || !!QQ,
+       Jc = new WeakMap,
+       Ac = "text/plain";
+     let Zc = 0,
+       kc = !1;
+     const oc = (mm, xm) => {
+         const [Qm, am] = mm.split("#"), [Xm, Om] = Qm.split("?");
```

#### 264. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5895-L5965` → after: `L4936-L5062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4936-L5062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4936-L5062) · [Before (L5895-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5895-L5965)

```diff
-         Hm = {
-           _webGLVersion: mm.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: mm,
-           parallelShaderCompile: mm.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, Am.set(mm, Hm)
-       }
-       return Hm
-     }
- 
-     function Pm(mm) {
-       Am.delete(mm)
-     }
- 
-     function Lm(mm, Hm, Um, dm, xm, Am) {
-       const Dm = Bm(dm);
- ... (55 more removed lines; see GitHub link above)
+         const nm = Om.split("&").filter((mm => mm.split("=")[0] !== xm)).join("&");
+         return `${Xm}${nm?`?${nm}`:""}${am?`#${am}`:""}`
+       },
+       Sc = function(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var am;
+         const [Xm, Om] = mm.split("?"), nm = PX({}, xm), gm = null !== (am = null == Om ? void 0 : Om.split("&").map((mm => {
+           var xm;
+           const [am, Xm] = mm.split("="), Om = Qm && null !== (xm = nm[am]) && void 0 !== xm ? xm : Xm;
+           return delete nm[am], `${am}=${Om}`
+         }))) && void 0 !== am ? am : [], Ym = function(mm) {
+           let xm, Qm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
+           const Xm = [];
+           return pn(mm, (function(mm, am) {
+             kQ(mm) || kQ(am) || "undefined" === am || (xm = encodeURIComponent((mm => mm instanceof File)(mm) ? mm.name : mm.toString()), Qm = encodeURIComponent(am), Xm[Xm.length] = Qm + "=" + xm)
+           })), Xm.join(am)
+ ... (111 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5967-L6026` → after: `L5064-L5073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5064-L5073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5064-L5073) · [Before (L5967-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L5967-L6026)

```diff
-       }
-       dm.deleteShader(xm), dm.deleteShader(Am), mm.vertexShader = void 0, mm.fragmentShader = void 0, mm.onCompiled && (mm.onCompiled(), mm.onCompiled = void 0)
-     }
- 
-     function Rm(mm, Hm, Um, dm, xm, Am, Dm, Pm, hm) {
-       let bm = arguments.length > 10 ? arguments[10] : void 0,
-         am = arguments.length > 11 ? arguments[11] : void 0,
-         km = arguments.length > 12 ? arguments[12] : void 0;
-       const Rm = Bm(mm.context);
-       am || (am = Rm.createRawShaderProgramInjection ?? Lm), km || (km = Rm.createShaderProgramInjection ?? Fm);
-       const lm = mm;
-       lm.program = dm ? am(lm, Hm, Um, lm.context, hm) : km(lm, Hm, Um, Pm, lm.context, hm), lm.program.__SPECTOR_rebuildProgram = Dm, bm()
-     }
- 
-     function lm(mm, Hm, Um, dm, Am, Dm) {
-       return Im((0, xm.d)(mm, Um, dm), Hm, Am, Dm)
- ... (44 more removed lines; see GitHub link above)
+         if (Qm === Pv.Base64) {
+           const mm = function(mm) {
+               return mm ? btoa(encodeURIComponent(mm).replace(/%([0-9A-F]{2})/g, ((mm, xm) => String.fromCharCode(parseInt(xm, 16))))) : mm
+             }(BY(xm)),
+             Qm = (mm => "data=" + encodeURIComponent("string" == typeof mm ? mm : BY(mm)))(mm);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: Qm,
+             estimatedSize: new Blob([Qm]).size
+           }
```

#### 266. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6028-L6029` → after: `L5075-L5396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5075-L5396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5075-L5396) · [Before (L6028-L6029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6028-L6029)

```diff
-         return mm
-       }
+         const am = BY(xm);
+         return {
+           contentType: "application/json",
+           body: am,
+           estimatedSize: new Blob([am]).size
+         }
+       },
+       rc = mm => {
+         const xm = () => "sendBeacon" === mm.transport ? {
+           url: Sc(mm.url, {
+             compression: Pv.Base64
+           }),
+           encodedBody: Tc(PX(PX({}, mm), {}, {
+             compression: Pv.Base64,
+             _encodedBody: void 0
+           }))
+ ... (306 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6031-L6034` → after: `L5398-L5413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5398-L5413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5398-L5413) · [Before (L6031-L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6031-L6034)

```diff
-     const Fm = /(flat\s)?\s*varying\s*.*/;
-     class hm {
-       constructor() {
-         this.shaderLanguage = 0
+     var lc = class {
+       constructor(mm, xm) {
+         this._isPaused = !0, this._queue = [], this._flushTimeoutMs = zQ((null == xm ? void 0 : xm.flush_interval_ms) || 3e3, 250, 5e3, In.createLogger("flush interval"), 3e3), this._sendRequest = mm
+       }
+       enqueue(mm) {
+         this._queue.push(mm), this._flushTimeout || this._setFlushTimeout()
+       }
+       unload() {
+         this._clearFlushTimeout();
+         const mm = this._queue.length > 0 ? this._formatQueue() : {},
+           xm = Object.values(mm);
+         [...xm.filter((mm => 0 === mm.url.indexOf("/e"))), ...xm.filter((mm => 0 !== mm.url.indexOf("/e")))].map((mm => {
+           this._sendRequestSafely(PX(PX({}, mm), {}, {
+             callback: void 0
+           }), "sendBeacon")
+         }))
```

#### 268. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6036-L6037` → after: `L5415-L5416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5415-L5416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5415-L5416) · [Before (L6036-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6036-L6037)

```diff
-       attributeProcessor(mm) {
-         return mm.replace("attribute", "in")
+       enable() {
+         this._isPaused = !1, this._setFlushTimeout()
```

#### 269. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6039-L6040` → after: `L5418-L5421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5418-L5421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5418-L5421) · [Before (L6039-L6040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6039-L6040)

```diff
-       varyingCheck(mm, Hm) {
-         return Fm.test(mm)
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 270. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6042-L6043` → after: `L5423-L5427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5423-L5427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5423-L5427) · [Before (L6042-L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6042-L6043)

```diff
-       varyingProcessor(mm, Hm) {
-         return mm.replace("varying", Hm ? "in" : "out")
+       _flush() {
+         if (this._queue.length > 0) {
+           const mm = this._formatQueue();
+           for (const xm in mm) this._sendRequestSafely(mm[xm])
+         }
```

#### 271. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6045-L6054` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5429-L5433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5429-L5433) · [Before (L6045-L6054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6045-L6054)

```diff
-       postProcessor(mm, Hm, Um) {
-         const dm = -1 !== mm.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (mm = (mm = mm.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Um) {
-           const Um = -1 !== mm.search(/layout *\(location *= *0\) *out/g),
-             xm = -1 !== Hm.indexOf("#define DUAL_SOURCE_BLENDING"),
-             Am = xm ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           xm && (mm = "#extension GL_EXT_blend_func_extended : require\n" + mm), mm = (mm = (mm = (mm = (mm = (mm = (mm = mm.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           Hm.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (mm = "invariant gl_Position;\n" + mm);
-           if (-1 !== Hm.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + mm
+       _sendRequestSafely(mm, xm) {
+         try {
+           this._sendRequest(mm, xm)
+         } catch (mm) {
+           In.error(mm)
```

#### 272. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6058-L6091` → after: `L5436-L5437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5436-L5437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5436-L5437) · [Before (L6058-L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6058-L6091)

```diff
-     }
-     var bm = Um(44182),
-       am = Um(44196),
-       km = Um(44204),
-       Rm = Um(44079),
-       lm = Um(44131),
-       Im = Um(44122),
-       Nm = Um(44206),
-       sm = Um(44168);
-     class pm {}
-     class Mm extends Am.e {
-       get name() {
-         return this._name
-       }
-       set name(mm) {
-         this._name = mm
- ... (18 more removed lines; see GitHub link above)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 273. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6093-L6094` → after: `L5439-L5458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5439-L5458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5439-L5458) · [Before (L6093-L6094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6093-L6094)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+       _formatQueue() {
+         const mm = {},
+           xm = {};
+         pn(this._queue, (Qm => {
+           var am;
+           const Xm = Qm,
+             Om = ((Xm ? Xm.batchKey : null) || Xm.url) + (Xm.batchGroup ? `:${Xm.batchGroup}` : "");
+           kQ(mm[Om]) && (mm[Om] = PX(PX({}, Xm), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), xm[Om] = []), null === (am = mm[Om].data) || void 0 === am || am.push(Xm.data), Xm.callback && xm[Om].push(Xm.callback)
+         }));
+         for (const Qm in xm) {
+           const am = xm[Qm];
+           am.length && (mm[Qm].callback = mm => {
+ ... (4 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6096-L6128` → after: `L5460-L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5460-L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5460-L5493) · [Before (L6096-L6128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6096-L6128)

```diff
-       constructor(mm, Hm, Um, dm) {
-         if (Um = Um || {}, super(Hm ?? Um.antialias, Um, dm), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let Am;
-         if (mm.getContext) {
-           if (Am = mm, void 0 === Um.preserveDrawingBuffer && (Um.preserveDrawingBuffer = !1), void 0 === Um.xrCompatible && (Um.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const mm = navigator.userAgent;
-             for (const Hm of Mm.ExceptionList) {
-               const dm = Hm.key,
-                 xm = Hm.targets;
-               if (new RegExp(dm).test(mm)) {
-                 if (Hm.capture && Hm.captureConstraint) {
-                   const Um = Hm.capture,
-                     dm = Hm.captureConstraint,
-                     xm = new RegExp(Um).exec(mm);
-                   if (xm && xm.length > 0) {
- ... (17 more removed lines; see GitHub link above)
+     };
+     const Mc = ["retriesPerformedSoFar"];
+     var ic = class {
+         constructor(mm) {
+           this._instance = mm, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!kQ(Cx) && "onLine" in Cx.navigator) {
+             if (this._areWeOnline = Cx.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, Rn(Cx, "online", this._onlineListener), Rn(Cx, "offline", this._offlineListener)
+           }
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6130-L6147` → after: `L5495-L5535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5495-L5535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5495-L5535) · [Before (L6130-L6147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6130-L6147)

```diff
-           }
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, xm.C)(this._gl)
-             } : (this._onContextLost = mm => {
-               mm.preventDefault(), this._contextWasLost = !0, (0, xm.C)(this._gl), Bm.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, Am.addEventListener("webglcontextrestored", this._onContextRestored, !1), Um.powerPreference = Um.powerPreference || "high-performance"), Am.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Um.xrCompatible = !1), !Um.disableWebG … [truncated]
-             this._gl = Am.getContext("webgl2", Um) || Am.getContext("experimental-webgl2", Um), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (Fm) {}
-           if (!this._gl) {
-             if (!Am) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = Am.getContext("webgl", Um) || Am.getContext("experimental-webgl", Um)
-             } catch (Fm) {
-               throw new Error("WebGL not supported", {
- ... (2 more removed lines; see GitHub link above)
+             null === (Xm = am.callback) || void 0 === Xm || Xm.call(am, mm)
+           }))
+         }
+         _enqueue(mm, xm) {
+           const Qm = mm.retriesPerformedSoFar || 0;
+           mm.retriesPerformedSoFar = Qm + 1;
+           const am = Math.max(function(mm) {
+               const xm = 3e3 * Math.pow(2, mm),
+                 Qm = xm / 2,
+                 am = Math.min(18e5, xm),
+                 Xm = (Math.random() - .5) * (am - Qm);
+               return Math.ceil(am + Xm)
+             }(Qm), null != xm ? xm : 0),
+             Xm = Date.now() + am;
+           this._queue.push({
+             retryAt: Xm,
+ ... (25 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6150-L6172` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5545) · [Before (L6150-L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6150-L6172)

```diff
-           if (!this._gl) throw new Error("WebGL not supported")
-         } else {
-           this._gl = mm, Am = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
-           const Hm = this._gl.getContextAttributes();
-           Hm && (Um.stencil = Hm.stencil)
-         }
-         this._sharedInit(Am), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Um.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Um.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
-         for (let xm = 0; xm < this._caps.maxVertexAttribs; xm++) this._currentBufferPointers[xm] = new pm;
-         this._shaderProcessor = this.webGLVersion > 1 ? new hm : new Lm;
-         const Dm = `Babylon.js v${Mm.Version}`;
-         Bm.c.Log(Dm + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Dm);
-         const Pm = (0, xm.E)(this._gl);
-         Pm.validateShaderPrograms = this.validateShaderPrograms, Pm.parallelShaderCompile = this._caps.parallelShaderCompile
-       }
-       _clearEmptyResources() {
-         this._dummyFramebuffer = null, super._clearEmptyResources()
- ... (7 more removed lines; see GitHub link above)
+           this._queue = []
```

#### 277. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6174-L6249` → after: `L5547-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5547-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5547-L5558) · [Before (L6174-L6249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6174-L6249)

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
+       },
+       Wc = class {
+         constructor(mm) {
+           this._instance = mm, this._updateScrollData = () => {
+             var mm, xm, Qm, am;
+             this._context || (this._context = {});
+             const Xm = this.scrollElement(),
+               Om = this.scrollY(),
+               nm = Xm ? Math.max(0, Xm.scrollHeight - Xm.clientHeight) : 0,
+               gm = Om + ((null == Xm ? void 0 : Xm.clientHeight) || 0),
+               Ym = (null == Xm ? void 0 : Xm.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(Om), this._context.maxScrollY = Math.max(Om, null !== (mm = this._context.maxScrollY) && void 0 !== mm ? mm : 0), this._context.maxScrollHeight = Math.max(nm, null !== (xm = this._context.maxScrollHeight) && void 0 !== xm ? xm : 0 … [truncated]
```

#### 278. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6252-L6255` → after: `L5561-L5562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5561-L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5561-L5562) · [Before (L6252-L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6252-L6255)

```diff
-         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
-         else {
-           const mm = this._gl.getExtension("WEBGL_depth_texture");
-           null != mm && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = mm.UNSIGNED_INT_24_8_WEBGL)
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
```

#### 279. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6257-L6261` → after: `L5564-L5565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5564-L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5564-L5565) · [Before (L6257-L6261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6257-L6261)

```diff
-         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
-         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
-         else {
-           const mm = this._gl.getExtension("OES_vertex_array_object");
-           null != mm && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = mm.createVertexArrayOES.bind(mm), this._gl.bindVertexArray = mm.bindVertexArrayOES.bind(mm), this._gl.deleteVertexArray = mm.deleteVertexArrayOES.bind(mm))
+         getContext() {
+           return this._context
```

#### 280. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6263-L6266` → after: `L5567-L5588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5567-L5588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5567-L5588) · [Before (L6263-L6266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6263-L6266)

```diff
-         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
-         else {
-           const mm = this._gl.getExtension("ANGLE_instanced_arrays");
-           null != mm ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = mm.drawArraysInstancedANGLE.bind(mm), this._gl.drawElementsInstanced = mm.drawElementsInstancedANGLE.bind(mm), this._gl.vertexAttribDivisor = mm.vertexAttribDivisorANGLE.bind(mm)) : this._caps … [truncated]
+         resetContext() {
+           const mm = this._context;
+           return this._context = void 0, setTimeout(this._updateScrollData, 0), mm
+         }
+         startMeasuringScrollPosition() {
+           Rn(Cx, "scroll", this._updateScrollData, {
+             capture: !0
+           }), Rn(Cx, "scrollend", this._updateScrollData, {
+             capture: !0
+           }), Rn(Cx, "resize", this._updateScrollData)
+         }
+         scrollElement() {
+           var mm;
+           if (!this._scrollRoot) return null == Cx || null === (mm = Cx.document) || void 0 === mm ? void 0 : mm.documentElement;
+           {
+             const mm = tQ(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
+ ... (6 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6268-L6274` → after: `L5590-L5595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5590-L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5590-L5595) · [Before (L6268-L6274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6268-L6274)

```diff
-         if (this._gl.getShaderPrecisionFormat) {
-           const mm = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
-             Hm = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
-           if (mm && Hm && (this._caps.highPrecisionShaderSupported = 0 !== mm.precision && 0 !== Hm.precision, this._caps.shaderFloatPrecision = Math.min(mm.precision, Hm.precision)), !this._shouldUseHighPrecisionShader) {
-             const mm = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
-               Hm = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
-             mm && Hm && (this._caps.shaderFloatPrecision = Math.min(mm.precision, Hm.precision))
+         _scrollPosition(mm) {
+           var xm, Qm;
+           const am = "y" === mm ? "scrollTop" : "scrollLeft";
+           if (this._scrollRoot) {
+             const mm = this.scrollElement();
+             return mm && mm[am] || 0
```

#### 282. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6276` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5597) · [Before (L6276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6276)

```diff
-           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
+           return Cx ? "y" === mm ? Cx.scrollY || Cx.pageYOffset || (null === (xm = Cx.document) || void 0 === xm || null === (xm = xm.documentElement) || void 0 === xm ? void 0 : xm.scrollTop) || 0 : Cx.scrollX || Cx.pageXOffset || (null === (Qm = Cx.document) || void 0 === Qm || … [truncated]
```

#### 283. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6278-L6294` → after: `L5599-L5617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5599-L5617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5599-L5617) · [Before (L6278-L6294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6278-L6294)

```diff
-         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
-         else {
-           const mm = this._gl.getExtension("EXT_blend_minmax");
-           null != mm && (this._caps.blendMinMax = !0, this._gl.MAX = mm.MAX_EXT, this._gl.MIN = mm.MIN_EXT)
-         }
-         if (!this._caps.supportSRGBBuffers) {
-           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-             SRGB: WebGL2RenderingContext.SRGB,
-             SRGB8: WebGL2RenderingContext.SRGB8,
-             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
-           };
-           else {
-             const mm = this._gl.getExtension("EXT_sRGB");
-             null != mm && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-               SRGB: mm.SRGB_EXT,
-               SRGB8: mm.SRGB_ALPHA_EXT,
- ... (1 more removed lines; see GitHub link above)
+         scrollY() {
+           return this._scrollPosition("y")
+         }
+         scrollX() {
+           return this._scrollPosition("x")
+         }
+       };
+     const jc = mm => av(null == mm ? void 0 : mm.config.mask_personal_data_properties, null == mm ? void 0 : mm.config.custom_personal_data_properties, null == mm ? void 0 : mm.config.disable_capture_url_hashes);
+     var qc = class {
+         constructor(mm, xm, Qm, am) {
+           this._onSessionIdCallback = mm => {
+             const xm = this._getStored();
+             if (xm && xm.sessionId === mm) return;
+             const Qm = {
+               sessionId: mm,
+               props: this._sessionSourceParamGenerator(this._instance)
+ ... (3 more added lines; see GitHub link above)
```

#### 284. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6296-L6355` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5619) · [Before (L6296-L6355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6296-L6355)

```diff
-           }
-           if (this._creationOptions) {
-             const mm = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== mm && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && mm)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let Um = 0; Um < this._maxSimultaneousTextures; Um++) this._nextFreeTextureSlots.push(Um);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
-       }
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
- ... (44 more removed lines; see GitHub link above)
+           }, this._instance = mm, this._sessionIdManager = xm, this._persistence = Qm, this._sessionSourceParamGenerator = am || jc, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
```

#### 285. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6357-L6381` → after: `L5621-L5647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5621-L5647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5621-L5647) · [Before (L6357-L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6357-L6381)

```diff
-       }
-       extractDriverInfo() {
-         const mm = this.getGlInfo();
-         return mm && mm.renderer ? mm.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Am = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Am;
- ... (9 more removed lines; see GitHub link above)
+         _getStored() {
+           return this._persistence.props[tx]
+         }
+         getSetOnceProps() {
+           var mm;
+           const xm = null === (mm = this._getStored()) || void 0 === mm ? void 0 : mm.props;
+           return xm ? "r" in xm ? Xv(xm, this._instance.config.disable_capture_url_hashes) : {
+             $referring_domain: xm.referringDomain,
+             $pathname: xm.initialPathName,
+             utm_source: xm.utm_source,
+             utm_campaign: xm.utm_campaign,
+             utm_medium: xm.utm_medium,
+             utm_content: xm.utm_content,
+             utm_term: xm.utm_term
+           } : {}
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6385-L6391` → after: `L5650-L5652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5650-L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5650-L5652) · [Before (L6385-L6391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6385-L6391)

```diff
-         Um && (this.useReverseDepthBuffer ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Dm |= this._gl.DEPTH_BUFFER_BIT), dm && (this._gl.clearStencil(xm), Dm |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Dm)
-       }
-       _clearColorAttachment(mm, Hm, Um, dm) {
-         if ((0, Nm.k)(Um)) {
-           const Um = (0, Nm.o)(dm),
-             xm = Um ? Mm._TempClearColorUint32 : Mm._TempClearColorInt32;
-           return xm[0] = Hm.r, xm[1] = Hm.g, xm[2] = Hm.b, xm[3] = Hm.a, void(Um ? this._gl.clearBufferuiv(this._gl.COLOR, mm, xm) : this._gl.clearBufferiv(this._gl.COLOR, mm, xm))
+         emit(mm, xm) {
+           for (const Qm of this._events[mm] || []) Qm(xm);
+           for (const Qm of this._events["*"] || []) Qm(mm, xm)
```

#### 287. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6393-L6446` → after: `L5654-L5662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5654-L5662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5654-L5662) · [Before (L6393-L6446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6393-L6446)

```diff
-         Mm._TempClearColorFloat32[0] = Hm.r, Mm._TempClearColorFloat32[1] = Hm.g, Mm._TempClearColorFloat32[2] = Hm.b, Mm._TempClearColorFloat32[3] = Hm.a, this._gl.clearBufferfv(this._gl.COLOR, mm, Mm._TempClearColorFloat32)
-       }
-       _viewport(mm, Hm, Um, dm) {
-         mm === this._viewportCached.x && Hm === this._viewportCached.y && Um === this._viewportCached.z && dm === this._viewportCached.w || (this._viewportCached.x = mm, this._viewportCached.y = Hm, this._viewportCached.z = Um, this._viewportCached.w = dm, this._gl.viewport(mm, H … [truncated]
-       }
-       endFrame() {
-         super.endFrame(), this._badOS && this.flushFramebuffer()
-       }
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
-       }
-       bindFramebuffer(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0,
-           dm = arguments.length > 3 ? arguments[3] : void 0,
-           xm = arguments.length > 4 ? arguments[4] : void 0,
- ... (38 more removed lines; see GitHub link above)
+         constructor() {
+           this._events = {}
+         }
+       };
+     const Lc = En("[SessionId]"),
+       Cc = 864e5;
+     var Rc = class {
+       on(mm, xm) {
+         return this._eventEmitter.on(mm, xm)
```

#### 288. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6448-L6450` → after: `L5664-L5704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5664-L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5664-L5704) · [Before (L6448-L6450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6448-L6450)

```diff
-       generateMipmaps(mm) {
-         const Hm = this._getTextureTarget(mm);
-         this._bindTextureDirectly(Hm, mm, !0), this._gl.generateMipmap(Hm), this._bindTextureDirectly(Hm, null)
+       constructor(mm, xm, Qm) {
+         var am;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new zc, this._sessionHasBeenIdleTooLong = (mm, xm) => !(!sQ(mm) || ! … [truncated]
+         if ("always" === mm.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = mm.config, this._persistence = mm.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = xm || ng, this._w … [truncated]
+         const Xm = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * zQ(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Lc.createLogger("session_idle_timeout_seconds"), 1800), mm.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Xm + "_window_id", this._primary_window_exists_storage_key = "ph_" + Xm + "_primary_window_exists", this._canUseSessionStorage()) {
+           const mm = Tg._parse(this._window_id_storage_key),
+             xm = Tg._parse(this._primary_window_exists_storage_key);
+           mm && !xm ? this._windowId = mm : Tg._remove(this._window_id_storage_key), Tg._set(this._primary_window_exists_storage_key, !0)
+         }(null === (am = this._config.bootstrap) || void 0 === am ? void 0 : am.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6452-L6454` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5706-L5709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5706-L5709) · [Before (L6452-L6454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6452-L6454)

```diff
-       unBindFramebuffer(mm, Hm, Um) {
-         const dm = mm;
-         this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(mm, Hm), Um && (dm._MSAAFramebuffer && this._bindUnboundFramebuffer(dm._framebuffer), Um()), this._bindUnboundFramebuffer(null)
+       _useCrossTabRefreshHardening() {
+         var mm;
+         const xm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
+         return sQ(xm) && xm > 0
```

#### 290. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6456-L6457` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5711-L5712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5711-L5712) · [Before (L6456-L6457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6456-L6457)

```diff
-       generateMipMapsFramebuffer(mm) {
-         mm.isMulti || !mm.texture?.generateMipMaps || mm.isCube || this.generateMipmaps(mm.texture)
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Hm) : (this._persistence.flush(), this._persistence.load())
```

#### 291. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6459-L6464` → after: `L5714-L5721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5714-L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5714-L5721) · [Before (L6459-L6464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6459-L6464)

```diff
-       resolveFramebuffer(mm) {
-         const Hm = mm,
-           Um = this._gl;
-         if (!Hm._MSAAFramebuffer || Hm.isMulti) return;
-         let dm = Hm.resolveMSAAColors ? Um.COLOR_BUFFER_BIT : 0;
-         dm |= Hm._generateDepthBuffer && Hm.resolveMSAADepth ? Um.DEPTH_BUFFER_BIT : 0, dm |= Hm._generateStencilBuffer && Hm.resolveMSAAStencil ? Um.STENCIL_BUFFER_BIT : 0, Um.bindFramebuffer(Um.READ_FRAMEBUFFER, Hm._MSAAFramebuffer), Um.bindFramebuffer(Um.DRAW_FRAMEBUFFER, Hm._ … [truncated]
+       _flushPendingActivityTimestamp() {
+         var mm;
+         if (TQ(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, xm, Qm] = this._getSessionId();
+         xm === this._sessionId && Qm === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [Hm]: [this._sessionActivityTimestamp, null !== (mm = this._sessionId) && void 0 !== mm ? mm : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 292. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6466-L6467` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5723-L5725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5723-L5725) · [Before (L6466-L6467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6466-L6467)

```diff
-       flushFramebuffer() {
-         this._gl.flush()
+       _freshestActivityTimestamp() {
+         const [mm] = this._getSessionId(), xm = sQ(mm) ? mm : 0, Qm = sQ(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(xm, Qm)
```

#### 293. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6469-L6470` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5727-L5728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5727-L5728) · [Before (L6469-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6469-L6470)

```diff
-       restoreDefaultFramebuffer() {
-         this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
+       _isSessionIdleAfterCrossTabRefresh(mm) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(mm, this._freshestActivityTimestamp())
```

#### 294. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6472-L6473` → after: `L5730-L5732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5730-L5732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5730-L5732) · [Before (L6472-L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6472-L6473)

```diff
-       _resetVertexBufferBinding() {
-         this.bindArrayBuffer(null), this._cachedVertexBuffers = null
+       _getSessionId() {
+         const mm = this._persistence.props[Hm];
+         return tQ(mm) && 2 === mm.length && mm.push(mm[0]), mm || [0, null, 0]
```

#### 295. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6475-L6476` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5734-L5735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5734-L5735) · [Before (L6475-L6476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6475-L6476)

```diff
-       createVertexBuffer(mm, Hm, Um) {
-         return this._createVertexBuffer(mm, this._gl.STATIC_DRAW)
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 296. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6478-L6482` → after: `L5737-L5768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5737-L5768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5737-L5768) · [Before (L6478-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6478-L6482)

```diff
-       _createVertexBuffer(mm, Hm) {
-         const Um = this._gl.createBuffer();
-         if (!Um) throw new Error("Unable to create vertex buffer");
-         const dm = new bm.b(Um);
-         return this.bindArrayBuffer(dm), "number" !== typeof mm ? mm instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(mm), Hm), dm.capacity = 4 * mm.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, mm, Hm), dm.capacity = mm.byteLength) : (this. … [truncated]
+       setBootstrapSessionId(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = function(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const Qm = (mm => {
+               const xm = mm.replace(/-/g, "");
+               if (32 !== xm.length) throw new Error("Not a valid UUID");
+               if ("7" !== xm[12]) throw new Error("Not a UUIDv7");
+               return parseInt(xm.substring(0, 12), 16)
+             })(mm);
+             return Qm > xm + 6e4 ? void Lc.error("Bootstrap sessionID cannot be in the future") : Qm
+           } catch (mm) {
+             return void Lc.error("Invalid sessionID in bootstrap", mm)
+           }
+         }(mm);
+ ... (16 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6484-L6485` → after: `L5770-L5839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5770-L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5770-L5839) · [Before (L6484-L6485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6484-L6485)

```diff
-       createDynamicVertexBuffer(mm, Hm) {
-         return this._createVertexBuffer(mm, this._gl.DYNAMIC_DRAW)
+       checkAndGetSessionAndWindowId() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const am = xm || (new Date).getTime(),
+           Xm = this._sessionId;
+         if (Qm) this._lastCookieSyncTimestamp = am;
+         else if (TQ(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > am || am - this._lastCookieSyncTimestamp >= 1e3) {
+           var Om, nm;
+           null === (Om = (nm = this._persistence).syncCookieProperties) || void 0 === Om || Om.call(nm), this._lastCookieSyncTimestamp = am
+         }
+         let [, gm, Ym] = this._getSessionId();
+         const cm = !kQ(Xm) && gm !== Xm,
+           Km = this._freshestActivityTimestamp();
+         let ym = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6487-L6546` → after: `L5841-L5860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5841-L5860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5841-L5860) · [Before (L6487-L6546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6487-L6546)

```diff
-       _resetIndexBufferBinding() {
-         this.bindIndexBuffer(null), this._cachedIndexBuffer = null
-       }
-       createIndexBuffer(mm, Hm, Um) {
-         const dm = this._gl.createBuffer(),
-           xm = new bm.b(dm);
-         if (!dm) throw new Error("Unable to create index buffer");
-         this.bindIndexBuffer(xm);
-         const Am = this._normalizeIndexData(mm);
-         return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Am, Hm ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), xm.references = 1, xm.is32Bits = 4 === Am.BYTES_PER_ELEMENT, xm
-       }
-       _normalizeIndexData(mm) {
-         if (2 === mm.BYTES_PER_ELEMENT) return mm;
-         if (this._caps.uintIndices) {
-           if (mm instanceof Uint32Array) return mm;
-           for (let Hm = 0; Hm < mm.length; Hm++)
- ... (44 more removed lines; see GitHub link above)
+     };
+     const Hc = function(mm, xm) {
+       if (!mm) return !1;
+       const Qm = mm.userAgent;
+       if (Qm && qQ(Qm, xm)) return !0;
+       try {
+         const Qm = null == mm ? void 0 : mm.userAgentData;
+         if ((null == Qm ? void 0 : Qm.brands) && Qm.brands.some((mm => qQ(null == mm ? void 0 : mm.brand, xm)))) return !0
+       } catch (mm) {}
+       return !!mm.webdriver
+     };
+ 
+     function mK() {
+       return (mK = iQ((function*() {
+         const mm = null == Hx ? void 0 : Hx.userAgentData;
+         if (null == mm ? void 0 : mm.getHighEntropyValues) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6548-L6566` → after: `L5862-L5879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5862-L5879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5862-L5879) · [Before (L6548-L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6548-L6566)

```diff
-       }
-       recordVertexArrayObject(mm, Hm, Um, dm) {
-         const xm = this._gl.createVertexArray();
-         if (!xm) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(xm), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(mm, Um, dm), this.bindIndexBuffer(Hm), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), xm
-       }
-       bindVertexArrayObject(mm, Hm) {
-         this._cachedVertexArrayObject !== mm && (this._cachedVertexArrayObject = mm, this._gl.bindVertexArray(mm), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Hm && Hm.is32Bits, this._mustWipeVertexAttributes = !0)
-       }
-       bindBuffersDirectly(mm, Hm, Um, dm, xm) {
-         if (this._cachedVertexBuffers !== mm || this._cachedEffectForVertexBuffers !== xm) {
-           this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = xm;
-           const Hm = xm.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let Am = 0;
-           for (let Dm = 0; Dm < Hm; Dm++)
- ... (3 more removed lines; see GitHub link above)
+       }))).apply(this, arguments)
+     }
+ 
+     function xK(mm, xm) {
+       let Qm = `$survey_${xm}/${mm.id}`;
+       return mm.current_iteration && mm.current_iteration > 0 && (Qm = `$survey_${xm}/${mm.id}/${mm.current_iteration}`), Qm
+     }
+ 
+     function QK(mm) {
+       var xm;
+       return !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.events) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length)
+     }
+     const aK = (mm, xm) => {
+         if (!(mm => {
+             try {
+               new RegExp(mm)
+ ... (2 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6569-L6572` → after: `L5888-L5930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5888-L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5888-L5930) · [Before (L6569-L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6569-L6572)

```diff
-         this._bindIndexBufferWithCache(Hm)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       },
+       XK = mm => mm.toLowerCase(),
+       OK = {
+         exact: (mm, xm) => xm.some((xm => mm.some((mm => xm === mm)))),
+         is_not: (mm, xm) => xm.every((xm => mm.every((mm => xm !== mm)))),
+         regex: (mm, xm) => xm.some((xm => mm.some((mm => aK(xm, mm))))),
+         not_regex: (mm, xm) => xm.every((xm => mm.every((mm => !aK(xm, mm))))),
+         icontains: (mm, xm) => xm.map(XK).some((xm => mm.map(XK).some((mm => xm.includes(mm))))),
+         not_icontains: (mm, xm) => xm.map(XK).every((xm => mm.map(XK).every((mm => !xm.includes(mm))))),
+         gt: (mm, xm) => xm.some((xm => {
+           const Qm = parseFloat(xm);
+           return !isNaN(Qm) && mm.some((mm => Qm > parseFloat(mm)))
+         })),
+         lt: (mm, xm) => xm.some((xm => {
+           const Qm = parseFloat(xm);
+           return !isNaN(Qm) && mm.some((mm => Qm < parseFloat(mm)))
+ ... (27 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6574-L6575` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5932-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5932-L5934) · [Before (L6574-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6574-L6575)

```diff
-       bindBuffers(mm, Hm, Um, dm) {
-         this._cachedVertexBuffers === mm && this._cachedEffectForVertexBuffers === Um || (this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = Um, this._bindVertexBuffersAttributes(mm, Um, dm)), this._bindIndexBufferWithCache(Hm)
+       get apiHost() {
+         const mm = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === mm ? "https://us.i.posthog.com" : mm
```

#### 302. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6577-L6585` → after: `L5936-L5938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5936-L5938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5936-L5938) · [Before (L6577-L6585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6577-L6585)

```diff
-       unbindInstanceAttributes() {
-         let mm;
-         for (let Hm = 0, Um = this._currentInstanceLocations.length; Hm < Um; Hm++) {
-           const Um = this._currentInstanceBuffers[Hm];
-           mm != Um && Um.references && (mm = Um, this.bindArrayBuffer(Um));
-           const dm = this._currentInstanceLocations[Hm];
-           this._gl.vertexAttribDivisor(dm, 0)
-         }
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
+       get flagsApiHost() {
+         const mm = this.instance.config.flags_api_host;
+         return mm ? mm.trim().replace(/\/$/, "") : this.apiHost
```

#### 303. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6587-L6588` → after: `L5940-L5943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5940-L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5940-L5943) · [Before (L6587-L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6587-L6588)

```diff
-       releaseVertexArrayObject(mm) {
-         this._gl.deleteVertexArray(mm)
+       get uiHost() {
+         var mm;
+         let xm = null === (mm = this.instance.config.ui_host) || void 0 === mm ? void 0 : mm.replace(/\/$/, "");
+         return xm || (xm = this.apiHost.replace(`.${vK}`, ".posthog.com")), "https://app.posthog.com" === xm ? "https://us.posthog.com" : xm
```

#### 304. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6590-L6591` → after: `L5945-L5946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5945-L5946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5945-L5946) · [Before (L6590-L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6590-L6591)

```diff
-       _releaseBuffer(mm) {
-         return mm.references--, 0 === mm.references && (this._deleteBuffer(mm), !0)
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : YK), this._regionCache[this.apiHost]
```

#### 305. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6593-L6594` → after: `L5948-L5951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5948-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5948-L5951) · [Before (L6593-L6594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6593-L6594)

```diff
-       _deleteBuffer(mm) {
-         this._gl.deleteBuffer(mm.underlyingResource)
+       _staticAssetHostOverride(mm) {
+         if (!cK.test(mm)) return;
+         const xm = this.instance.config.asset_host;
+         return "string" == typeof xm && xm.trim().replace(/\/$/, "") || void 0
```

#### 306. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6596-L6602` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5953-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5953-L5955) · [Before (L6596-L6602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6596-L6602)

```diff
-       updateAndBindInstancesBuffer(mm, Hm, Um) {
-         if (this.bindArrayBuffer(mm), Hm && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Hm), void 0 !== Um[0].index) this.bindInstancesBuffer(mm, Um, !0);
-         else
-           for (let dm = 0; dm < 4; dm++) {
-             const Hm = Um[dm];
-             this._vertexAttribArraysEnabled[Hm] || (this._gl.enableVertexAttribArray(Hm), this._vertexAttribArraysEnabled[Hm] = !0), this._vertexAttribPointer(mm, Hm, 4, this._gl.FLOAT, !1, 64, 16 * dm), this._gl.vertexAttribDivisor(Hm, 1), this._currentInstanceLocations.push(Hm) … [truncated]
-           }
+       _urlKey(mm) {
+         const xm = pY(mm);
+         return xm ? xm.protocol + "//" + xm.host + xm.pathname : void 0
```

#### 307. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6604-L6610` → after: `L5957-L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5957-L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5957-L5975) · [Before (L6604-L6610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6604-L6610)

```diff
-       bindInstancesBuffer(mm, Hm) {
-         let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(mm);
-         let dm = 0;
-         if (Um)
-           for (let xm = 0; xm < Hm.length; xm++) {
-             dm += 4 * Hm[xm].attributeSize
+       _prepareEndpoint(mm, xm, Qm) {
+         if ("ui" === mm) return Qm;
+         let am = Qm;
+         const Xm = this.instance.config.rewriteRequestPath;
+         if (Xm) {
+           var Om;
+           const mm = (null === (Om = pY(Qm)) || void 0 === Om ? void 0 : Om.href) || Qm;
+           am = Xm(new URL(mm)).toString()
+         }
+         if (Xm && "api" === mm && KK.some((mm => 0 === xm.indexOf(mm)))) {
+           const mm = this._urlKey(am);
+           if (mm) {
+             const xm = this.apiHost;
+             let Qm = this._ingestionEndpoints;
+             (null == Qm ? void 0 : Qm.apiHost) === xm && Qm.rewriteRequestPath === Xm || (Qm = {
+               apiHost: xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6718-L6720` → after: `L5980-L5999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5980-L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5980-L5999) · [Before (L6718-L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6718-L6720)

```diff
-       createPipelineContext(mm) {
-         if (this._gl) {
-           (0, xm.E)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+       isIngestionEndpoint(mm) {
+         const xm = this._ingestionEndpoints,
+           Qm = this._urlKey(mm);
+         return (null == xm ? void 0 : xm.apiHost) === this.apiHost && xm.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Qm && xm.urls.has(Qm)
+       }
+       endpointFor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (xm && (xm = "/" === xm[0] ? xm : `/${xm}`), "ui" === mm) return this._prepareEndpoint(mm, xm, this.uiHost + xm);
+         if ("flags" === mm) return this._prepareEndpoint(mm, xm, this.flagsApiHost + xm);
+         if ("assets" === mm) {
+           const Qm = this._staticAssetHostOverride(xm);
+           if (Qm) return this._prepareEndpoint(mm, xm, `${Qm}${xm}`)
+         }
+         if (this.region === YK) return this._prepareEndpoint(mm, xm, this.apiHost + xm);
+         const Qm = vK + xm;
+         switch (mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6730-L6754` → after: `L6002-L6008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6002-L6008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6002-L6008) · [Before (L6730-L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6730-L6754)

```diff
-       _preparePipelineContextAsync(mm, Hm, Um, dm, Am, Dm, Bm, Pm, Lm, Fm, hm) {
-         const bm = (0, xm.E)(this._gl);
-         return bm._contextWasLost = this._contextWasLost, bm.validateShaderPrograms = this.validateShaderPrograms, bm._createShaderProgramInjection = this._createShaderProgram.bind(this), bm.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), bm.createShader … [truncated]
-       }
-       _createShaderProgram(mm, Hm, Um, dm) {
-         let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, xm.e)(mm, Hm, Um, dm, Am)
-       }
-       _isRenderingStateCompiled(mm) {
-         return !this._isDisposed && (0, xm.m)(mm, this._gl, this.validateShaderPrograms)
-       }
-       _executeWhenRenderingStateIsCompiled(mm, Hm) {
-         (0, xm.h)(mm, Hm)
-       }
-       getUniforms(mm, Hm) {
-         const Um = new Array,
- ... (9 more removed lines; see GitHub link above)
+     };
+     const eK = En("[Surveys]"),
+       FK = mm => {
+         try {
+           const xm = (mm => ((mm, xm) => `seenSurvey_${function(mm){return mm.current_iteration&&mm.current_iteration>0?`${mm.id}_${mm.current_iteration}`:mm.id}(xm)}`)(0, mm))(mm);
+           if (localStorage.getItem(xm)) return;
+           localStorage.setItem(xm, "true")
```

#### 310. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6756` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6010) · [Before (L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6756)

```diff
-           Um.push(-1)
+           eK.error("Failed to persist survey seen state", mm)
```

#### 311. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6758-L6839` → after: `L6012-L6026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6012-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6012-L6026) · [Before (L6758-L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6758-L6839)

```diff
-         return Um
-       }
-       enableEffect(mm) {
-         (mm = null !== mm && (0, Dm.c)(mm) ? mm.effect : mm) && mm !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(mm), this._currentEffect = mm, mm.onBind && mm.onBind(mm), mm._onBindObservable && mm._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(mm, Hm) {
-         return !!mm && (this._gl.uniform1i(mm, Hm), !0)
-       }
-       setInt2(mm, Hm, Um) {
-         return !!mm && (this._gl.uniform2i(mm, Hm, Um), !0)
-       }
-       setInt3(mm, Hm, Um, dm) {
-         return !!mm && (this._gl.uniform3i(mm, Hm, Um, dm), !0)
-       }
-       setInt4(mm, Hm, Um, dm, xm) {
-         return !!mm && (this._gl.uniform4i(mm, Hm, Um, dm, xm), !0)
- ... (66 more removed lines; see GitHub link above)
+       },
+       bK = [Av, kv, Zv],
+       VK = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: Gv
+       },
+       DK = En("[PostHog ExternalIntegrations]"),
+       uK = {
+         intercom: "intercom-integration",
+         crispChat: "crisp-chat-integration"
+       };
+     var PK = class {
+       constructor(mm) {
+         this._instance = mm
```

#### 312. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6841-L6842` → after: `L6028-L6033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6028-L6033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6028-L6033) · [Before (L6841-L6842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6841-L6842)

```diff
-       setFloat4(mm, Hm, Um, dm, xm) {
-         return !!mm && (this._gl.uniform4f(mm, Hm, Um, dm, xm), !0)
+       _loadScript(mm, xm) {
+         var Qm, am;
+         null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, mm, (mm => {
+           if (mm) return DK.error("failed to load script", mm);
+           xm()
+         }))
```

#### 313. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6844-L6848` → after: `L6035-L6042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6035-L6042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6035-L6042) · [Before (L6844-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6844-L6848)

```diff
-       _applyColorWriteState() {
-         if (this._colorWriteChanged) {
-           this._colorWriteChanged = !1;
-           const mm = this._colorWrite;
-           this._gl.colorMask(mm, mm, mm, mm)
+       startIfEnabledOrStop() {
+         var mm;
+         for (const [Xm, Om] of Object.entries(null !== (mm = this._instance.config.integrations) && void 0 !== mm ? mm : {})) {
+           var xm, Qm, am;
+           Om && !(null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.integrations) || void 0 === xm ? void 0 : xm[Xm]) && this._loadScript(uK[Xm], (() => {
+             var mm;
+             null === (mm = YQ.__PosthogExtensions__) || void 0 === mm || null === (mm = mm.integrations) || void 0 === mm || null === (mm = mm[Xm]) || void 0 === mm || mm.start(this._instance)
+           })), !Om && (null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (Qm = Qm.integrations) || void 0 === Qm ? void 0 : Qm[Xm]) && (null === (am = YQ.__PosthogExtensions__) || void 0 === am || null === (am = am.integrations) || void 0 === am || null === (a … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6851-L6897` → after: `L6045-L6052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6045-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6045-L6052) · [Before (L6851-L6897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6851-L6897)

```diff
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
-       }
-       wipeCaches(mm) {
-         this.preventCacheWipeBetweenFrames && !mm || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), mm && (this._currentProgram = null, this.resetTexture … [truncated]
-       }
-       _getSamplingParameters(mm, Hm) {
-         const Um = this._gl;
-         let dm = Um.NEAREST,
-           xm = Um.NEAREST,
-           Am = !1;
-         switch (mm) {
-           case 11:
-             dm = Um.LINEAR, xm = Hm ? Um.LINEAR_MIPMAP_NEAREST : Um.LINEAR;
-             break;
-           case 3:
- ... (31 more removed lines; see GitHub link above)
+     };
+     const tK = "autocapture",
+       JK = "featureFlags",
+       AK = "logs",
+       ZK = "surveys";
+     var kK = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 315. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6899-L6902` → after: `L6054-L6063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6054-L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6054-L6063) · [Before (L6899-L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6899-L6902)

```diff
-         return {
-           min: xm,
-           mag: dm,
-           hasMipMaps: Am
+         initialize() {}
+         get(mm) {
+           const xm = this._instance.persistence;
+           if ("string" == typeof mm) return null == xm ? void 0 : xm.get_property(mm);
+           const Qm = {};
+           for (const am of mm) {
+             const mm = null == xm ? void 0 : xm.get_property(am);
+             kQ(mm) || (Qm[am] = mm)
+           }
+           return Qm
```

#### 316. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6904-L6949` → after: `L6065-L6069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6065-L6069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6065-L6069) · [Before (L6904-L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6904-L6949)

```diff
-       }
-       _createTexture() {
-         const mm = this._gl.createTexture();
-         if (!mm) throw new Error("Unable to create texture");
-         return mm
-       }
-       _createHardwareTexture() {
-         return new km.e(this._createTexture(), this._gl)
-       }
-       _createInternalTexture(mm, Hm) {
-         let Um, dm, xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Am = !1,
-           Dm = 0,
-           Pm = 3,
-           Lm = 5,
-           Fm = !1,
- ... (30 more removed lines; see GitHub link above)
+         set(mm, xm) {
+           var Qm;
+           null === (Qm = this._instance.persistence) || void 0 === Qm || Qm.register("string" == typeof mm ? {
+             [mm]: xm
+           } : mm)
```

#### 317. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6951-L6984` → after: `L6071-L6096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6071-L6096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6071-L6096) · [Before (L6951-L6984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6951-L6984)

```diff
-         return pm
-       }
-       _getUseSRGBBuffer(mm, Hm) {
-         return mm && this._caps.supportSRGBBuffers && (this.webGLVersion > 1 || Hm)
-       }
-       createTexture(mm, Hm, Um, dm) {
-         var xm = this;
-         let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           Bm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           Pm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           Lm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           Fm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           hm = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           bm = arguments.length > 11 ? arguments[11] : void 0,
-           am = arguments.length > 12 ? arguments[12] : void 0,
- ... (18 more removed lines; see GitHub link above)
+         remove(mm) {
+           var xm;
+           null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister(mm)
+         }
+       },
+       oK = class {
+         constructor(mm) {
+           this.instance = mm, this._logger = In, this.kv = new kK(mm), this.onEvent = mm => hv(this.instance._addCaptureHook(((xm, Qm) => {
+             if (Qm) try {
+               mm({
+                 event: xm,
+                 properties: Qm.properties
+               })
+             } catch (mm) {
+               this._logger.error("Browser extension event listener failed", mm)
+             }
+ ... (10 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7090-L7256` → after: `L6099-L6116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6099-L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6099-L6116) · [Before (L7090-L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7090-L7256)

```diff
-         if (mm.generateMipMaps) {
-           const Am = mm._hardwareTexture;
-           Am.memoryAllocated || (Bm.texStorage2D(mm.isCube ? Bm.TEXTURE_CUBE_MAP : Bm.TEXTURE_2D, Math.floor(Math.log2(Math.max(Um, dm))) + 1, Hm, mm.width, mm.height), Am.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Pm, Dm, 0, 0, Um, dm, Hm, xm)
-         } else this._gl.compressedTexImage2D(Pm, Dm, Hm, Um, dm, 0, xm)
-       }
-       _uploadDataToTextureDirectly(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           xm = arguments.length > 4 ? arguments[4] : void 0,
-           Am = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const Dm = this._gl,
-           Bm = this._getWebGLTextureType(mm.type),
-           Pm = this._getInternalFormat(mm.format),
-           Lm = void 0 === xm ? this._getRGBABufferInternalSizedFormat(mm.type, mm.format, mm._useSRGBBuffer) : this._getInternalFormat(xm, mm._useSRGBBuffer);
-         this._unpackFlipY(mm.invertY);
-         let Fm = Dm.TEXTURE_2D;
- ... (151 more removed lines; see GitHub link above)
+         get logger() {
+           return this._logger
+         }
+         get distinctId() {
+           return this.instance.get_distinct_id()
+         }
+         get anonymousId() {
+           var mm;
+           return null !== (mm = this.instance.get_property("$device_id")) && void 0 !== mm ? mm : this.distinctId
+         }
+         get deviceId() {
+           const mm = this.instance.get_property(om);
+           return "string" == typeof mm ? mm : void 0
+         }
+         get library() {
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7260-L7267` → after: `L6119-L6142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6119-L6142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6119-L6142) · [Before (L7260-L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7260-L7267)

```diff
-         return !0
-       }
-       setTextureArray(mm, Hm, Um, dm) {
-         if (void 0 !== mm && Hm) {
-           this._textureUnits && this._textureUnits.length === Um.length || (this._textureUnits = new Int32Array(Um.length));
-           for (let Hm = 0; Hm < Um.length; Hm++) {
-             const dm = Um[Hm].getInternalTexture();
-             dm ? (this._textureUnits[Hm] = mm + Hm, dm._associatedChannel = mm + Hm) : this._textureUnits[Hm] = -1
+         get initialPersonProperties() {
+           var mm, xm;
+           return null !== (mm = null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.get_initial_props()) && void 0 !== mm ? mm : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var mm, xm, Qm, am, Xm;
+             const Om = null === (mm = this.instance.sessionManager) || void 0 === mm ? void 0 : mm.checkAndGetSessionAndWindowId(!0);
+             return {
+               sessionId: null !== (xm = null == Om ? void 0 : Om.sessionId) && void 0 !== xm ? xm : "",
+               windowId: null !== (Qm = null == Om ? void 0 : Om.windowId) && void 0 !== Qm ? Qm : "",
+               sessionStartTimestamp: null !== (am = null == Om ? void 0 : Om.sessionStartTimestamp) && void 0 !== am ? am : 0,
+               lastActivityTimestamp: null !== (Xm = null == Om ? void 0 : Om.lastActivityTimestamp) && void 0 !== Xm ? Xm : 0
+ ... (8 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7272-L7331` → after: `L6145-L6155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6145-L6155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6145-L6155) · [Before (L7272-L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7272-L7331)

```diff
-       }
-       _setAnisotropicLevel(mm, Hm, Um) {
-         const dm = this._caps.textureAnisotropicFilterExtension;
-         11 !== Hm.samplingMode && 3 !== Hm.samplingMode && 2 !== Hm.samplingMode && (Um = 1), dm && Hm._cachedAnisotropicFilteringLevel !== Um && (this._setTextureParameterFloat(mm, dm.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Um, this._caps.maxAnisotropy), Hm), Hm._cachedAnisotropicF … [truncated]
-       }
-       _setTextureParameterFloat(mm, Hm, Um, dm) {
-         this._bindTextureDirectly(mm, dm, !0, !0), this._gl.texParameterf(mm, Hm, Um)
-       }
-       _setTextureParameterInteger(mm, Hm, Um, dm) {
-         dm && this._bindTextureDirectly(mm, dm, !0, !0), this._gl.texParameteri(mm, Hm, Um)
-       }
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let mm = 0; mm < this._caps.maxVertexAttribs; mm++) this.disableAttributeByIndex(mm)
-         } else
- ... (44 more removed lines; see GitHub link above)
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
+         }
+         get canCapture() {
+           return JQ(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
+         }
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(mm) {
+           let xm;
```

#### 321. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7333-L7346` → after: `L6157-L6170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6157-L6170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6157-L6170) · [Before (L7333-L7346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7333-L7346)

```diff
-             case 1:
-               return this._gl.FLOAT;
-             case 2:
-               return this._gl.HALF_FLOAT_OES;
-             case 0:
-               return this._gl.UNSIGNED_BYTE;
-             case 8:
-               return this._gl.UNSIGNED_SHORT_4_4_4_4;
-             case 9:
-               return this._gl.UNSIGNED_SHORT_5_5_5_1;
-             case 10:
-               return this._gl.UNSIGNED_SHORT_5_6_5
-           }
-           return this._gl.UNSIGNED_BYTE
+             case JK:
+             case "featureFlagsCommon":
+               xm = this.instance.featureFlags;
+               break;
+             case AK:
+               xm = this.instance.logs;
+               break;
+             case ZK:
+               xm = this.instance.surveys;
+               break;
+             case tK:
+               xm = this.instance.autocapture
+           }
+           return xm
```

#### 322. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7348-L7428` → after: `L6172-L6208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6172-L6208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6172-L6208) · [Before (L7348-L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7348-L7428)

```diff
-         switch (mm) {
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
+         capture(mm, xm, Qm) {
+           Qm ? this.instance.capture(mm, xm, {
+             timestamp: Qm.timestamp,
+             uuid: Qm.uuid,
+             $set: Qm.set,
+             $set_once: Qm.setOnce
+           }) : this.instance.capture(mm, xm)
+         }
+         registerDynamicEventProperties(mm) {
+           return hv(this.instance._registerExtensionEventProperties(mm))
+         }
+         sendRequest(mm) {
+           var xm = this;
+           return iQ((function*(mm) {
+             let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             var am;
+ ... (21 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7430-L7445` → after: `L6210-L6355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6210-L6355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6210-L6355) · [Before (L7430-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7430-L7445)

```diff
-         return Um
-       }
-       _getRGBABufferInternalSizedFormat(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== Hm) switch (Hm) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return Um ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
-           }
-           return this._gl.RGBA
+       };
+     const SK = {};
+     let TK = 0;
+     const rK = () => {},
+       dK = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
+       sK = "Surveys module not available",
+       GK = "sanitize_properties is deprecated. Use before_send instead",
+       fK = "Invalid value for property_denylist config: ",
+       hK = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length" … [truncated]
+       UK = ["$feature_flag_called", "$$heatmap", "$snapshot"],
+       NK = mm => "$" === mm.charAt(0) && !eQ(UK, mm),
+       wK = /^[A-Za-z0-9_-]{1,400}$/,
+       IK = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
+       EK = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
+       BK = ["token", "distinct_id", Tx],
+       pK = "posthog",
+ ... (130 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7447-L7593` → after: `L6357-L6358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6357-L6358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6357-L6358) · [Before (L7447-L7593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7447-L7593)

```diff
-         switch (mm) {
-           case 3:
-             switch (Hm) {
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
+         get _forceAllowLocalhost() {
+           return this.__forceAllowLocalhost
```

#### 325. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7595-L7622` → after: `L6360-L6361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6360-L6361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6360-L6361) · [Before (L7595-L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7595-L7622)

```diff
-         return Um ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
-       }
-       readPixels(mm, Hm, Um, dm) {
-         let xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Am = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Dm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const Pm = xm ? 4 : 3,
-           Lm = xm ? this._gl.RGBA : this._gl.RGB,
-           Fm = Um * dm * Pm;
-         if (Dm) {
-           if (Dm.length < Fm) return Bm.c.Error(`Data buffer is too small to store the read pixels (${Dm.length} should be more than ${Fm})`), Promise.resolve(Dm)
-         } else Dm = new Uint8Array(Fm);
-         return Am && this.flushFramebuffer(), this._gl.readPixels(mm, Hm, Um, dm, Lm, this._gl.UNSIGNED_BYTE, Dm), Promise.resolve(Dm)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
- ... (12 more removed lines; see GitHub link above)
+         set _forceAllowLocalhost(mm) {
+           In.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = mm
```

#### 326. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7624-L7636` → after: `L6363-L6367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6363-L6367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6363-L6367) · [Before (L7624-L7636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7624-L7636)

```diff
-         return this._IsSupported
-       }
-       static get HasMajorPerformanceCaveat() {
-         if (null === this._HasMajorPerformanceCaveat) try {
-           const mm = Am.e._CreateCanvas(1, 1),
-             Hm = mm.getContext("webgl", {
-               failIfMajorPerformanceCaveat: !0
-             }) || mm.getContext("experimental-webgl", {
-               failIfMajorPerformanceCaveat: !0
-             });
-           this._HasMajorPerformanceCaveat = !Hm
-         } catch (mm) {
-           this._HasMajorPerformanceCaveat = !1
+       },
+       qK = class mm {
+         _removeExtension(mm) {
+           if (!mm) return;
+           const xm = this._extensions.indexOf(mm); - 1 !== xm && this._extensions.splice(xm, 1)
```

#### 327. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7638-L7879` → after: `L6369-L6440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6369-L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6369-L6440) · [Before (L7638-L7879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7638-L7879)

```diff
-         return this._HasMajorPerformanceCaveat
-       }
-     }
-     Mm._TempClearColorUint32 = new Uint32Array(4), Mm._TempClearColorInt32 = new Int32Array(4), Mm._TempClearColorFloat32 = new Float32Array(4), Mm.ExceptionList = [{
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
- ... (226 more removed lines; see GitHub link above)
+         _replaceExtension(mm, xm) {
+           var Qm;
+           return this._removeExtension(mm), this._extensions.push(xm), null === (Qm = xm.initialize) || void 0 === Qm || Qm.call(xm), xm
+         }
+         _inCookielessMode() {
+           return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
+         }
+         _warnIfVolatileIdentityWithoutStableId() {
+           if (this._hasWarnedAboutVolatileIdentity) return;
+           if (this.config.reuseAnonymousId) return;
+           if (this.config.segment) return;
+           if (this._inCookielessMode()) return;
+           const mm = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
+           if (!mm && !this.config.disable_persistence) return;
+           if (this._hasStableInitialDistinctId) return;
+           let xm, Qm, am;
+ ... (56 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7881-L7892` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6442-L6503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6442-L6503) · [Before (L7881-L7892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7881-L7892)

```diff
-           _bindLight(mm, Hm, Um, dm) {
-             let xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-             const Am = mm.toString();
-             let Bm = !1;
-             if (this._uniformBuffer.bindToEffect(Um, "Light" + Am), this._renderId !== Hm.getRenderId() || this._lastUseSpecular !== dm || !this._uniformBuffer.useUbo) {
-               this._renderId = Hm.getRenderId(), this._lastUseSpecular = dm;
-               const mm = this.getScaledIntensity();
-               this.transferToEffect(Um, Am), this.diffuse.scaleToRef(mm, Dm.h.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Dm.h.Color3[0], this.range, Am), dm && (this.specular.scaleToRef(mm, Dm.h.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Dm. … [truncated]
-             }
-             if (this.transferTexturesToEffect(Um, Am), Hm.shadowsEnabled && this.shadowEnabled && xm) {
-               const mm = this.getShadowGenerator(Hm.activeCamera) ?? this.getShadowGenerator();
-               mm && (mm.bindShadowLight(Am, Um), Bm = !0)
+           return this._init(xm, Qm, am)
+         }
+         _init(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am, Xm, nm;
+           const gm = oQ(mm) ? mm.trim() : "";
+           if (!gm) return In.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var Ym;
+           if (this.__loaded) return gm !== (null === (Ym = this.config) || void 0 === Ym ? void 0 : Ym.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = MK(xm.defaults), xm.debug = this._checkLocalStorageForDebug(xm.debug), this._originalUserConfig = xm, this._triggered_notifs = [], xm.person_profiles ? this._initialPersonProfilesConfig = xm.person_profiles : xm.process_person && (this. … [truncated]
+           const cm = MK(xm.defaults),
+             Km = WK(xm),
+             ym = Mn({}, cm, Km, {
+               name: Qm,
+               token: gm
+ ... (46 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7908-L7929` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6506-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6506-L6545) · [Before (L7908-L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7908-L7929)

```diff
-           Mq(mm) {
-             super.Mq(mm), this._resyncMeshes()
-           }
-           getShadowGenerator() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-             return null === this._shadowGenerators ? null : this._shadowGenerators.get(mm) ?? null
-           }
-           getShadowGenerators() {
-             return this._shadowGenerators
-           }
-           getAbsolutePosition() {
-             return Am.m.Zero()
-           }
-           canAffectMesh(mm) {
-             return !mm || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(mm)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(mm)) && ((0 === this.includeOnlyWithLayerMask … [truncated]
-           }
- ... (6 more removed lines; see GitHub link above)
+           if (Dm) this.register_once({
+             distinct_id: Sx,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const mm = this.config.get_device_id(ng());
+             this.register_once({
+               distinct_id: mm,
+               $device_id: mm
+             }, ""), this.persistence.set_property(Px, lx)
+           }
+           return Rn(Cx, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), Rn(Cx, "pageshow", (() => {
+             var mm;
+             this._isPageUnloading = !1, this._isShutdown || null === (mm = this._retryQueue) || void 0 === mm || mm.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7937-L7978` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6548-L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6548-L6579) · [Before (L7937-L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7937-L7978)

```diff
-             for (const Um of this.xUm().meshes) Um._removeLightSource(this, !0);
-             this._uniformBuffer.dispose(), this.xUm().removeLight(this), super.dispose(mm, Hm)
-           }
-           getTypeID() {
-             return 0
-           }
-           getScaledIntensity() {
-             return this._photometricScale * this.intensity
-           }
-           clone(Hm) {
-             let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             const dm = mm.GetConstructorFromName(this.getTypeID(), Hm, this.xUm());
-             if (!dm) return null;
-             const xm = hm.b.Clone(dm, this);
-             return Hm && (xm.name = Hm), Um && (xm.parent = Um), xm.Mq(this.isEnabled()), this.onClonedObservable.notifyObservers(xm), xm
-           }
- ... (26 more removed lines; see GitHub link above)
+           }))) : this._extensions.push(mm)
+         }
+         _enrollFeatureFlags() {
+           var xm, Qm, am, Xm = this;
+           const Om = null !== (xm = null === (Qm = this.config.__extensionClasses) || void 0 === Qm ? void 0 : Qm.featureFlags) && void 0 !== xm ? xm : null === (am = mm.__defaultExtensionClasses) || void 0 === am ? void 0 : am.featureFlags;
+           var nm, gm, Ym;
+           if (Om)
+             if (this.featureFlags && this.featureFlags instanceof Om || (null === (nm = this._featureFlagsReloadingUnsubscribe) || void 0 === nm || nm.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Om(this)), JQ(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const mm = this.featureFlags;
+                 iQ((function*() {
+                   try {
+                     yield mm.setup(Xm._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7980` → after: `L6581-L6614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6581-L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6581-L6614) · [Before (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7980)

```diff
-               Bm.e.ParseAnimationRanges(Am, Hm, Um)
+             } else null === (gm = (Ym = this.featureFlags).initialize) || void 0 === gm || gm.call(Ym)
+         }
+         _initExtensions(xm) {
+           const Qm = performance.now(),
+             am = PX(PX({}, mm.__defaultExtensionClasses), this.config.__extensionClasses),
+             Xm = [];
+           var Om, nm, gm, Ym, cm, Km, ym, em;
+           am.exceptions && this._extensions.push(this.exceptions = null !== (Om = this.exceptions) && void 0 !== Om ? Om : new am.exceptions(this)), am.historyAutocapture && this._extensions.push(this.historyAutocapture = new am.historyAutocapture(this)), am.tracingHeaders && thi … [truncated]
+             this.scrollManager.startMeasuringScrollPosition()
+           })), am.autocapture && this._enrollExtension(this.autocapture = new am.autocapture(this), Xm), am.surveys && this._enrollExtension(this.surveys = null !== (nm = this.surveys) && void 0 !== nm ? nm : new am.surveys(this), Xm), am.logs && this._enrollExtension(this.logs = … [truncated]
+             mm.initialize && Xm.push((() => {
+               var xm;
+               null === (xm = mm.initialize) || void 0 === xm || xm.call(mm)
+             }))
+           })), Xm.push((() => {
+             if (this._pendingRemoteConfig) {
+ ... (18 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7984-L8001` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6617-L6630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6617-L6630) · [Before (L7984-L8001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L7984-L8001)

```diff
-           _onParsed(mm, Hm) {}
-           _hookArrayForExcluded(mm) {
-             var Hm = this;
-             const Um = mm.push;
-             mm.push = function() {
-               for (var dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
-               const Dm = Um.apply(mm, xm);
-               if (Hm._clusteredContainer) return Dm;
-               for (const mm of xm) mm._resyncLightSource(Hm);
-               return Dm
-             };
-             const dm = mm.splice;
-             mm.splice = (Hm, Um) => {
-               const xm = dm.call(mm, Hm, Um ?? mm.length);
-               if (this._clusteredContainer) return xm;
-               for (const mm of xm) mm._resyncLightSource(this);
- ... (2 more removed lines; see GitHub link above)
+           const Qm = Math.round(performance.now() - xm);
+           this.register_for_session({
+             [rx]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [dx]: Qm
+           }), this.config.__preview_deferred_init_extensions && In.info(`PostHog extensions initialized (${Qm}ms)`)
+         }
+         _onRemoteConfig(mm) {
+           if (!mQ || !mQ.body) return In.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(mm)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = mm), this._lastRemoteConfig = mm, this.compression = void 0, mm.ok) {
+             var xm;
+             const Qm = mm.config;
+             Qm.supportedCompression && !this.config.disable_compression && (this.compression = eQ(Qm.supportedCompression, Pv.GZipJS) ? Pv.GZipJS : eQ(Qm.supportedCompression, Pv.Base64) ? Pv.Base64 : void 0), (null === (xm = Qm.analytics) || void 0 === xm ? void 0 : xm.endpoint) … [truncated]
```

#### 333. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8003-L8042` → after: `L6632-L6701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6632-L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6632-L6701) · [Before (L8003-L8042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8003-L8042)

```diff
-           _hookArrayForIncludedOnly(mm) {
-             var Hm = this;
-             const Um = mm.push;
-             mm.push = function() {
-               for (var dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
-               const Dm = Um.apply(mm, xm);
-               return Hm._resyncMeshes(), Dm
-             };
-             const dm = mm.splice;
-             mm.splice = (Hm, Um) => {
-               const xm = dm.call(mm, Hm, Um ?? mm.length);
-               return this._resyncMeshes(), xm
-             }, this._resyncMeshes()
-           }
-           _resyncMeshes() {
-             if (!this._clusteredContainer)
- ... (24 more removed lines; see GitHub link above)
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : ix
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", mm), this._extensions.forEach((xm => {
+             var Qm;
+             return null === (Qm = xm.onRemoteConfig) || void 0 === Qm ? void 0 : Qm.call(xm, mm)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (mm) {
+             In.critical("`loaded` function failed", mm)
+           }
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == xQ ? void 0 : xQ.hostname)) {
+             const mm = xQ.hostname,
+               xm = this.config.internal_or_test_user_hostname;
+ ... (54 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8044-L8055` → after: `L6703-L6727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6703-L6727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6703-L6727) · [Before (L8044-L8055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8044-L8055)

```diff
-                 break;
-               case mm.LIGHTTYPEID_DIRECTIONALLIGHT:
-                 switch (dm) {
-                   case mm.INTENSITYMODE_ILLUMINANCE:
-                     Hm = 1;
-                     break;
-                   case mm.INTENSITYMODE_LUMINANCE: {
-                     let mm = this.radius;
-                     mm = Math.max(mm, .001);
-                     Hm = 2 * Math.PI * (1 - Math.cos(mm));
-                     break
-                   }
+               }))
+             };
+             Om(Qm, this), Om(am, this), Om(Xm, this)
+           } finally {
+             TK--
+           }
+         }
+         push(xm) {
+           if (TK > 0 && tQ(xm) && oQ(xm[0])) {
+             const Qm = mm.prototype[xm[0]];
+             JQ(Qm) && Qm.apply(this, xm.slice(1))
+           } else this._execute_array([xm])
+         }
+         get _facebookClickIdChannel() {
+           return {
+             property: dm,
+ ... (9 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8057-L8060` → after: `L6729-L6733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6729-L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6729-L6733) · [Before (L8057-L8060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8057-L8060)

```diff
-                 break;
-               case mm.LIGHTTYPEID_HEMISPHERICLIGHT:
-               case mm.LIGHTTYPEID_RECT_AREALIGHT:
-                 Hm = 1
+               })
+             },
+             unregister: () => {
+               var mm;
+               return null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.unregister(sm)
```

#### 336. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8064-L8066` → after: `L6736-L6755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6736-L6755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6736-L6755) · [Before (L8064-L8066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8064-L8066)

```diff
-           _reorderLightsInScene() {
-             const mm = this.xUm();
-             0 != this._renderPriority && (mm.requireLightSorting = !0), this.xUm().sortLightsByPriority()
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: Gm,
+             persistenceKey: fm,
+             cookieName: "_fbp",
+             pattern: EK,
+             register: (mm, xm) => {
+               var Qm;
+               return null === (Qm = this.persistence) || void 0 === Qm ? void 0 : Qm.register({
+                 [fm]: {
+                   value: mm,
+                   delivered: xm
+                 }
+               })
+             },
+ ... (4 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8068-L8069` → after: `L6757-L6926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6757-L6926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6757-L6926) · [Before (L8068-L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8068-L8069)

```diff
-           areLightTexturesReady() {
-             return !0
+         }
+         _getPersistedMetaIdentifier(mm) {
+           var xm;
+           const Qm = null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.get_property(mm.persistenceKey);
+           return oQ(Qm) && mm.pattern.test(Qm) ? {
+             value: Qm,
+             delivered: !1
+           } : AQ(Qm) && oQ(Qm.value) && mm.pattern.test(Qm.value) ? {
+             value: Qm.value,
+             delivered: !0 === Qm.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(mm, xm, Qm) {
+           return xm === (null == Qm ? void 0 : Qm.value) ? {
+             value: xm,
+             pending: !Qm.delivered
+ ... (154 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8071-L8072` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6928-L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6928-L6932) · [Before (L8071-L8072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8071-L8072)

```diff
-           _isReady() {
-             return !0
+           const km = PX(PX({}, ym.properties.$set), ym.$set);
+           if (ZQ(km) || this.setPersonPropertiesForFlags(km), !rQ(this.config.before_send)) {
+             const mm = this._runBeforeSend(ym);
+             if (!mm) return;
+             ym = mm, ym.uuid = vX(ym.uuid, ng)
```

#### 339. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8074-L8115` → after: `L6934-L6967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6934-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6934-L6967) · [Before (L8074-L8115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8074-L8115)

```diff
-         }, Hm = new WeakMap, (() => {
-           const Hm = "function" === typeof Symbol && Symbol.metadata ? Object.create(qm[Symbol.metadata] ?? null) : void 0;
-           Um = [(0, xm.k)()], bm = [(0, xm.k)()], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], lm = [(0, xm.G)()], Im = [(0, xm.G)()], Nm = [(0, xm.G)()], sm = [(0, xm.b)("_reorderLightsInScene")], pm = [(0, xm.G)("shadowEnabled")], Mm = [(0, xm.G)("excludeWithLaye … [truncated]
-             kind: "getter",
-             name: "range",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "range" in mm,
-               get: mm => mm.range
-             },
-             metadata: Hm
-           }, null, cm), (0, dm.h)(mm, null, lm, {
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

#### 340. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8117-L8450` → after: `L6969-L6975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6969-L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6969-L6975) · [Before (L8117-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8117-L8450)

```diff
-             },
-             metadata: Hm
-           }, Tm, em), (0, dm.h)(null, null, Um, {
-             kind: "field",
-             name: "diffuse",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "diffuse" in mm,
-               get: mm => mm.diffuse,
-               set: (mm, Hm) => {
-                 mm.diffuse = Hm
-               }
-             },
-             metadata: Hm
-           }, Xm, tm), (0, dm.h)(null, null, bm, {
- ... (318 more removed lines; see GitHub link above)
+             } : {});
+           if (!this.config.request_batching || Qm && !(null == Qm ? void 0 : Qm._batchKey) || (null == Qm ? void 0 : Qm.send_instantly)) {
+             var sm;
+             let mm;
+             !rm.transport && !rm.callback && ZQ(null !== (sm = this.config.request_headers) && void 0 !== sm ? sm : {}) && this._isPageUnloading && (mm = "sendBeacon"), this._send_retriable_request(rm, mm)
+           } else this._requestQueue.enqueue(rm);
+           return ym
```

#### 341. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8452-L8582` → after: `L6977-L6978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6977-L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6977-L6978) · [Before (L8452-L8582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8452-L8582)

```diff
-         return this._cachedSize
-       }
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
-       }
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
-       }
-       updateSamplingMode(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(mm, this._texture, this._texture.generateMipMaps && Hm)
-       }
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
-       }
-       dispose() {
- ... (115 more removed lines; see GitHub link above)
+         _addCaptureHook(mm) {
+           return this.on("eventCaptured", (xm => mm(xm.event, xm)))
```

#### 342. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8584-L8585` → after: `L6980-L6982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6980-L6982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6980-L6982) · [Before (L8584-L8585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8584-L8585)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+         getExtension(mm) {
+           var xm;
+           return null === (xm = this._browserClientAdapter) || void 0 === xm ? void 0 : xm.getExtension(mm)
```

#### 343. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8587-L8588` → after: `L6984-L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6984-L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6984-L6986) · [Before (L8587-L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8587-L8588)

```diff
-         set lodGenerationOffset(mm) {
-           this._texture && (this._texture._lodGenerationOffset = mm)
+         _getBrowserClientAdapter() {
+           var mm;
+           return null !== (mm = this._browserClientAdapter) && void 0 !== mm ? mm : this._browserClientAdapter = new oK(this)
```

#### 344. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8590-L8591` → after: `L6988-L6995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6988-L6995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6988-L6995) · [Before (L8590-L8591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8590-L8591)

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

#### 345. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8593-L8594` → after: `L6997-L7132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6997-L7132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6997-L7132) · [Before (L8593-L8594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8593-L8594)

```diff
-         set lodGenerationScale(mm) {
-           this._texture && (this._texture._lodGenerationScale = mm)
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

#### 346. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8596-L8597` → after: `L7134-L7136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7134-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7134-L7136) · [Before (L8596-L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8596-L8597)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         register_once(mm, xm, Qm) {
+           var am;
+           null === (am = this.persistence) || void 0 === am || am.register_once(mm, xm, Qm)
```

#### 347. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8599-L8600` → after: `L7138-L7140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7138-L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7138-L7140) · [Before (L8599-L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8599-L8600)

```diff
-         set linearSpecularLOD(mm) {
-           this._texture && (this._texture._linearSpecularLOD = mm)
+         register_for_session(mm) {
+           var xm, Qm;
+           null === (xm = this.persistence) || void 0 === xm || xm.syncCookieProperties(), this._processCookieIdentityChange(), null === (Qm = this.sessionPersistence) || void 0 === Qm || Qm.register(mm), Object.keys(mm).forEach((mm => this._sessionRegisteredPropKeys.add(mm))), th … [truncated]
```

#### 348. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8602-L8603` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7142-L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7142-L7144) · [Before (L8602-L8603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8602-L8603)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         unregister(mm) {
+           var xm;
+           null === (xm = this.persistence) || void 0 === xm || xm.unregister(mm)
```

#### 349. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8605-L8606` → after: `L7146-L7148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7146-L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7146-L7148) · [Before (L8605-L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8605-L8606)

```diff
-         set irradianceTexture(mm) {
-           this._texture && (this._texture._irradianceTexture = mm)
+         unregister_for_session(mm) {
+           var xm;
+           null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm), this._sessionRegisteredPropKeys.delete(mm), this._persistSessionRegisteredPropKeys()
```

#### 350. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8608-L8609` → after: `L7150-L7153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7150-L7153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7150-L7153) · [Before (L8608-L8609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8608-L8609)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, Pm.c)()), this._uid
+         _register_single(mm, xm) {
+           this.register({
+             [mm]: xm
+           })
```

#### 351. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8611-L8612` → after: `L7155-L7159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7155-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7155-L7159) · [Before (L8611-L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8611-L8612)

```diff
-         toString() {
-           return this.name
+         _clearSessionRegisteredProps() {
+           this._sessionRegisteredPropKeys.forEach((mm => {
+             var xm;
+             null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm)
+           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
```

#### 352. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8614-L8615` → after: `L7161-L7166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7161-L7166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7161-L7166) · [Before (L8614-L8615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8614-L8615)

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

#### 353. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8617-L8618` → after: `L7168-L7170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7168-L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7168-L7170) · [Before (L8617-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8617-L8618)

```diff
-         set onDispose(mm) {
-           this._onDisposeObserver && this.AUm.remove(this._onDisposeObserver), this._onDisposeObserver = this.AUm.add(mm)
+         getFeatureFlag(mm, xm) {
+           var Qm;
+           return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlag(mm, xm)
```

#### 354. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8620-L8621` → after: `L7172-L7174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7172-L7174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7172-L7174) · [Before (L8620-L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8620-L8621)

```diff
-         get isBlocking() {
-           return !0
+         getFeatureFlagPayload(mm) {
+           var xm;
+           return null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getFeatureFlagPayload(mm)
```

#### 355. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8623-L8624` → after: `L7176-L7178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7176-L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7176-L7178) · [Before (L8623-L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8623-L8624)

```diff
-         get loadingError() {
-           return this._loadingError
+         getFeatureFlagResult(mm, xm) {
+           var Qm;
+           return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlagResult(mm, xm)
```

#### 356. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8626-L8627` → after: `L7180-L7182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7180-L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7180-L7182) · [Before (L8626-L8627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8626-L8627)

```diff
-         get errorObject() {
-           return this._errorObject
+         getAllFeatureFlags() {
+           var mm, xm;
+           return null !== (mm = null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getAllFeatureFlags()) && void 0 !== mm ? mm : []
```

#### 357. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8629-L8631` → after: `L7184-L7186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7184-L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7184-L7186) · [Before (L8629-L8631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8629-L8631)

```diff
-         constructor(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, dm.i)(this, um), (0, dm.i)(this, Tm, void 0)), this.name = ((0, dm.i)(this, em), (0, dm.i)(this, Sm, void 0)), this.displayName = ((0, dm.i)(this, rm), (0, dm.i)(this, gm, void 0)), this.metadata = ((0, dm.i)(this, ym), (0, dm.i)(this,  … [truncated]
+         isFeatureEnabled(mm, xm) {
+           var Qm, am;
+           return null !== (Qm = null === (am = this.featureFlags) || void 0 === am ? void 0 : am.isFeatureEnabled(mm, xm)) && void 0 !== Qm ? Qm : null == xm ? void 0 : xm.defaultValue
```

#### 358. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8633-L8634` → after: `L7188-L7190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7188-L7190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7188-L7190) · [Before (L8633-L8634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8633-L8634)

```diff
-         xUm() {
-           return this._scene
+         reloadFeatureFlags() {
+           var mm;
+           null === (mm = this.featureFlags) || void 0 === mm || mm.reloadFeatureFlags()
```

#### 359. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8636-L8637` → after: `L7192-L7194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7192-L7194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7192-L7194) · [Before (L8636-L8637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8636-L8637)

```diff
-         _getEngine() {
-           return this._engine
+         updateFlags(mm, xm, Qm) {
+           var am;
+           null === (am = this.featureFlags) || void 0 === am || am.updateFlags(mm, xm, Qm)
```

#### 360. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8639-L8640` → after: `L7196-L7198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7196-L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7196-L7198) · [Before (L8639-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8639-L8640)

```diff
-         getTextureMatrix() {
-           return Dm.c.IdentityReadOnly
+         updateEarlyAccessFeatureEnrollment(mm, xm, Qm) {
+           var am;
+           null === (am = this.featureFlags) || void 0 === am || am.updateEarlyAccessFeatureEnrollment(mm, xm, Qm)
```

#### 361. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8642-L8643` → after: `L7200-L7204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7200-L7204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7200-L7204) · [Before (L8642-L8643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8642-L8643)

```diff
-         getReflectionTextureMatrix() {
-           return Dm.c.IdentityReadOnly
+         getEarlyAccessFeatures(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am;
+           return null === (am = this.featureFlags) || void 0 === am ? void 0 : am.getEarlyAccessFeatures(mm, xm, Qm)
```

#### 362. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8645-L8646` → after: `L7206-L7207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7206-L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7206-L7207) · [Before (L8645-L8646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8645-L8646)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         on(mm, xm) {
+           return this._internalEventEmitter.on(mm, xm)
```

#### 363. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8648-L8649` → after: `L7209-L7212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7209-L7212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7209-L7212) · [Before (L8648-L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8648-L8649)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         onFeatureFlags(mm) {
+           return this.featureFlags ? this.featureFlags.onFeatureFlags(mm) : (mm([], {}, {
+             errorsLoading: !0
+           }), () => {})
```

#### 364. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8651-L8653` → after: `L7214-L7218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7214-L7218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7214-L7218) · [Before (L8651-L8653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8651-L8653)

```diff
-         scale(mm) {}
-         get canRescale() {
-           return !1
+         onSurveysLoaded(mm) {
+           return this.surveys ? this.surveys.onSurveysLoaded(mm) : (mm([], {
+             isLoaded: !1,
+             error: sK
+           }), () => {})
```

#### 365. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8655-L8662` → after: `L7220-L7261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7220-L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7220-L7261) · [Before (L8655-L8662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8655-L8662)

```diff
-         _getFromCache(mm, Hm, Um, dm, xm, Am) {
-           const Dm = this._getEngine();
-           if (!Dm) return null;
-           const Bm = Dm._getUseSRGBBuffer(!!xm, Hm),
-             Pm = Dm.getLoadedTexturesCache();
-           for (let Lm = 0; Lm < Pm.length; Lm++) {
-             const Dm = Pm[Lm];
-             if ((void 0 === xm || Bm === Dm._useSRGBBuffer) && (void 0 === dm || dm === Dm.invertY) && Dm.url === mm && Dm.generateMipMaps === !Hm && (!Um || Um === Dm.samplingMode) && (void 0 === Am || Am === Dm.isCube)) return Dm.incrementReferences(), Dm
+         onSessionId(mm) {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = this.sessionManager) || void 0 === Qm ? void 0 : Qm.onSessionId(mm)) && void 0 !== xm ? xm : () => {}
+         }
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
+ ... (26 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8666-L8668` → after: `L7264-L7270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7264-L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7264-L7270) · [Before (L8666-L8668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8666-L8668)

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

#### 367. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8670-L8715` → after: `L7272-L7284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7272-L7284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7272-L7284) · [Before (L8670-L8715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8670-L8715)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const mm = this.xUm();
-           mm && mm.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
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

#### 368. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8717-L8719` → after: `L7286-L7364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7286-L7364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7286-L7364) · [Before (L8717-L8719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8717-L8719)

```diff
-             return this._texture.isCube ? Pm._readTexturePixelsSync(this._texture, Dm, Bm, mm, Hm, Um, dm, xm) : Pm._readTexturePixelsSync(this._texture, Dm, Bm, -1, Hm, Um, dm, xm)
-           } catch (Lm) {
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

#### 369. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8722-L8723` → after: `L7370-L7373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7370-L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7370-L7373) · [Before (L8722-L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8722-L8723)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+         resetGroups() {
+           this.register({
+             $groups: {}
+           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
```

#### 370. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8725-L8726` → after: `L7375-L7378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7375-L7378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7375-L7378) · [Before (L8725-L8726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8725-L8726)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         setPersonPropertiesForFlags(mm) {
+           let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Qm;
+           null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setPersonPropertiesForFlags(mm, xm)
```

#### 371. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8728-L8729` → after: `L7380-L7383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7380-L7383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7380-L7383) · [Before (L8728-L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8728-L8729)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         resetPersonPropertiesForFlags() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var xm;
+           null === (xm = this.featureFlags) || void 0 === xm || xm.resetPersonPropertiesForFlags(mm)
```

#### 372. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8731-L8740` → after: `L7385-L7388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7385-L7388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7385-L7388) · [Before (L8731-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8731-L8740)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const mm = this._scene.textures.indexOf(this);
-             if (mm >= 0 && this._scene.textures.splice(mm, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const mm = this._parentContainer.textures.indexOf(this);
-               mm > -1 && this._parentContainer.textures.splice(mm, 1), this._parentContainer = null
-             }
-           }
-           this.AUm.notifyObservers(this), this.AUm.clear(), this.metadata = null, super.dispose()
+         setGroupPropertiesForFlags(mm) {
+           let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Qm;
+           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setGroupPropertiesForFlags(mm, xm))
```

#### 373. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8742-L8746` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7390-L7392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7390-L7392) · [Before (L8742-L8746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8742-L8746)

```diff
-         serialize() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !mm) return null;
-           const Hm = bm.b.Serialize(this);
-           return bm.b.AppendSerializedAnimations(this, Hm), Hm
+         resetGroupPropertiesForFlags(mm) {
+           var xm;
+           null === (xm = this.featureFlags) || void 0 === xm || xm.resetGroupPropertiesForFlags(mm)
```

#### 374. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8748-L9019` → after: `L7394-L7431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7394-L7431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7394-L7431) · [Before (L8748-L9019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L8748-L9019)

```diff
-         static WhenAllReady(mm, Hm) {
-           let Um = mm.length;
-           if (0 !== Um)
-             for (let dm = 0; dm < mm.length; dm++) {
-               const xm = mm[dm];
-               if (xm.isReady()) 0 === --Um && Hm();
-               else {
-                 const mm = xm.onLoadObservable;
-                 mm ? mm.addOnce((() => {
-                   0 === --Um && Hm()
-                 })) : 0 === --Um && Hm()
-               }
-             } else Hm()
-         }
-         static _IsScene(mm) {
-           return "Scene" === mm.getClassName()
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

#### 375. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9021-L9032` → after: `L7433-L7439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7433-L7439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7433-L7439) · [Before (L9021-L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9021-L9032)

```diff
-           },
-           metadata: Am
-         }, BH, PH), (0, dm.h)(null, null, tm, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "invertZ" in mm,
-             get: mm => mm.invertZ,
-             set: (mm, Hm) => {
-               mm.invertZ = Hm
+             if (this.register({
+                 $last_posthog_reset: (new Date).toISOString()
+               }, 1), Qm && (Qm.distinctID && !this._inCookielessMode() && (null === (fm = this.persistence) || void 0 === fm || fm.set_property("$user_state", Qm.isIdentifiedID ? "identified" : "anonymous"), this.register({
+                 distinct_id: Qm.distinctID
+               })), null === (sm = this.featureFlags) || void 0 === sm || sm.initialize(), !rQ(cm) && !(null === (Gm = this.sessionManager) || void 0 === Gm ? void 0 : Gm.setBootstrapSessionId(cm, !0)))) {
+               const mm = PX({}, Qm);
+               delete mm.sessionID, this.config.bootstrap = mm
```

#### 376. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9034-L9045` → after: `L7441-L7497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7441-L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7441-L7497) · [Before (L9034-L9045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9034-L9045)

```diff
-           },
-           metadata: Am
-         }, LH, FH), (0, dm.h)(null, null, jm, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "lodLevelInAlpha" in mm,
-             get: mm => mm.lodLevelInAlpha,
-             set: (mm, Hm) => {
-               mm.lodLevelInAlpha = Hm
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

#### 377. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9047-L9058` → after: `L7499-L7560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7499-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7499-L7560) · [Before (L9047-L9058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9047-L9058)

```diff
-           },
-           metadata: Am
-         }, hH, bH), (0, dm.h)(null, null, zm, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "isRenderTarget" in mm,
-             get: mm => mm.isRenderTarget,
-             set: (mm, Hm) => {
-               mm.isRenderTarget = Hm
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

#### 378. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9060-L9082` → after: `L7562-L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7562-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7562-L7828) · [Before (L9060-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9060-L9082)

```diff
-           },
-           metadata: Am
-         }, aH, kH), Am && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Am
-         })
-       })(), mm.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, mm
-     })();
-     (hm = km.prototype).forceSphericalPolynomialsRecompute ?? (hm.forceSphericalPolynomialsRecompute = (0, am.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(km.prototype, "sphericalPolynomial") || Object.defineProperty(km.prototype, "sph … [truncated]
-   },
-   44079: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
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

#### 379. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9084-L9085` → after: `L7830-L8307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7830-L8307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7830-L8307) · [Before (L9084-L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9084-L9085)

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

#### 380. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9087-L9088` → after: `L8309-L8358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8309-L8358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8309-L8358) · [Before (L9087-L9088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9087-L9088)

```diff
-       set wrapV(mm) {
-         this._cachedWrapV = mm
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

#### 381. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9090-L9091` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8360-L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8360-L8364) · [Before (L9090-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9090-L9091)

```diff
-       get wrapR() {
-         return this._cachedWrapR
+       dispose() {
+         var mm, xm, Qm, am, Xm;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (mm = this._remoteConfigSubscription) || void 0 === mm || mm.dispose(), this._remoteConfigSubscription = void 0, null === (xm = this._surveyEventReceiver) || void 0  … [truncated]
+           mm.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (Xm = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Xm || Xm.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 382. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9093-L9094` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8366-L8367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8366-L8367) · [Before (L9093-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9093-L9094)

```diff
-       set wrapR(mm) {
-         this._cachedWrapR = mm
+       get _config() {
+         return this._configSource.get()
```

#### 383. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9096-L9097` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8369-L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8369-L8370) · [Before (L9096-L9097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9096-L9097)

```diff
-       get anisotropicFilteringLevel() {
-         return this._cachedAnisotropicFilteringLevel
+       initialize() {
+         this.loadIfEnabled()
```

#### 384. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9099-L9100` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8372-L8415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8372-L8415) · [Before (L9099-L9100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9099-L9100)

```diff
-       set anisotropicFilteringLevel(mm) {
-         this._cachedAnisotropicFilteringLevel = mm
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

#### 385. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9102-L9103` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8417-L8424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8417-L8424) · [Before (L9102-L9103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9102-L9103)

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

#### 386. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9105-L9106` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8426-L8433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8426-L8433) · [Before (L9105-L9106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9105-L9106)

```diff
-       set comparisonFunction(mm) {
-         this._comparisonFunction = mm
+       _handleSurveyLoadError(mm, xm) {
+         this._surveyInitializationFailed = !0, eK.error(mm, xm), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: mm
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: mm
+         })
```

#### 387. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9108-L9109` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8435-L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8435-L8440) · [Before (L9108-L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9108-L9109)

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

#### 388. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9111-L9112` → after: `L8442-L8492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8442-L8492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8442-L8492) · [Before (L9111-L9112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9111-L9112)

```diff
-       set useMipMaps(mm) {
-         this._useMipMaps = mm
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

#### 389. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9114-L9115` → after: `L8494-L8523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8494-L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8494-L8523) · [Before (L9114-L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9114-L9115)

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

#### 390. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9117-L9124` → after: `L8525-L8533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8525-L8533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8525-L8533) · [Before (L9117-L9124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9117-L9124)

```diff
-       setParameters() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
-           Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return this._cachedWrapU = mm, this._cachedWrapV = Hm, this._cachedWrapR = Um, this._cachedAnisotropicFilteringLevel = dm, this.samplingMode = xm, this._comparisonFunction = Am, this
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

#### 391. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9126-L9127` → after: `L8535-L8536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8535-L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8535-L8536) · [Before (L9126-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9126-L9127)

```diff
-       compareSampler(mm) {
-         return this._cachedWrapU === mm._cachedWrapU && this._cachedWrapV === mm._cachedWrapV && this._cachedWrapR === mm._cachedWrapR && this._cachedAnisotropicFilteringLevel === mm._cachedAnisotropicFilteringLevel && this.samplingMode === mm.samplingMode && this._comparisonFunc … [truncated]
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
```

#### 392. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9129-L9134` → after: `L8538-L8541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8538-L8541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8538-L8541) · [Before (L9129-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9129-L9134)

```diff
-     }! function(mm) {
-       mm[mm.Unknown = 0] = "Unknown", mm[mm.Url = 1] = "Url", mm[mm.Temp = 2] = "Temp", mm[mm.Raw = 3] = "Raw", mm[mm.Dynamic = 4] = "Dynamic", mm[mm.RenderTarget = 5] = "RenderTarget", mm[mm.MultiRenderTarget = 6] = "MultiRenderTarget", mm[mm.Cube = 7] = "Cube", mm[mm.CubeRaw =  … [truncated]
-     }(dm || (dm = {}));
-     class Dm extends Am {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       _isSurveyCacheStale() {
+         var mm, xm;
+         const Qm = null === (mm = null !== (xm = this._client) && void 0 !== xm ? xm : this._initialClientState) || void 0 === mm ? void 0 : mm.kv.get(Yx);
+         return dQ(Qm) && Date.now() - Qm > 3e5
```

#### 393. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9136-L9137` → after: `L8543-L8544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8543-L8544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8543-L8544) · [Before (L9136-L9137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9136-L9137)

```diff
-       set useMipMaps(mm) {
-         this._useMipMaps = mm
+       _isSurveyRefreshBackingOff() {
+         return dQ(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
```

#### 394. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9139-L9140` → after: `L8546-L8556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8546-L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8546-L8556) · [Before (L9139-L9140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9139-L9140)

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

#### 395. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9142-L9143` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8558-L8564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8558-L8564) · [Before (L9142-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9142-L9143)

```diff
-       _setUniqueId(mm) {
-         this._uniqueId = mm
+       _notifySurveyCallbacks(mm) {
+         for (const xm of this._surveyCallbacks) try {
+           if (!mm.isLoaded) return xm([], mm);
+           this.getSurveys(xm)
+         } catch (mm) {
+           eK.error("Error in survey callback", mm)
+         }
```

#### 396. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9145-L9146` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8566-L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8566-L8569) · [Before (L9145-L9146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9145-L9146)

```diff
-       JR() {
-         return this._engine
+       getActiveMatchingSurveys(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!rQ(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(mm, xm);
+         eK.warn("init was not called")
```

#### 397. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9148-L9149` → after: `L8571-L8586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8571-L8586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8571-L8586) · [Before (L9148-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9148-L9149)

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

#### 398. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9151-L9153` → after: `L8588-L8590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8588-L8590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8588-L8590) · [Before (L9151-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9151-L9153)

```diff
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       _startActiveMatchingSurveyConditions() {
+         var mm, xm, Qm;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (mm = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== mm || (this._activeMatchingSurveyConditionsUnsubscribe = null === (xm = (Qm = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 399. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9155-L9156` → after: `L8592-L8611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8592-L8611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8592-L8611) · [Before (L9155-L9156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9155-L9156)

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

#### 400. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9158-L9160` → after: `L8613-L8618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8613-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8613-L8618) · [Before (L9158-L9160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9158-L9160)

```diff
-       updateSize(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, mm, Hm, Um), this.width = mm, this.height = Hm, this.depth = Um, this.baseWidth = mm, this.baseHeight = Hm, this.baseDepth = Um, this._size = mm * Hm * Um
+       _getSurveyById(mm) {
+         let xm = null;
+         return this.getSurveys((Qm => {
+           var am;
+           xm = null !== (am = Qm.find((xm => xm.id === mm))) && void 0 !== am ? am : null
+         })), xm
```

#### 401. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9162-L9215` → after: `L8620-L8628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8620-L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8620-L8628) · [Before (L9162-L9215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9162-L9215)

```diff
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const mm = this.onRebuildCallback(this),
-             Hm = Hm => {
-               Hm._swapAndDie(this, !1), this.isReady = mm.isReady
-             };
-           return void(mm.isAsync ? mm.proxy.then(Hm) : Hm(mm.proxy))
-         }
-         let mm;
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

#### 402. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9218-L9222` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8631-L8644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8631-L8644) · [Before (L9218-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9218-L9222)

```diff
-       _swapAndDie(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(mm._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), mm._hardwareTexture = this._hardwareTexture, mm._setUniqueId(Dm._Counter++), Hm && (mm._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const Um = this._engine.getLoadedTexturesCache();
-         let dm = Um.indexOf(this); - 1 !== dm && Um.splice(dm, 1), dm = Um.indexOf(mm), -1 === dm && Um.push(mm)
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

#### 403. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9224-L9225` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8646-L8655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8646-L8655) · [Before (L9224-L9225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9224-L9225)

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

#### 404. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9227-L9323` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8657-L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8657-L8676) · [Before (L9227-L9323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9227-L9323)

```diff
-     }
-     Dm._Counter = 0
-   },
-   44206: (mm, Hm, Um) => {
-     function dm(mm) {
-       return 13 === mm || 14 === mm || 15 === mm || 16 === mm || 17 === mm || 18 === mm || 19 === mm
-     }
- 
-     function xm(mm) {
-       return 8 === mm || 9 === mm || 10 === mm || 11 === mm
-     }
- 
-     function Am(mm) {
-       return 0 === mm || 5 === mm || 7 === mm || 11 === mm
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

#### 405. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9325-L9333` → after: `L8678-L8711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8678-L8711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8678-L8711) · [Before (L9325-L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9325-L9333)

```diff
-       dispose() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.effect) {
-           const Hm = this.effect;
-           mm ? Hm.dispose() : dm.b.SetImmediate((() => {
-             Hm.JR().onEndFrameObservable.addOnce((() => {
-               Hm.dispose()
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

#### 406. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9335` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8713) · [Before (L9335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9335)

```diff
-         this.drawContext?.dispose()
+         xm.displayType !== fv ? this._surveyManager.handlePopoverSurvey(Xm, xm) : this.renderSurvey(Xm, xm.selector, xm.properties)
```

#### 407. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9337-L9363` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8715-L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8715-L8716) · [Before (L9337-L9363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9337-L9363)

```diff
-     }
-   },
-   44122: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => hm,
-       g: () => am,
-       i: () => Lm,
-       m: () => Fm
-     });
-     var dm = Um(44124),
-       xm = Um(44129),
-       Am = Um(44116),
-       Dm = Um(44114),
-       Bm = Um(44139),
-       Pm = Um(44131);
- 
- ... (11 more removed lines; see GitHub link above)
+       cancelPendingSurvey(mm) {
+         rQ(this._surveyManager) ? eK.warn("init was not called") : this._surveyManager.cancelSurvey(mm)
```

#### 408. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9365` → after: `L8718-L8722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8718-L8722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8718-L8722) · [Before (L9365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9365)

```diff
-     }
+       handlePageUnload() {
+         var mm, xm;
+         null === (mm = this._surveyManager) || void 0 === mm || null === (xm = mm.handlePageUnload) || void 0 === xm || xm.call(mm)
+       }
+     };
```

#### 409. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9367-L9394` → after: `L8724-L8737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8724-L8737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8724-L8737) · [Before (L9367-L9394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9367-L9394)

```diff
-     function hm(mm, Hm, Um, xm, Am, Dm, Pm) {
-       let Lm, Fm;
-       const hm = (0, dm.k)() ? Dm?.getHostDocument() : null;
-       Lm = "string" === typeof Hm ? Hm : "string" === typeof Hm.vertexSource ? "source:" + Hm.vertexSource : "string" === typeof Hm.vertexElement ? hm?.getElementById(Hm.vertexElement) || Hm.vertexElement : Hm.vertex || Hm, Fm = "string" === typeof Hm ? Hm : "string" === typeof H … [truncated]
-       const am = [void 0, void 0],
-         km = () => {
-           if (am[0] && am[1]) {
-             const [dm, Lm] = am;
-             (0, Bm.e)(mm), (0, Bm.k)(dm, mm, ((dm, Fm) => {
-               Pm && (Pm._vertexSourceCodeBeforeMigration = Fm), Um && (dm = Um("vertex", dm)), mm.isFragment = !0, (0, Bm.k)(Lm, mm, ((Dm, Lm) => {
-                 Pm && (Pm._fragmentSourceCodeBeforeMigration = Lm), Um && (Dm = Um("fragment", Dm));
-                 const Fm = (0, Bm.d)(dm, Dm, mm);
-                 mm = null;
-                 const hm = function(mm, Hm, Um, dm) {
-                   if (Um) {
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

#### 410. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9396-L9410` → after: `L8739-L8740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8739-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8739-L8740) · [Before (L9396-L9410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9396-L9410)

```diff
-         };
-       bm(Lm, "Vertex", "", (mm => {
-         Pm && (Pm._rawVertexSourceCode = mm), am[0] = mm, km()
-       }), Am), bm(Fm, "Fragment", "Pixel", (mm => {
-         Pm && (Pm._rawFragmentSourceCode = mm), am[1] = mm, km()
-       }), Am)
-     }
- 
-     function bm(mm, Hm, Um, xm, Dm, Bm) {
-       if ("undefined" !== typeof HTMLElement && mm instanceof HTMLElement) {
-         return void xm((0, dm.b)(mm))
-       }
-       if ("source:" === mm.substring(0, 7)) return void xm(mm.substring(7));
-       if ("base64:" === mm.substring(0, 7)) {
-         return void xm(window.atob(mm.substring(7)))
+         default:
+           return !1
```

#### 411. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9419-L9426` → after: `L8743-L8779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8743-L8779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8743-L8779) · [Before (L9419-L9426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9419-L9426)

```diff
-     const am = (mm, Hm, Um, dm) => {
-       try {
-         const Am = mm.context ? (0, xm.E)(mm.context) : null;
-         Am && (Am.disableParallelShaderCompile = mm.disableParallelCompilation);
-         const Dm = mm.existingPipelineContext || Hm(mm.shaderProcessingContext);
-         return Dm._name = mm.name, mm.name && Am && (Am.cachedPipelines[mm.name] = Dm), Um(Dm, mm.vertex, mm.fragment, !!mm.createAsRaw, "", "", mm.rebuildRebind, mm.defines, mm.transformFeedbackVaryings, "", (() => {
-           dm(Dm, (() => {
-             mm.onRenderingStateCompiled?.(Dm)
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

#### 412. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9428-L9521` → after: `L8781-L8788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8781-L8788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8781-L8788) · [Before (L9428-L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9428-L9521)

```diff
-         })), Dm
-       } catch (Am) {
-         throw Dm.c.Error("Error compiling effect"), Am
-       }
-     }
-   },
-   44105: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Pm
-     });
-     var dm = Um(44085),
-       xm = Um(44114),
-       Am = Um(44116),
-       Dm = Um(44122),
-       Bm = Um(44148);
-     class Pm {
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

#### 413. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9524-L9620` → after: `L8791-L8792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8791-L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8791-L8792) · [Before (L9524-L9620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9524-L9620)

```diff
-       }
-       _isReadyInternal() {
-         return !!this._engine.BUm || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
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
-       getAttributeLocation(mm) {
-         return this._attributes[mm]
-       }
- ... (81 more removed lines; see GitHub link above)
+         onAction(mm, xm) {
+           return this._debugEventEmitter.on(mm, xm)
```

#### 414. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9622-L9637` → after: `L8794-L8799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8794-L8799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8794-L8799) · [Before (L9622-L9637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9622-L9637)

```diff
-       }
-       _rebuildProgram(mm, Hm, Um, dm) {
-         this._isReady = !1, this._vertexSourceCodeOverride = mm, this._fragmentSourceCodeOverride = Hm, this.onError = (mm, Hm) => {
-           dm && dm(Hm)
-         }, this.onCompiled = () => {
-           const mm = this.JR().scenes;
-           if (mm)
-             for (let Hm = 0; Hm < mm.length; Hm++) mm[Hm].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(Um)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(mm) {
-         if (this._pipelineContext = mm, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let Hm = 0; Hm < this._attributesNames.length; Hm++) {
-             const mm = this._attributesNames[Hm];
-             this._attributeLocationByName[mm] = this._attributes[Hm]
+         _checkStepUrl(mm, xm) {
+           if (null == xm ? void 0 : xm.url) {
+             var Qm;
+             const am = null == mm || null === (Qm = mm.properties) || void 0 === Qm ? void 0 : Qm.$current_url;
+             if (!am || "string" != typeof am) return !1;
+             if (!Ty(am, xm.url, xm.url_matching || "contains")) return !1
```

#### 415. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9639-L9668` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8801) · [Before (L9639-L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9639-L9668)

```diff
-         this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Pm.AutomaticallyC … [truncated]
-       }
-       _prepareEffect() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Hm = this._pipelineContext;
-         this._isReady = !1;
-         try {
-           const Um = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
-             dm = Um ? null : this.defines,
-             xm = Um ? this._vertexSourceCodeOverride : this._vertexSourceCode,
-             Am = Um ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
-             Bm = this._engine;
-           this._pipelineContext = (0, Dm.g)({
-             existingPipelineContext: mm ? Hm : null,
-             vertex: xm,
-             fragment: Am,
- ... (14 more removed lines; see GitHub link above)
+           return !0
```

#### 416. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9670-L9680` → after: `L8803-L8804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8803-L8804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8803-L8804) · [Before (L9670-L9680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9670-L9680)

```diff
-       }
-       _getShaderCodeAndErrorLine(mm, Hm, Um) {
-         const dm = Um ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let xm = null;
-         if (Hm && mm) {
-           const Am = Hm.match(dm);
-           if (Am && 2 === Am.length) {
-             const Hm = parseInt(Am[1]),
-               dm = mm.split("\n", -1);
-             dm.length >= Hm && (xm = `Offending line [${Hm}] in ${Um?"fragment":"vertex"} code: ${dm[Hm-1]}`)
-           }
+         _checkStepElement(mm, xm) {
+           return !!this._checkStepHref(mm, xm) && !!this._checkStepText(mm, xm) && !!this._checkStepSelector(mm, xm)
```

#### 417. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9682-L9718` → after: `L8806-L8841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8806-L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8806-L8841) · [Before (L9682-L9718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9682-L9718)

```diff
-         return [mm, xm]
-       }
-       _processCompilationErrors(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof mm?.stack ? mm.stack : mm?.message ?? String(mm);
-         const Um = this._attributesNames,
-           dm = this._fallbacks;
-         if (xm.c.Error("Unable to compile effect:"), xm.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), xm.c.Error(`Attributes: ${Um.join(" ")}`), xm.c.Error("Defines:\n" + this.defines), Pm.LogShaderCodeOnCompilationError) {
-           let mm, Hm = null,
-             Um = null;
-           this._pipelineContext?._getVertexShaderCode() && ([mm, Hm] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), mm && (xm.c.Error("Vertex code:"), xm.c.Error(mm))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
-         }
-         xm.c.Error("Error: " + this._compilationError);
-         const Am = () => {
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

#### 418. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9720-L9721` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8843) · [Before (L9720-L9721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9720-L9721)

```diff
-           let xm = 0;
-           for (const mm of this._samplerList) this._samplers[mm] = xm, xm += 1
+           return !1
```

#### 419. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9723-L9859` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8845-L8847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8845-L8847) · [Before (L9723-L9859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9723-L9859)

```diff
-         this._engine.setTextureArray(this._samplers[mm], this._uniforms[mm], Hm, mm)
-       }
-       bindUniformBuffer(mm, Hm) {
-         const Um = this._uniformBuffersNames[Hm];
-         void 0 === Um || Pm._BaseCache[Um] === mm && this._engine._features.useUBOBindingCache || (Pm._BaseCache[Um] = mm, this._engine.bindUniformBufferBase(mm, Um, Hm))
-       }
-       bindUniformBlock(mm, Hm) {
-         this._engine.bindUniformBlock(this._pipelineContext, mm, Hm)
-       }
-       setInt(mm, Hm) {
-         return this._pipelineContext.setInt(mm, Hm), this
-       }
-       setInt2(mm, Hm, Um) {
-         return this._pipelineContext.setInt2(mm, Hm, Um), this
-       }
-       setInt3(mm, Hm, Um, dm) {
- ... (121 more removed lines; see GitHub link above)
+         _getElementsList(mm) {
+           var xm;
+           return null == (null == mm || null === (xm = mm.properties) || void 0 === xm ? void 0 : xm.$elements) ? [] : null == mm ? void 0 : mm.properties.$elements
```

#### 420. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9861-L9915` → after: `L8849-L8856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8849-L8856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8849-L8856) · [Before (L9861-L9915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9861-L9915)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Dm.m)(this._pipelineContext), this._engine._r … [truncated]
-       }
-       static RegisterShader(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         Hm && (Am.e.GetShadersStore(dm)[`${mm}PixelShader`] = Hm), Um && (Am.e.GetShadersStore(dm)[`${mm}VertexShader`] = Um)
-       }
-       static ResetCache() {
-         Pm._BaseCache = {}
-       }
-     }
-     Pm.LogShaderCodeOnCompilationError = !0, Pm.PersistentMode = !1, Pm.AutomaticallyClearCodeCache = !1, Pm._UniqueIdSeed = 0, Pm._BaseCache = {}, Pm.ShadersStore = Am.e.ShadersStore, Pm.IncludesShadersStore = Am.e.IncludesShadersStore
-   },
-   44547: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => dm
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

#### 421. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9917-L9993` → after: `L8858-L8969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8858-L8969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8858-L8969) · [Before (L9917-L9993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9917-L9993)

```diff
-         return mm
-       }
-     }
-   },
-   44394: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Fm,
-       e: () => Qm,
-       f: () => Km
-     });
-     var dm = Um(44105),
-       xm = Um(44226),
-       Am = Um(44250),
-       Dm = Um(44362);
-     const Bm = new xm.c,
-       Pm = new xm.c,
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

#### 422. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9995-L10137` → after: `L8971-L8985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8971-L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8971-L8985) · [Before (L9995-L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L9995-L10137)

```diff
-           return Hm
-       }
-     }
-     const Nm = Dm.d,
-       sm = dm.b,
-       pm = Nm.prototype._updateMatrixForUniform,
-       Mm = dm.b.prototype.setMatrix;
- 
-     function Km() {
-       dm.b.prototype.setMatrix = Mm, sm._setMatrixOverride = void 0, Nm.prototype._updateMatrixForUniform = pm, Nm.prototype._updateMatrixForUniformOverride = void 0
-     }
- 
-     function Qm() {
-       sm.prototype._setMatrixOverride = Mm, sm.prototype.setMatrix = function(mm, Hm) {
-         return this._setMatrixOverride(mm, Im(mm, Hm)), this
-       }, Nm.prototype._updateMatrixForUniformOverride = pm, Nm.prototype._updateMatrixForUniform = function(mm, Hm) {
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

#### 423. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10139-L10140` → after: `L8987-L8988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8987-L8988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8987-L8988) · [Before (L10139-L10140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10139-L10140)

```diff
-         get globalHue() {
-           return this._globalHue
+         onAction(mm) {
+           this._actionToItems.has(mm) && this._activateItems(this._actionToItems.get(mm) || [])
```

#### 424. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10142-L10143` → after: `L8990-L9018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8990-L9018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L8990-L9018) · [Before (L10142-L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10142-L10143)

```diff
-         set globalHue(mm) {
-           this._globalHue = mm, this._dirty = !0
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

#### 425. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10145-L10146` → after: `L9020-L9032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9020-L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9020-L9032) · [Before (L10145-L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10145-L10146)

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

#### 426. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10148-L10149` → after: `L9034-L9040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9034-L9040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9034-L9040) · [Before (L10148-L10149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10148-L10149)

```diff
-         set globalDensity(mm) {
-           this._globalDensity = mm, this._dirty = !0
+         _clearActivationTimestamps(mm) {
+           if (!this._getActivationTimestampsKey()) return;
+           const xm = this._getRawActivationTimestamps(),
+             Qm = {};
+           let am = !1;
+           for (const [Xm, Om] of Object.entries(xm)) mm.includes(Xm) ? am = !0 : Qm[Xm] = Om;
+           am && (ZQ(Qm) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Qm))
```

#### 427. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10151-L10152` → after: `L9042-L9043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9042-L9043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9042-L9043) · [Before (L10151-L10152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10151-L10152)

```diff
-         get globalSaturation() {
-           return this._globalSaturation
+         _clearAllActivationTimestamps() {
+           this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
```

#### 428. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10154-L10155` → after: `L9045-L9048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9045-L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9045-L9048) · [Before (L10154-L10155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10154-L10155)

```diff
-         set globalSaturation(mm) {
-           this._globalSaturation = mm, this._dirty = !0
+         getActivationTimestamp(mm) {
+           if (!this._getPersistedActivatedIds().includes(mm)) return;
+           const xm = this._getRawActivationTimestamps()[mm];
+           return dQ(xm) ? xm : void 0
```

#### 429. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10157-L10158` → after: `L9050-L9078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9050-L9078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9050-L9078) · [Before (L10157-L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10157-L10158)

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

#### 430. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10160-L10161` → after: `L9080-L9081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9080-L9081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9080-L9081) · [Before (L10160-L10161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10160-L10161)

```diff
-         set globalExposure(mm) {
-           this._globalExposure = mm, this._dirty = !0
+         getActivatedIds() {
+           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((mm => !this._isItemPermanentlyIneligible(mm)))
```

#### 431. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10163-L10164` → after: `L9083-L9085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9083-L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9083-L9085) · [Before (L10163-L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10163-L10164)

```diff
-         get highlightsHue() {
-           return this._highlightsHue
+         dispose() {
+           var mm, xm, Qm;
+           null === (mm = this._sessionIdUnsubscribe) || void 0 === mm || mm.call(this), this._sessionIdUnsubscribe = void 0, null === (xm = this._captureHookUnsubscribe) || void 0 === xm || xm.call(this), this._captureHookUnsubscribe = void 0, null === (Qm = this._actionMatcher)  … [truncated]
```

#### 432. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10166-L10167` → after: `L9087-L9088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9087-L9088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9087-L9088) · [Before (L10166-L10167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10166-L10167)

```diff
-         set highlightsHue(mm) {
-           this._highlightsHue = mm, this._dirty = !0
+         reset() {
+           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
```

#### 433. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10169-L10170` → after: `L9090-L9091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9090-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9090-L9091) · [Before (L10169-L10170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10169-L10170)

```diff
-         get highlightsDensity() {
-           return this._highlightsDensity
+         getEventToItemsMap() {
+           return this._eventToItems
```

#### 434. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10172-L10173` → after: `L9093-L9094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9093-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9093-L9094) · [Before (L10172-L10173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10172-L10173)

```diff
-         set highlightsDensity(mm) {
-           this._highlightsDensity = mm, this._dirty = !0
+         _getActionMatcher() {
+           return this._actionMatcher
```

#### 435. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10175-L10176` → after: `L9096-L9099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9096-L9099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9096-L9099) · [Before (L10175-L10176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10175-L10176)

```diff
-         get highlightsSaturation() {
-           return this._highlightsSaturation
+       },
+       sy = class extends dy {
+         constructor(mm, xm) {
+           super(mm, xm)
```

#### 436. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10178-L10179` → after: `L9101-L9102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9101-L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9101-L9102) · [Before (L10178-L10179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10178-L10179)

```diff
-         set highlightsSaturation(mm) {
-           this._highlightsSaturation = mm, this._dirty = !0
+         _getActivatedKey() {
+           return vx
```

#### 437. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10181-L10182` → after: `L9104-L9105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9104-L9105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9104-L9105) · [Before (L10181-L10182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10181-L10182)

```diff
-         get highlightsExposure() {
-           return this._highlightsExposure
+         _getActivatedSessionKey() {
+           return cx
```

#### 438. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10184-L10185` → after: `L9107-L9108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9107-L9108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9107-L9108) · [Before (L10184-L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10184-L10185)

```diff
-         set highlightsExposure(mm) {
-           this._highlightsExposure = mm, this._dirty = !0
+         _getActivationTimestampsKey() {
+           return Kx
```

#### 439. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10187-L10188` → after: `L9110-L9114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9110-L9114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9110-L9114) · [Before (L10187-L10188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10187-L10188)

```diff
-         get midtonesHue() {
-           return this._midtonesHue
+         _writeActivationTimestamps(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated_timestamps: mm
+           })
```

#### 440. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10190-L10191` → after: `L9116-L9118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9116-L9118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9116-L9118) · [Before (L10190-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10190-L10191)

```diff
-         set midtonesHue(mm) {
-           this._midtonesHue = mm, this._dirty = !0
+         _clearActivationTimestampsStore() {
+           var mm;
+           null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_timestamps")
```

#### 441. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10193-L10194` → after: `L9120-L9127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9120-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9120-L9127) · [Before (L10193-L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10193-L10194)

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

#### 442. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10196-L10197` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9129-L9130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9129-L9130) · [Before (L10196-L10197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10196-L10197)

```diff
-         set midtonesDensity(mm) {
-           this._midtonesDensity = mm, this._dirty = !0
+         _getShownEventName() {
+           return ov
```

#### 443. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10199-L10200` → after: `L9132-L9134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9132-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9132-L9134) · [Before (L10199-L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10199-L10200)

```diff
-         get midtonesSaturation() {
-           return this._midtonesSaturation
+         _getItems(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || xm.getSurveys(mm)
```

#### 444. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10202-L10203` → after: `L9136-L9138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9136-L9138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9136-L9138) · [Before (L10202-L10203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10202-L10203)

```diff
-         set midtonesSaturation(mm) {
-           this._midtonesSaturation = mm, this._dirty = !0
+         _cancelPendingItem(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || xm.cancelPendingSurvey(mm)
```

#### 445. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10205-L10206` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9140-L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9140-L9141) · [Before (L10205-L10206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10205-L10206)

```diff
-         get midtonesExposure() {
-           return this._midtonesExposure
+         _getLogger() {
+           return eK
```

#### 446. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10208-L10209` → after: `L9143-L9147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9143-L9147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9143-L9147) · [Before (L10208-L10209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10208-L10209)

```diff
-         set midtonesExposure(mm) {
-           this._midtonesExposure = mm, this._dirty = !0
+         _setActivatedItems(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated: mm
+           })
```

#### 447. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10211-L10212` → after: `L9149-L9153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9149-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9149-L9153) · [Before (L10211-L10212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10211-L10212)

```diff
-         get shadowsHue() {
-           return this._shadowsHue
+         _setActivatedSession(mm) {
+           var xm;
+           null === (xm = this._instance) || void 0 === xm || null === (xm = xm.persistence) || void 0 === xm || xm.register({
+             $surveys_activated_session: mm
+           })
```

#### 448. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10214-L10215` → after: `L9155-L9157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9155-L9157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9155-L9157) · [Before (L10214-L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10214-L10215)

```diff
-         set shadowsHue(mm) {
-           this._shadowsHue = mm, this._dirty = !0
+         _clearActivatedSession() {
+           var mm;
+           null === (mm = this._instance) || void 0 === mm || null === (mm = mm.persistence) || void 0 === mm || mm.unregister("$surveys_activated_session")
```

#### 449. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10217-L10218` → after: `L9159-L9160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9159-L9160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9159-L9160) · [Before (L10217-L10218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10217-L10218)

```diff
-         get shadowsDensity() {
-           return this._shadowsDensity
+         _isItemPermanentlyIneligible() {
+           return !1
```

#### 450. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10220-L10221` → after: `L9162-L9171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9162-L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9162-L9171) · [Before (L10220-L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10220-L10221)

```diff
-         set shadowsDensity(mm) {
-           this._shadowsDensity = mm, this._dirty = !0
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

#### 451. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10223-L10224` → after: `L9173-L9174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9173-L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9173-L9174) · [Before (L10223-L10224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10223-L10224)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         getSurveys() {
+           return this.getActivatedIds()
```

#### 452. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10226-L10227` → after: `L9176-L9177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9176-L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9176-L9177) · [Before (L10226-L10227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10226-L10227)

```diff
-         set shadowsSaturation(mm) {
-           this._shadowsSaturation = mm, this._dirty = !0
+         getEventToSurveys() {
+           return this.getEventToItemsMap()
```

#### 453. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10229-L10230` → after: `L9179-L9182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9179-L9182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9179-L9182) · [Before (L10229-L10230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10229-L10230)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+       },
+       Gy = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 454. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10232-L10233` → after: `L9184-L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9184-L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9184-L9192) · [Before (L10232-L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10232-L10233)

```diff
-         set shadowsExposure(mm) {
-           this._shadowsExposure = mm, this._dirty = !0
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

#### 455. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10235-L10236` → after: `L9194-L9197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9194-L9197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9194-L9197) · [Before (L10235-L10236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10235-L10236)

```diff
-         getClassName() {
-           return "ColorCurves"
+         set(mm, xm) {
+           this._instance.register("string" == typeof mm ? {
+             [mm]: xm
+           } : mm)
```

#### 456. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10238-L10239` → after: `L9199-L9200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9199-L9200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9199-L9200) · [Before (L10238-L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10238-L10239)

```diff
-         _getColorGradingDataToRef(Hm, Um, dm, xm, Am) {
-           null != Hm && (Hm = mm._Clamp(Hm, 0, 360), Um = mm._Clamp(Um, -100, 100), dm = mm._Clamp(dm, -100, 100), xm = mm._Clamp(xm, -100, 100), Um = mm._ApplyColorGradingSliderNonlinear(Um), Um *= .5, xm = mm._ApplyColorGradingSliderNonlinear(xm), Um < 0 && (Um *= -1, Hm = (Hm  … [truncated]
+         remove(mm) {
+           "string" != typeof mm ? mm.forEach((mm => this._instance.unregister(mm))) : this._instance.unregister(mm)
```

#### 457. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10241-L10244` → after: `L9202-L9205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9202-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9202-L9205) · [Before (L10241-L10244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10241-L10244)

```diff
-         static _ApplyColorGradingSliderNonlinear(mm) {
-           mm /= 100;
-           let Hm = Math.abs(mm);
-           return Hm = Math.pow(Hm, 2), mm < 0 && (Hm *= -1), Hm *= 100, Hm
+       },
+       fy = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 458. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10246-L10276` → after: `L9207-L9213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9207-L9213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9207-L9213) · [Before (L10246-L10276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10246-L10276)

```diff
-         static _FromHSBToRef(Hm, Um, dm, xm) {
-           let Am = mm._Clamp(Hm, 0, 360);
-           const Dm = mm._Clamp(Um / 100, 0, 1),
-             Bm = mm._Clamp(dm / 100, 0, 1);
-           if (0 === Dm) xm.r = Bm, xm.g = Bm, xm.b = Bm;
-           else {
-             Am /= 60;
-             const mm = Math.floor(Am),
-               Hm = Am - mm,
-               Um = Bm * (1 - Dm),
-               dm = Bm * (1 - Dm * Hm),
-               Pm = Bm * (1 - Dm * (1 - Hm));
-             switch (mm) {
-               case 0:
-                 xm.r = Bm, xm.g = Pm, xm.b = Um;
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

#### 459. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10280-L10281` → after: `L9216-L9217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9216-L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9216-L9217) · [Before (L10280-L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10280-L10281)

```diff
-         static _Clamp(mm, Hm, Um) {
-           return Math.min(Math.max(mm, Hm), Um)
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
```

#### 460. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10283-L10346` → after: `L9219-L9629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9219-L9629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9219-L9629) · [Before (L10283-L10346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10283-L10346)

```diff
-         clone() {
-           return Mm.b.Clone((() => new mm), this)
-         }
-         serialize() {
-           return Mm.b.Serialize(this)
-         }
-         _bind(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
-         }
-       }, (() => {
-         const Dm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Am = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
-           kind: "field",
- ... (48 more removed lines; see GitHub link above)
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

#### 461. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10348-L10359` → after: `L9631-L9645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9631-L9645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9631-L9645) · [Before (L10348-L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10348-L10359)

```diff
-           metadata: Dm
-         }, qm, cm), (0, dm.h)(null, null, Pm, {
-           kind: "field",
-           name: "_highlightsHue",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_highlightsHue" in mm,
-             get: mm => mm._highlightsHue,
-             set: (mm, Hm) => {
-               mm._highlightsHue = Hm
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

#### 462. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10361-L10371` → after: `L9647-L9669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9647-L9669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9647-L9669) · [Before (L10361-L10371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10361-L10371)

```diff
-           metadata: Dm
-         }, Xm, tm), (0, dm.h)(null, null, Lm, {
-           kind: "field",
-           name: "_highlightsDensity",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_highlightsDensity" in mm,
-             get: mm => mm._highlightsDensity,
-             set: (mm, Hm) => {
-               mm._highlightsDensity = Hm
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

#### 463. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10373-L10478` → after: `L9671-L9681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9671-L9681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9671-L9681) · [Before (L10373-L10478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10373-L10478)

```diff
-           },
-           metadata: Dm
-         }, jm, Zm), (0, dm.h)(null, null, Fm, {
-           kind: "field",
-           name: "_highlightsSaturation",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_highlightsSaturation" in mm,
-             get: mm => mm._highlightsSaturation,
-             set: (mm, Hm) => {
-               mm._highlightsSaturation = Hm
-             }
-           },
-           metadata: Dm
-         }, Cm, nm), (0, dm.h)(null, null, hm, {
- ... (90 more removed lines; see GitHub link above)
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

#### 464. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10480-L10610` → after: `L9683-L9797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9683-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9683-L9797) · [Before (L10480-L10610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10480-L10610)

```diff
-         let Hm, Um, Lm, am, km, Rm, Im, Km, jm, Zm, Cm, nm, om, zm, Jm, um, Tm, em, Sm, rm, gm, ym, Em, Vm, Wm, Om, fm, Gm, wm = [],
-           Ym = [],
-           im = [],
-           mH = [],
-           HH = [],
-           UH = [],
-           dH = [],
-           xH = [],
-           AH = [],
-           DH = [],
-           BH = [],
-           PH = [],
-           LH = [],
-           FH = [],
-           hH = [],
-           bH = [],
- ... (115 more removed lines; see GitHub link above)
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

#### 465. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10612-L10617` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9799-L9802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9799-L9802) · [Before (L10612-L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10612-L10617)

```diff
-           _getWhiteBalanceMatrix() {
-             return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBala … [truncated]
-               const Um = lm(bm(mm, Hm), pm),
-                 dm = Nm.multiply(Um).multiply(sm);
-               return Pm.c.GetAsMatrix3x3(dm)
-             }(this._temperature, this._tint)), this._whiteBalanceMatrix
+           try {
+             xm(gm)
+           } catch (mm) {
+             Qm._logger.error("Remote config feature flag callback failed", mm)
```

#### 466. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10619-L10620` → after: `L9804-L9867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9804-L9867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9804-L9867) · [Before (L10619-L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10619-L10620)

```diff
-           get vignetteCentreY() {
-             return this.vignetteCenterY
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

#### 467. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10622-L10623` → after: `L9869-L9948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9869-L9948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9869-L9948) · [Before (L10622-L10623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10622-L10623)

```diff
-           set vignetteCentreY(mm) {
-             this.vignetteCenterY = mm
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

#### 468. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10625-L10626` → after: `L9950-L9969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9950-L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9950-L9969) · [Before (L10625-L10626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10625-L10626)

```diff
-           get vignetteCentreX() {
-             return this.vignetteCenterX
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

#### 469. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10628-L10629` → after: `L9971-L10029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9971-L10029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9971-L10029) · [Before (L10628-L10629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10628-L10629)

```diff
-           set vignetteCentreX(mm) {
-             this.vignetteCenterX = mm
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

#### 470. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10631-L10632` → after: `L10031-L10034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10031-L10034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L10031-L10034) · [Before (L10631-L10632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10631-L10632)

```diff
-           get vignetteBlendMode() {
-             return this._vignetteBlendMode
+           try {
+             mm(Om)
+           } catch (mm) {
+             Qm._logger.error("Early access feature callback failed", mm)
```
