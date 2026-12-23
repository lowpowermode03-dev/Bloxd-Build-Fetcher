# Changed — Bundle Modifications Report (Part 133 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `133 / 199` (**275** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 132](part-132.md) · [Part 134 →](part-134.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (137 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 64. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31396-L31420` → after: `L1228-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1228-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1228-L1237) · [Before (L31396-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31396-L31420)

```diff
-       _renderFrame(kk, mk) {
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Uk.e.xGk = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCame … [truncated]
-           for (const Gk of this.activeCameras) this._checkCameraRenderTarget(Gk);
-         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
-         for (let Gk = 0, Qk = this._beforeCameraUpdateStage; Gk < Qk.length; Gk++) {
-           Qk[Gk].action()
-         }
-         if (kk)
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Gk = 0; Gk < this.activeCameras.length; Gk++) {
-               const kk = this.activeCameras[Gk];
-               if (kk.update(), 0 !== kk.cameraRigMode)
-                 for (let mk = 0; mk < kk._rigCameras.length; mk++) kk._rigCameras[mk].update()
-             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
-               for (let Gk = 0; Gk < this.activeCamera._rigCameras.length; Gk++) this.activeCamera._rigCameras[Gk].update();
-         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(kk, mk);
- ... (9 more removed lines; see GitHub link above)
+       if (null === VV || "object" !== typeof VV) return VV;
+       const iV = function(VV, GV) {
+           const FV = VV.attributes,
+             kV = PG(VV),
+             iV = null !== kV && void 0 === (null === FV || void 0 === FV ? void 0 : FV._cssText) ? GV.sheets.get(kV) : void 0;
+           return void 0 === iV ? VV : {
+             ...VV,
+             attributes: {
+               ...FV,
+               _cssText: iV
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31424-L31450` → after: `L1240-L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1240-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1240-L1250) · [Before (L31424-L31450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31424-L31450)

```diff
-           this._engine.currentRenderPassId = kk?.renderPassId ?? 0, this.activeCamera = kk, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let mk = 0, Gk = this._beforeClearStage; mk < Gk.length; mk++) {
-             Gk[mk].action()
-           }
-           this._clearFrameBuffer(this.activeCamera);
-           for (let mk = 0, Gk = this._gatherRenderTargetsStage; mk < Gk.length; mk++) {
-             Gk[mk].action(this._renderTargets)
-           }
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let mk = 0; mk < this.activeCameras.length; mk++) this._processSubCameras(this.activeCameras[mk], mk > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
-           }
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
- ... (11 more removed lines; see GitHub link above)
+         }(VV, FV),
+         {
+           id: lV
+         } = iV,
+         fV = "number" === typeof lV && FV.styleTextIds.has(lV);
+       let KV = null;
+       for (const [yV, IV] of Object.entries(iV)) {
+         const VV = nG(IV, SG.has(yV) || fV && ("textContent" === yV || "value" === yV), FV);
+         VV !== IV && (KV ??= {
+           ...iV
+         }, KV[yV] = VV)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31452-L31453` → after: `L1252-L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1252-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1252-L1284) · [Before (L31452-L31453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31452-L31453)

```diff
-       freezeMaterials() {
-         for (let kk = 0; kk < this.materials.length; kk++) this.materials[kk].freeze()
+       return null !== (kV = KV) && void 0 !== kV ? kV : iV
+     }
+     const xG = "brv-styles",
+       sG = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       NG = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class zG {
+       static create(VV, GV, FV, kV, iV, lV, fV, KV) {
+         if (!GV.some((VV => VV.type === UV.e.FullSnapshot))) return null;
+         const yV = function(VV, GV) {
+           const FV = {
+             sheets: HG(VV),
+             styleTextIds: UG(VV),
+             pointer: GV
+           };
+           return VV.map((VV => {
+             if (VV.type !== UV.e.FullSnapshot && VV.type !== UV.e.IncrementalSnapshot) return VV;
+ ... (17 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31455-L31456` → after: `L1286-L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1286-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1286-L1309) · [Before (L31455-L31456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31455-L31456)

```diff
-       unfreezeMaterials() {
-         for (let kk = 0; kk < this.materials.length; kk++) this.materials[kk].unfreeze()
+       constructor(VV, GV, FV, kV, iV, lV) {
+         var fV, KV, yV, IV;
+         this.domClock = FV, this.canvasSelectors = kV, this.videoLayer = iV, this.replayer = void 0, this.pausedAnimations = new LG, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (fV = n … [truncated]
+           root: VV,
+           speed: 1,
+           skipInactive: !1,
+           mouseTail: !1,
+           showWarning: !1,
+           triggerFocus: !1,
+           pauseAnimation: !0,
+           plugins: [this.pausedAnimations.plugin],
+           insertStyleRules: sG
+         }), this.replayer.on("resize", (VV => {
+           const {
+             width: GV,
+             height: FV
+ ... (8 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31458-L31493` → after: `L1311-L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1311-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1311-L1313) · [Before (L31458-L31493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31458-L31493)

```diff
-       dispose() {
-         if (this.gGk) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const kk of this._activeAnimatables) kk.onAnimationEndObservable.clear(), kk.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const kk = this._activeRequests.slice();
-         for (const ck of kk) ck.abort();
-         this._activeRequests.length = 0;
-         try {
-           this.ZGk.notifyObservers(this)
-         } catch (hk) {
-           GG.c.Error("An error occurred while calling onDisposeObservable!", hk)
-         }
-         this.detachControl();
- ... (20 more removed lines; see GitHub link above)
+       sync(VV, GV) {
+         const FV = this.domOffsetAt(VV);
+         GV ? this.replayer.play(FV) : this.replayer.pause(FV), this.lastDomCheckMs = performance.now()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31495-L31499` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1315-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1315-L1316) · [Before (L31495-L31499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31495-L31499)

```diff
-       _disposeList(kk, mk) {
-         const Gk = kk.slice(0);
-         mk = mk ?? (kk => kk.dispose());
-         for (const Qk of Gk) mk(Qk);
-         kk.length = 0
+       update(VV, GV, FV) {
+         FV - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = FV, this.placeVideoOverCanvas()), GV && FV - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = FV, this.checkDrift(VV))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31501-L31502` → after: `L1318-L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1318-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1318-L1321) · [Before (L31501-L31502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31501-L31502)

```diff
-       get gGk() {
-         return this._isDisposed
+       setSpeed(VV) {
+         this.replayer.setConfig({
+           speed: VV
+         })
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31504-L31508` → after: `L1323-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1323-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1323-L1324) · [Before (L31504-L31508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31504-L31508)

```diff
-       clearCachedVertexData() {
-         for (let kk = 0; kk < this.meshes.length; kk++) {
-           const mk = this.meshes[kk].geometry;
-           mk && mk.clearCachedData()
-         }
+       invalidateCanvasRect() {
+         this.lastCanvasRectMs = -1 / 0
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31510-L31513` → after: `L1326-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1326-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1326-L1327) · [Before (L31510-L31513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31510-L31513)

```diff
-       cleanCachedTextureBuffer() {
-         for (const kk of this.textures) {
-           kk._buffer && (kk._buffer = null)
-         }
+       destroy() {
+         this.replayer.destroy()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31515-L31533` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1329-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1329-L1330) · [Before (L31515-L31533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31515-L31533)

```diff
-       getWorldExtends(kk) {
-         const mk = new Zk.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           Gk = new Zk.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         kk = kk || (() => !0);
-         const Qk = this.meshes.filter(kk);
-         for (const hk of Qk) {
-           if (hk.computeWorldMatrix(!0), !hk.nGk || 0 === hk.nGk.length || hk.infiniteDistance) continue;
-           const kk = hk.getBoundingInfo(),
-             Qk = kk.boundingBox.minimumWorld,
-             ck = kk.boundingBox.maximumWorld;
-           Zk.m.CheckExtends(Qk, mk, Gk), Zk.m.CheckExtends(ck, mk, Gk)
-         }
-         return mk.x === Number.MAX_VALUE ? {
-           min: Zk.m.Zero(),
-           max: Zk.m.Zero()
-         } : {
- ... (3 more removed lines; see GitHub link above)
+       domOffsetAt(VV) {
+         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(VV)) - this.firstDomMs)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31535-L31536` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1332-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1332-L1334) · [Before (L31535-L31536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31535-L31536)

```diff
-       createPickingRay(kk, mk, Gk, Qk) {
-         throw (0, Ck.k)("Ray")
+       checkDrift(VV) {
+         const GV = this.domOffsetAt(VV);
+         GV >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - GV) > 400 && this.replayer.play(GV)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31538-L31539` → after: `L1336-L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1336-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1336-L1346) · [Before (L31538-L31539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31538-L31539)

```diff
-       createPickingRayToRef(kk, mk, Gk, Qk, hk) {
-         throw (0, Ck.k)("Ray")
+       placeVideoOverCanvas() {
+         const VV = this.replayer.iframe.contentDocument,
+           GV = null === VV ? null : function(VV, GV) {
+             for (const FV of GV) {
+               const GV = VV.querySelector(FV);
+               if (null !== GV) return GV
+             }
+             return null
+           }(VV, this.canvasSelectors),
+           FV = this.videoLayer.element;
+         null !== GV ? (FV.previousSibling !== GV && GV.after(FV), FV.style.display = "", FV.style.left = `${GV.offsetLeft}px`, FV.style.top = `${GV.offsetTop}px`, FV.style.width = `${GV.offsetWidth}px`, FV.style.height = `${GV.offsetHeight}px`) : FV.style.display = "none"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31541-L31542` → after: `L1348-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1348-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1348-L1357) · [Before (L31541-L31542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31541-L31542)

```diff
-       createPickingRayInCameraSpace(kk, mk, Gk) {
-         throw (0, Ck.k)("Ray")
+     }
+     const bG = {
+       width: 1280,
+       height: 720
+     };
+     class hG {
+       constructor(VV, GV) {
+         this.root = VV, this.onViewportChanged = GV, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", VV.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(VV)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31544-L31545` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1359-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1359-L1361) · [Before (L31544-L31545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31544-L31545)

```diff
-       createPickingRayInCameraSpaceToRef(kk, mk, Gk, Qk) {
-         throw (0, Ck.k)("Ray")
+       setViewport(VV) {
+         var GV;
+         null === VV || VV.width <= 0 || VV.height <= 0 || VV.width === (null === (GV = this.viewport) || void 0 === GV ? void 0 : GV.width) && VV.height === this.viewport.height || (this.viewport = VV, this.element.style.width = `${VV.width}px`, this.element.style.height = `${VV. … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31547-L31549` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1363-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1363-L1364) · [Before (L31547-L31549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31547-L31549)

```diff
-       Ue(kk, mk, Gk, Qk, hk, ck) {
-         const xk = (0, Ck.k)("Ray", !0);
-         return xk && GG.c.Warn(xk), new nk.d
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31551-L31553` → after: `L1366-L1373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1366-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1366-L1373) · [Before (L31551-L31553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31551-L31553)

```diff
-       pickWithBoundingInfo(kk, mk, Gk, Qk, hk) {
-         const ck = (0, Ck.k)("Ray", !0);
-         return ck && GG.c.Warn(ck), new nk.d
+       fit() {
+         var VV;
+         const GV = null !== (VV = this.viewport) && void 0 !== VV ? VV : bG,
+           FV = this.root.getBoundingClientRect(),
+           kV = Math.min(FV.width / GV.width, FV.height / GV.height),
+           iV = (FV.width - GV.width * kV) / 2,
+           lV = (FV.height - GV.height * kV) / 2;
+         this.element.style.transform = `translate(${iV}px, ${lV}px) scale(${kV})`
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31555-L31556` → after: `L1375-L1380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1375-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1375-L1380) · [Before (L31555-L31556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31555-L31556)

```diff
-       pickWithRay(kk, mk, Gk, Qk) {
-         throw (0, Ck.k)("Ray")
+     }
+     class QG {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FG;
+         this.urls = void 0, this.urls = new iG(VV, "video URLs", GV, FV)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31558-L31559` → after: `L1382-L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1382-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1382-L1394) · [Before (L31558-L31559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31558-L31559)

```diff
-       multiPick(kk, mk, Gk, Qk, hk) {
-         throw (0, Ck.k)("Ray")
+       reset(VV) {
+         this.urls.reset(VV.flatMap((VV => {
+           var GV;
+           return null !== (GV = function(VV) {
+             return "url" in VV ? null === VV.url ? null : {
+               sequence: VV.sequence,
+               url: VV.url
+             } : void 0 === VV.partUrls ? null : {
+               sequence: VV.sequence,
+               partUrls: VV.partUrls
+             }
+           }(VV)) && void 0 !== GV ? GV : []
+         })))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31561-L31562` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1396-L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1396-L1397) · [Before (L31561-L31562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31561-L31562)

```diff
-       multiPickWithRay(kk, mk, Gk) {
-         throw (0, Ck.k)("Ray")
+       get(VV) {
+         return this.urls.get(VV)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31564-L31565` → after: `L1399-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1399-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1399-L1402) · [Before (L31564-L31565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31564-L31565)

```diff
-       setPointerOverMesh(kk, mk, Gk) {
-         this._inputManager.setPointerOverMesh(kk, mk, Gk)
+       update(VV, GV, FV) {
+         this.urls.request(function(VV, GV, FV, kV) {
+           return VV.filter((VV => VV.endMs > GV && VV.startMs < GV + FV && kV(VV.sequence))).map((VV => VV.sequence))
+         }(VV, GV, 12e4 * Math.max(1, FV), (VV => this.urls.needs(VV))))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31567-L31568` → after: `L1404-L1405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1404-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1404-L1405) · [Before (L31567-L31568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31567-L31568)

```diff
-       getPointerOverMesh() {
-         return this._inputManager.getPointerOverMesh()
+       destroy() {
+         this.urls.destroy()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31570-L31577` → after: `L1407-L1489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1407-L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1407-L1489) · [Before (L31570-L31577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31570-L31577)

```diff
-       _rebuildGeometries() {
-         for (const kk of this.geometries) kk._rebuild();
-         for (const kk of this.meshes) kk._rebuild();
-         this.postProcessManager && this.postProcessManager._rebuild();
-         for (const kk of this._components) kk.rebuild();
-         for (const kk of this.XGk) kk.rebuild();
-         if (this.spriteManagers)
-           for (const kk of this.spriteManagers) kk.rebuild()
+     }
+     async function VF(VV, GV, FV) {
+       const kV = [];
+       let iV = VV.length,
+         lV = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, VV.length)
+       }, (() => (async () => {
+         for (; lV < iV;) {
+           const KV = lV++;
+           try {
+             kV[KV] = await GV(VV[KV], FV)
+           } catch (fV) {
+             if (FV.aborted) throw fV;
+             console.warn(`Replay video part ${KV} failed to load; playing the parts before it.`, fV), iV = Math.min(iV, KV)
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31579-L31581` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1491-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1491-L1492) · [Before (L31579-L31581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31579-L31581)

```diff
-       _rebuildTextures() {
-         for (const kk of this.textures) kk._rebuild(!0);
-         this.markAllMaterialsAsDirty(1)
+       remember(VV, GV) {
+         this.blobs.delete(VV), this.blobs.set(VV, GV), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31583-L31588` → after: `L1494-L1522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1494-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1494-L1522) · [Before (L31583-L31588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31583-L31588)

```diff
-       _getByTags(kk, mk, Gk) {
-         if (void 0 === mk) return kk;
-         const Qk = [];
-         for (const hk in kk) {
-           const ck = kk[hk];
-           dk.e && dk.e.MatchesQuery(ck, mk) && (!Gk || Gk(ck)) && Qk.push(ck)
+     }
+ 
+     function iF(VV, GV) {
+       return `${VV}/${GV}`
+     }
+ 
+     function lF(VV) {
+       const GV = function(VV) {
+         return VV.map(((GV, FV) => {
+           const kV = VV[FV + 1];
+           return void 0 === kV ? GV.endMs : Math.min(GV.endMs, kV.startMs)
+         }))
+       }(VV);
+       return VV.map(((VV, FV) => ({
+         ...VV,
+         endMs: GV[FV]
+ ... (13 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31592-L31593` → after: `L1525-L1560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1525-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1525-L1560) · [Before (L31592-L31593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31592-L31593)

```diff
-       getMeshesByTags(kk, mk) {
-         return this._getByTags(this.meshes, kk, mk)
+       return null
+     }
+ 
+     function KF(VV, GV) {
+       return (GV - VV.startMs) / 1e3
+     }
+ 
+     function yF(VV) {
+       return Math.max(.4, .1 * VV)
+     }
+ 
+     function IF(VV) {
+       return Math.max(.0625, Math.min(16, VV))
+     }
+     class dF {
+       constructor(VV, GV, FV, kV, iV, lV, fV) {
+ ... (20 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31595-L31596` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1562-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1562-L1564) · [Before (L31595-L31596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31595-L31596)

```diff
-       getCamerasByTags(kk, mk) {
-         return this._getByTags(this.cameras, kk, mk)
+       failedAt(VV) {
+         const GV = fF(this.segments, VV);
+         return null !== GV && this.failed.has(GV.sequence)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31598-L31599` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1566-L1568) · [Before (L31598-L31599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31598-L31599)

```diff
-       getLightsByTags(kk, mk) {
-         return this._getByTags(this.lights, kk, mk)
+       replaceSegments(VV, GV) {
+         for (const FV of this.slots.values()) this.release(FV);
+         this.slots.clear(), this.failed.clear(), this.segments = lF(VV), this.segmentUrls.reset(this.segments), this.still = GV
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31601-L31602` → after: `L1570-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1570-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1570-L1590) · [Before (L31601-L31602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31601-L31602)

```diff
-       getMaterialByTags(kk, mk) {
-         return this._getByTags(this.materials, kk, mk).concat(this._getByTags(this.multiMaterials, kk, mk))
+       update(VV) {
+         var GV, FV;
+         this.segmentUrls.update(this.segments, VV, this.clock.speed);
+         const kV = fF(this.segments, VV),
+           iV = function(VV, GV) {
+             const FV = VV.find((VV => VV.startMs > GV));
+             return void 0 === FV ? null : FV.startMs - GV <= ("parts" in FV ? 15e3 : 8e3) ? FV : null
+           }(this.segments, VV);
+         this.evictExcept([kV, iV, null !== (GV = null === (FV = this.shown) || void 0 === FV ? void 0 : FV.segment) && void 0 !== GV ? GV : null]), null !== iV && this.getSlot(iV), this.showStill(null === kV ? function(VV, GV, FV) {
+           if (null === GV) return null;
+           const kV = VV.at(-1);
+           return void 0 === kV ? FV >= GV.atMs - 1e4 ? GV : null : FV >= kV.endMs && Math.abs(GV.atMs - kV.endMs) <= 1e4 ? GV : null
+         }(this.segments, this.still, VV) : null);
+         const lV = null === kV ? null : this.getSlot(kV);
+         if (null !== lV) {
+           this.sync(lV, KF(lV.segment, VV)), lV.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !lV.video.seeking && this.show(lV);
+ ... (5 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31604-L31605` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1592-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1592-L1606) · [Before (L31604-L31605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31604-L31605)

```diff
-       getTransformNodesByTags(kk, mk) {
-         return this._getByTags(this.transformNodes, kk, mk)
+       getSyncStats() {
+         const {
+           frames: VV,
+           sumAbsDriftMs: GV,
+           maxAbsDriftMs: FV,
+           withinOneFrame: kV,
+           seeks: iV
+         } = this.stats;
+         return {
+           frames: VV,
+           meanAbsDriftMs: 0 === VV ? 0 : GV / VV,
+           maxAbsDriftMs: FV,
+           withinOneFrame: 0 === VV ? 1 : kV / VV,
+           seeks: iV
+         }
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31607-L31611` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1608-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1608-L1615) · [Before (L31607-L31611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31607-L31611)

```diff
-       setRenderingOrder(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._renderingManager.setRenderingOrder(kk, mk, Gk, Qk)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31613-L31616` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1617-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1617-L1618) · [Before (L31613-L31616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31613-L31616)

```diff
-       setRenderingAutoClearDepthStencil(kk, mk) {
-         let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._renderingManager.setRenderingAutoClearDepthStencil(kk, mk, Gk, Qk)
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31618-L31619` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1620-L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1620-L1622) · [Before (L31618-L31619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31618-L31619)

```diff
-       getAutoClearDepthStencilSetup(kk) {
-         return this._renderingManager.getAutoClearDepthStencilSetup(kk)
+       destroy() {
+         for (const VV of this.slots.values()) this.release(VV);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31621-L31622` → after: `L1624-L1708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1624-L1708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1624-L1708) · [Before (L31621-L31622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31621-L31622)

```diff
-       _forceBlockMaterialDirtyMechanism(kk) {
-         this._blockMaterialDirtyMechanism = kk
+       sync(VV, GV) {
+         const {
+           video: FV
+         } = VV;
+         if (FV.seeking) return;
+         const {
+           playing: kV,
+           speed: iV
+         } = this.clock, lV = kV && iV < 16, fV = function(VV) {
+           let {
+             targetS: GV,
+             currentS: FV,
+             playing: kV,
+             speed: iV,
+             frameDurationS: lV
+           } = VV;
+ ... (69 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31624-L31625` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1710-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1710-L1711) · [Before (L31624-L31625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31624-L31625)

```diff
-       get blockMaterialDirtyMechanism() {
-         return this._blockMaterialDirtyMechanism
+       playBlob(VV, GV) {
+         VV.objectUrl = URL.createObjectURL(GV), VV.video.src = VV.objectUrl
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31627-L31628` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1713-L1714) · [Before (L31627-L31628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31627-L31628)

```diff
-       set blockMaterialDirtyMechanism(kk) {
-         this._blockMaterialDirtyMechanism !== kk && (this._blockMaterialDirtyMechanism = kk, kk || this.markAllMaterialsAsDirty(127))
+       markFailed(VV) {
+         this.failed.add(VV.sequence), this.onLoadFailed()
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31630-L31632` → after: `L1716-L1720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1716-L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1716-L1720) · [Before (L31630-L31632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31630-L31632)

```diff
-       markAllMaterialsAsDirty(kk, mk) {
-         if (!this._blockMaterialDirtyMechanism)
-           for (const Gk of this.materials) mk && !mk(Gk) || Gk.IGk(kk)
+       showStill(VV) {
+         const GV = null !== VV && VV.url !== this.failedStillUrl ? VV : null;
+         null !== GV && this.stillImage.getAttribute("src") !== GV.url && (this.stillImage.src = GV.url);
+         const FV = null !== GV && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         FV !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FV), this.stillShown = FV)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31634-L31638` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1722-L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1722-L1724) · [Before (L31634-L31638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31634-L31638)

```diff
-       _loadFile(kk, mk, Gk, Qk, hk, ck, xk) {
-         const Hk = (0, Fk.k)(kk, mk, Gk, Qk ? this.offlineProvider : void 0, hk, ck, xk);
-         return this._activeRequests.push(Hk), Hk.onCompleteObservable.add((kk => {
-           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
-         })), Hk
+       show(VV) {
+         var GV;
+         this.shown !== VV && (null === (GV = this.shown) || void 0 === GV || GV.video.classList.remove("brv-video-shown"), null === VV || void 0 === VV || VV.video.classList.add("brv-video-shown"), this.shown = VV)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31640-L31647` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1726-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1726-L1727) · [Before (L31640-L31647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31640-L31647)

```diff
-       async _loadFileAsync(kk, mk, Gk, Qk, hk) {
-         return await new Promise(((ck, xk) => {
-           this._loadFile(kk, (kk => {
-             ck(kk)
-           }), mk, Gk, Qk, ((kk, mk) => {
-             xk(mk)
-           }), hk)
-         }))
+       evictExcept(VV) {
+         for (const [GV, FV] of this.slots) VV.includes(FV.segment) || (this.release(FV), this.slots.delete(GV))
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31649-L31663` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1729-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1729-L1730) · [Before (L31649-L31663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31649-L31663)

```diff
-       async _loadDelayedFileAsync(kk, mk, Gk) {
-         this._delayedFileRequests || (this._delayedFileRequests = new Map);
-         const Qk = `${kk}|${mk?"binary":"string"}`;
-         let hk = this._delayedFileRequests.get(Qk);
-         if (!hk) {
-           hk = mk ? this._loadFileAsync(kk, void 0, Gk, !0) : this._loadFileAsync(kk, void 0, Gk, !1);
-           const ck = hk;
-           (async () => {
-             try {
-               await ck
-             } catch {}
-             this._delayedFileRequests?.delete(Qk)
-           })(), this._delayedFileRequests.set(Qk, hk)
-         }
-         return await hk
+       release(VV) {
+         this.shown === VV && (this.shown = null), VV.abort.abort(), VV.video.pause(), VV.video.removeAttribute("src"), VV.video.load(), VV.video.remove(), null !== VV.objectUrl && URL.revokeObjectURL(VV.objectUrl)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31665-L31669` → after: `L1732-L1756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1732-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1732-L1756) · [Before (L31665-L31669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31665-L31669)

```diff
-       _requestFile(kk, mk, Gk, Qk, hk, ck, xk) {
-         const Hk = (0, Fk.t)(kk, mk, Gk, Qk ? this.offlineProvider : void 0, hk, ck, xk);
-         return this._activeRequests.push(Hk), Hk.onCompleteObservable.add((kk => {
-           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
-         })), Hk
+       watchFrames(VV) {
+         const {
+           video: GV
+         } = VV;
+         if ("function" !== typeof GV.requestVideoFrameCallback) return;
+         const FV = (kV, iV) => {
+           if (!this.slots.has(VV.segment.sequence)) return;
+           const lV = GV.ownerDocument.defaultView,
+             fV = null === lV ? 0 : lV.performance.timeOrigin - performance.timeOrigin,
+             KV = KF(VV.segment, this.clock.timeAtWall(iV.expectedDisplayTime + fV)),
+             yV = this.lastPresented,
+             IV = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== yV && yV.slot === VV && IV && this.clock.playing && iV.mediaTime > yV.mediaTimeS) {
+             const VV = Math.abs(function(VV, GV, FV) {
+               return FV < VV ? 1e3 * (FV - VV) : 1e3 * Math.max(0, FV - GV)
+             }(yV.mediaTimeS, iV.mediaTime, yV.clockMediaTimeS));
+ ... (9 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31671-L31678` → after: `L1758-L1795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1758-L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1758-L1795) · [Before (L31671-L31678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31671-L31678)

```diff
-       async _requestFileAsync(kk, mk, Gk, Qk, hk) {
-         return await new Promise(((ck, xk) => {
-           this._requestFile(kk, (kk => {
-             ck(kk)
-           }), mk, Gk, Qk, (kk => {
-             xk(kk)
-           }), hk)
-         }))
+     }
+     const XF = 1 / 30,
+       MF = ["#noa-canvas", "#noa-container"];
+     class LF {
+       constructor(VV, GV) {
+         var FV, kV, iV, lV, fV, KV, yV, IV;
+         let dV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.PX);
+           const VV = performance.now();
+           this.applySkips();
+           const GV = this.clock.timeMs();
+           this.annotations.update(GV, this.clock.speed), this.videoLayer.update(GV), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(GV)) : this.domLayer.update(GV, this.clock.playing, VV);
+           const FV = this.getState();
+           (null === this.lastState || function(VV, GV) {
+             return Object.keys(VV).some((FV => "positionMs" === FV ? Math.floor(VV.positionMs / 1e3) !== Math.floor(GV.positionMs / 1e3) : VV[FV] !== GV[FV]))
+ ... (22 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31680-L31684` → after: `L1797-L1798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1797-L1798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1797-L1798) · [Before (L31680-L31684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31680-L31684)

```diff
-       _readFile(kk, mk, Gk, Qk, hk) {
-         const ck = (0, Fk.o)(kk, mk, Gk, Qk, hk);
-         return this._activeRequests.push(ck), ck.onCompleteObservable.add((kk => {
-           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
-         })), ck
+       get markers() {
+         return this.annotations.markers
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31686-L31693` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1800-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1800-L1801) · [Before (L31686-L31693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31686-L31693)

```diff
-       async _readFileAsync(kk, mk, Gk) {
-         return await new Promise(((Qk, hk) => {
-           this._readFile(kk, (kk => {
-             Qk(kk)
-           }), mk, Gk, (kk => {
-             hk(kk)
-           }))
-         }))
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31695-L31696` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1803-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1803-L1804) · [Before (L31695-L31696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31695-L31696)

```diff
-       getPerfCollector() {
-         throw (0, Ck.k)("performanceViewerSceneExtension")
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31698-L31699` → after: `L1806-L1807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1806-L1807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1806-L1807) · [Before (L31698-L31699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31698-L31699)

```diff
-       setActiveCameraByID(kk) {
-         return this.setActiveCameraById(kk)
+       get frames() {
+         return this.annotations.frames
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31701-L31702` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1809-L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1809-L1810) · [Before (L31701-L31702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31701-L31702)

```diff
-       getMaterialByID(kk) {
-         return this.getMaterialById(kk)
+       get input() {
+         return this.annotations.input
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31704-L31705` → after: `L1812-L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1812-L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1812-L1815) · [Before (L31704-L31705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31704-L31705)

```diff
-       getLastMaterialByID(kk) {
-         return this.getLastMaterialById(kk)
+       subscribe(VV) {
+         return this.listeners.add(VV), VV(this.getState()), () => {
+           this.listeners.delete(VV)
+         }
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31707-L31708` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1817-L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1817-L1828) · [Before (L31707-L31708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31707-L31708)

```diff
-       getTextureByUniqueID(kk) {
-         return this.getTextureByUniqueId(kk)
+       getState() {
+         const VV = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(VV),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(VV),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31710-L31711` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1830-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1830-L1831) · [Before (L31710-L31711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31710-L31711)

```diff
-       getCameraByID(kk) {
-         return this.getCameraById(kk)
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31713-L31714` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1833-L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1833-L1834) · [Before (L31713-L31714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31713-L31714)

```diff
-       getCameraByUniqueID(kk) {
-         return this.getCameraByUniqueId(kk)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31716-L31717` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1836-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1836-L1837) · [Before (L31716-L31717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31716-L31717)

```diff
-       getBoneByID(kk) {
-         return this.getBoneById(kk)
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31719-L31720` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1839-L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1839-L1840) · [Before (L31719-L31720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31719-L31720)

```diff
-       getLightByID(kk) {
-         return this.getLightById(kk)
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31722-L31723` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1842-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1842-L1843) · [Before (L31722-L31723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31722-L31723)

```diff
-       getLightByUniqueID(kk) {
-         return this.getLightByUniqueId(kk)
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31725-L31726` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1845-L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1845-L1846) · [Before (L31725-L31726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31725-L31726)

```diff
-       getParticleSystemByID(kk) {
-         return this.getParticleSystemById(kk)
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31728-L31729` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1848-L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1848-L1849) · [Before (L31728-L31729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31728-L31729)

```diff
-       getGeometryByID(kk) {
-         return this.getGeometryById(kk)
+       seekToPosition(VV) {
+         this.seekToTime(this.timeline.toTime(VV))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31731-L31732` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1851-L1852) · [Before (L31731-L31732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31731-L31732)

```diff
-       getMeshByID(kk) {
-         return this.getMeshById(kk)
+       seekBy(VV) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + VV)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31734-L31735` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1854-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1854-L1855) · [Before (L31734-L31735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31734-L31735)

```diff
-       getMeshByUniqueID(kk) {
-         return this.getMeshByUniqueId(kk)
+       stepFrame(VV) {
+         this.clock.pause(), this.seekBy(VV * XF * 1e3)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31737-L31738` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1857-L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1857-L1859) · [Before (L31737-L31738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31737-L31738)

```diff
-       getLastMeshByID(kk) {
-         return this.getLastMeshById(kk)
+       setSpeed(VV) {
+         var GV;
+         this.clock.setSpeed(VV), null === (GV = this.domLayer) || void 0 === GV || GV.setSpeed(VV), this.emit()
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31740-L31741` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1861-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1861-L1862) · [Before (L31740-L31741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31740-L31741)

```diff
-       getMeshesByID(kk) {
-         return this.getMeshesById(kk)
+       setSkipInactive(VV) {
+         this.skipInactive = VV, this.emit()
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31743-L31744` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1864-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1864-L1867) · [Before (L31743-L31744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31743-L31744)

```diff
-       getTransformNodeByID(kk) {
-         return this.getTransformNodeById(kk)
+       goToChapter(VV) {
+         const GV = this.clock.timeMs(),
+           FV = 1 === VV ? this.chapters.find((VV => VV.startMs > GV + 500)) : this.chapters.findLast((VV => VV.startMs < GV - 2e3));
+         void 0 !== FV && this.seekToTime(FV.startMs)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31746-L31747` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1869-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1869-L1871) · [Before (L31746-L31747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31746-L31747)

```diff
-       getTransformNodeByUniqueID(kk) {
-         return this.getTransformNodeByUniqueId(kk)
+       destroy() {
+         var VV;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (VV = this.domLayer) || void 0 === VV || VV.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31749-L31750` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1873-L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1873-L1874) · [Before (L31749-L31750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31749-L31750)

```diff
-       getTransformNodesByID(kk) {
-         return this.getTransformNodesById(kk)
+       getNotice(VV) {
+         return this.annotations.isHiddenAt(VV) ? "tabHidden" : this.videoLayer.failedAt(VV) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(VV) ? "videoGap" : null : "nothingToShow"
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31752-L31753` → after: `L1876-L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1876-L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1876-L1891) · [Before (L31752-L31753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31752-L31753)

```diff
-       getNodeByID(kk) {
-         return this.getNodeById(kk)
+       applySkips() {
+         var VV;
+         if (!this.clock.playing) return;
+         const GV = this.clock.timeMs(),
+           FV = this.timeline.nextPlayableTime(GV);
+         if (null === FV) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const kV = this.skipInactive ? this.annotations.inactiveRanges.find((VV => FV >= VV.startMs && FV < VV.endMs - 500)) : void 0,
+           iV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.endMs) && void 0 !== VV ? VV : FV;
+         iV !== GV && this.seekToTime(iV)
+       }
+       seekToTime(VV) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, VV))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+       syncDom() {
+         var VV;
+         null === (VV = this.domLayer) || void 0 === VV || VV.sync(this.clock.timeMs(), this.clock.playing)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31755-L31756` → after: `L1893-L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1893-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1893-L1894) · [Before (L31755-L31756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31755-L31756)

```diff
-       getLastEntryByID(kk) {
-         return this.getLastEntryById(kk)
+       emit() {
+         this.emitState(this.getState())
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31758-L31759` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1896-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1896-L1898) · [Before (L31758-L31759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31758-L31759)

```diff
-       getLastSkeletonByID(kk) {
-         return this.getLastSkeletonById(kk)
+       emitState(VV) {
+         this.lastState = VV;
+         for (const GV of this.listeners) GV(VV)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31762-L31763` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1901-L1902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1901-L1902) · [Before (L31762-L31763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31762-L31763)

```diff
-     HG.FOGMODE_NONE = 0, HG.FOGMODE_EXP = 1, HG.FOGMODE_EXP2 = 2, HG.FOGMODE_LINEAR = 3, HG.MinDeltaTime = 1, HG.MaxDeltaTime = 1e3, HG._OriginalDefaultMaterialFactory = HG.DefaultMaterialFactory;
-     let JG = !1;
+     const jF = 2500,
+       RF = 5;
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31765-L31786` → after: `L1904-L1976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1904-L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1904-L1976) · [Before (L31765-L31786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31765-L31786)

```diff
-     function dG() {
-       JG || (JG = !0, (0, QG.g)("BABYLON.Scene", HG))
-     }(km = HG.prototype).sortActiveAnimatables ?? (km.sortActiveAnimatables = (0, Ck.h)("Scene", "sortActiveAnimatables")), (mm = HG.prototype).beginWeightedAnimation ?? (mm.beginWeightedAnimation = (0, Ck.h)("Scene", "beginWeightedAnimation")), (Gm = HG.prototype).beginAnimation … [truncated]
-   },
-   43681: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Qk,
-       f: () => hk
-     });
-     class Qk {}
-     Qk.NAME_EFFECTLAYER = "EffectLayer", Qk.NAME_LAYER = "Layer", Qk.NAME_LENSFLARESYSTEM = "LensFlareSystem", Qk.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Qk.NAME_PARTICLESYSTEM = "ParticleSystem", Qk.NAME_GAMEPAD = "Gamepad", Qk.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class hk extends Array {
-       constructor(kk) {
-         super(...kk)
-       }
-       static Create() {
- ... (6 more removed lines; see GitHub link above)
+     function eF(VV) {
+       let {
+         label: GV,
+         held: FV,
+         wide: kV = !1
+       } = VV;
+       return (0, eV.jsx)("span", {
+         className: `brv-key${FV?" brv-key-held":""}${kV?" brv-key-wide":""}`,
+         children: GV
+       })
+     }
+     const gF = [{
+       action: "primary",
+       className: "brv-mouse-left"
+     }, {
+       action: "middle",
+ ... (57 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31788-L31791` → after: `L1978-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1978-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1978-L2082) · [Before (L31788-L31791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31788-L31791)

```diff
-         this.splice(hk, 0, {
-           index: kk,
-           component: mk,
-           action: Gk.bind(mk)
+       }), [VV]), GV
+     }
+ 
+     function wF(VV) {
+       let {
+         controller: GV,
+         labels: FV
+       } = VV;
+       const {
+         bits: kV,
+         presses: iV
+       } = YF(GV), lV = VV => function(VV, GV) {
+         return 0 !== (VV & 1 << fV.indexOf(GV))
+       }(kV, VV);
+       return (0, eV.jsxs)("div", {
+         className: "brv-input",
+ ... (89 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31793-L31796` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2084) · [Before (L31793-L31796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31793-L31796)

```diff
-       }
-       clear() {
-         this.length = 0
-       }
+       })
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31798-L31805` → after: `L2086-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2086-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2086-L2090) · [Before (L31798-L31805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31798-L31805)

```diff
-   },
-   43536: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck,
-       f: () => xk,
-       h: () => Qk,
-       l: () => hk
-     });
+     const tF = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31807-L31830` → after: `L2092-L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2092-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2092-L2105) · [Before (L31807-L31830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31807-L31830)

```diff
-     function Qk(kk, mk, Gk, Qk, hk, ck) {
-       function xk(kk) {
-         if (void 0 !== kk && "function" !== typeof kk) throw new TypeError("Function expected");
-         return kk
-       }
-       for (var Hk, Jk = Qk.kind, dk = "getter" === Jk ? "get" : "setter" === Jk ? "set" : "value", Zk = !mk && kk ? Qk.static ? kk : kk.prototype : null, jk = mk || (Zk ? Object.getOwnPropertyDescriptor(Zk, Qk.name) : {}), Mk = !1, nk = Gk.length - 1; nk >= 0; nk--) {
-         var ek = {};
-         for (var Xk in Qk) ek[Xk] = "access" === Xk ? {} : Qk[Xk];
-         for (var Xk in Qk.access) ek.access[Xk] = Qk.access[Xk];
-         ek.addInitializer = function(kk) {
-           if (Mk) throw new TypeError("Cannot add initializers after decoration has completed");
-           ck.push(xk(kk || null))
-         };
-         var Uk = (0, Gk[nk])("accessor" === Jk ? {
-           get: jk.get,
-           set: jk.set
- ... (8 more removed lines; see GitHub link above)
+     function qF(VV) {
+       let {
+         label: GV,
+         onClick: FV,
+         children: kV
+       } = VV;
+       return (0, eV.jsx)("button", {
+         type: "button",
+         className: "brv-button",
+         title: GV,
+         "aria-label": GV,
+         onClick: FV,
+         children: kV
+       })
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31833-L31835` → after: `L2108-L2536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2108-L2536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2108-L2536) · [Before (L31833-L31835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31833-L31835)

```diff
-     function hk(kk, mk, Gk) {
-       for (var Qk = arguments.length > 2, hk = 0; hk < mk.length; hk++) Gk = Qk ? mk[hk].call(kk, Gk) : mk[hk].call(kk);
-       return Qk ? Gk : void 0
+     function AF(VV) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === VV ? document.exitFullscreen() : VV.requestFullscreen()).catch((VV => {
+         console.warn("Couldn't toggle fullscreen.", VV)
+       }))
+     }
+ 
+     function TF(VV) {
+       let {
+         data: GV,
+         className: FV,
+         autoPlay: iV = !1,
+         options: lV,
+         labels: fV = oF,
+         onController: KV
+       } = VV;
+ ... (413 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31840-L31843` → after: `L2539-L2564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2539-L2564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2539-L2564) · [Before (L31840-L31843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31840-L31843)

```diff
-     function ck(kk, mk, Gk, Qk) {
-       if ("a" === Gk && !Qk) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof mk ? kk !== mk || !Qk : !mk.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === Gk ? Qk : "a" === Gk ? Qk.call(kk) : Qk ? Qk.value : mk.get(kk)
+     function rF(VV) {
+       let {
+         gameAnalyticsId: GV,
+         userContext: FV,
+         availability: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, AV.D)();
+       return "on" === kV ? (0, eV.jsx)(ZF, {
+         gameAnalyticsId: GV,
+         userContext: FV
+       }) : "failed" === kV ? (0, eV.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, eV.jsx)(aV.e, {
+           name: "face-dizzy"
+ ... (10 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31846-L31850` → after: `L2567-L2710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2567-L2710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2567-L2710) · [Before (L31846-L31850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/334.js#L31846-L31850)

```diff
-     function xk(kk, mk, Gk, Qk, hk) {
-       if ("m" === Qk) throw new TypeError("Private method is not writable");
-       if ("a" === Qk && !hk) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof mk ? kk !== mk || !hk : !mk.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === Qk ? hk.call(kk, Gk) : hk ? hk.value = Gk : mk.set(kk, Gk), Gk
+     function ZF(VV) {
+       var GV, FV;
+       let {
+         gameAnalyticsId: iV,
+         userContext: fV
+       } = VV;
+       const {
+         t: KV
+       } = (0, AV.D)(), yV = function(VV, GV) {
+         const {
+           t: FV
+         } = (0, AV.D)(), [iV, lV] = (0, kV.useState)({
+           status: "loading"
+         });
+         return (0, kV.useEffect)((() => {
+           let kV = !1;
+ ... (128 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L6` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L5-L10) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6)

```diff
-   43882: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => bG
+   43854: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => Cf,
+       g: () => Uf,
+       i: () => Jf,
+       m: () => My
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L12` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L12-L40) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L12)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk);
-     const xk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Hk = 3e3;
+     var kV, iV = Object.defineProperty,
+       lV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? iV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
+       fV = Object.defineProperty,
+       KV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? fV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
+       yV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(yV || {});
+     const IV = {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15-L23` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L43-L67) · [Before (L15-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L15-L23)

```diff
-       return kk.down && kk.inPlay && !kk.bound
-     }
- 
-     function dk(kk, mk) {
-       let Gk = 0,
-         Qk = kk.length;
-       for (; Gk < Qk;) {
-         const hk = Gk + Qk >> 1;
-         kk[hk].atMs <= mk ? Gk = hk + 1 : Qk = hk
+       if (XV[VV]) return XV[VV];
+       const GV = globalThis[VV],
+         FV = GV.prototype,
+         kV = VV in IV ? IV[VV] : void 0,
+         iV = Boolean(kV && kV.every((VV => {
+           var GV, kV;
+           return Boolean(null == (kV = null == (GV = Object.getOwnPropertyDescriptor(FV, VV)) ? void 0 : GV.get) ? void 0 : kV.toString().includes("[native code]"))
+         }))),
+         lV = VV in dV ? dV[VV] : void 0,
+         fV = Boolean(lV && lV.every((VV => {
+           var GV;
+           return "function" === typeof FV[VV] && (null == (GV = FV[VV]) ? void 0 : GV.toString().includes("[native code]"))
+         })));
+       if (iV && fV && !globalThis.Zone) return XV[VV] = GV.prototype, GV.prototype;
+       try {
+         const kV = document.createElement("iframe");
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L28-L33` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L72-L78) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L28-L33)

```diff
-     function Zk(kk) {
-       let {
-         code: mk,
-         unbound: Gk
-       } = kk;
-       return `${mk}:${Gk}`
+     function RV(VV, GV, FV) {
+       var kV, iV;
+       const lV = null == (kV = jV[VV]) ? void 0 : kV[FV];
+       if (lV) return lV.call(GV);
+       const fV = LV(VV),
+         KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
+       return KV ? ((jV[VV] || (jV[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L36-L37` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L82-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L82-L86) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L36-L37)

```diff
-     function jk(kk, mk) {
-       return mk[1] - kk[1] || (kk[0] < mk[0] ? -1 : 1)
+     function gV(VV, GV, FV) {
+       const kV = `${VV}.${String(FV)}`;
+       if (eV[kV]) return eV[kV].bind(GV);
+       const iV = LV(VV)[FV];
+       return "function" !== typeof iV ? GV[FV] : (eV[kV] = iV, iV.bind(GV))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L40-L71` → after: `L91-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L91-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L91-L159) · [Before (L40-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L40-L71)

```diff
-       Mouse1: "Left click",
-       Mouse2: "Middle click",
-       Mouse3: "Right click",
-       Mouse4: "Back button",
-       Mouse5: "Forward button",
-       Space: "Space",
-       Escape: "Esc",
-       ShiftLeft: "Shift",
-       ShiftRight: "Right Shift",
-       ControlLeft: "Ctrl",
-       ControlRight: "Right Ctrl",
-       AltLeft: "Alt",
-       AltRight: "Right Alt",
-       MetaLeft: "Meta",
-       MetaRight: "Right Meta",
-       ArrowUp: "\u2191",
- ... (16 more removed lines; see GitHub link above)
+       ownerDocument: function(VV) {
+         return RV("Node", VV, "ownerDocument")
+       },
+       childNodes: function(VV) {
+         return RV("Node", VV, "childNodes")
+       },
+       parentNode: function(VV) {
+         return RV("Node", VV, "parentNode")
+       },
+       parentElement: function(VV) {
+         return RV("Node", VV, "parentElement")
+       },
+       textContent: function(VV) {
+         return RV("Node", VV, "textContent")
+       },
+       firstChild: function(VV) {
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L106` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L163) · [Before (L75-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L75-L106)

```diff
-       var mk;
-       const Gk = Mk[kk];
-       if (void 0 !== Gk) return Gk;
-       const Qk = null !== (mk = /^(?:Key|Digit)(.)$/.exec(kk)) && void 0 !== mk ? mk : /^Numpad(.+)$/.exec(kk);
-       return null !== Qk ? kk.startsWith("Numpad") ? `Num ${Qk[1]}` : Qk[1] : kk
-     }
-     const ek = 250,
-       Xk = 60;
-     var Uk = Gk(1322);
-     const gk = 6;
- 
-     function lk(kk) {
-       const mk = Math.max(0, Math.floor(kk / 1e3)),
-         Gk = Math.floor(mk / 3600),
-         Qk = Math.floor(mk % 3600 / 60),
-         hk = String(mk % 60).padStart(2, "0");
- ... (16 more removed lines; see GitHub link above)
+       return VV.nodeType === VV.ELEMENT_NODE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L110-L127` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L167-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L167-L168) · [Before (L110-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L110-L127)

```diff
-       let {
-         draw: mk,
-         className: Gk
-       } = kk;
-       const hk = (0, Qk.useRef)(null);
-       return (0, Qk.useEffect)((() => {
-         const kk = hk.current,
-           Gk = kk.getContext("2d");
-         if (null === mk || null === Gk) return;
-         const {
-           clientWidth: Qk,
-           clientHeight: ck
-         } = kk, xk = window.devicePixelRatio;
-         kk.width = Math.round(Qk * xk), kk.height = Math.round(ck * xk), Gk.setTransform(xk, 0, 0, xk, 0, 0), mk(Gk, Qk, ck, kk)
-       }), [mk]), (0, Uk.jsx)("canvas", {
-         ref: hk,
- ... (2 more removed lines; see GitHub link above)
+       const GV = VV && "host" in VV && "mode" in VV && wV.host(VV) || null;
+       return Boolean(GV && "shadowRoot" in GV && wV.shadowRoot(GV) === VV)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L131-L350` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L172) · [Before (L131-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L131-L350)

```diff
-       let {
-         controller: mk,
-         frames: Gk,
-         input: hk,
-         markers: ck,
-         inactiveRanges: xk,
-         videoGaps: dk,
-         labels: Zk
-       } = kk;
-       const {
-         timeline: Mk
-       } = mk, Rk = (0, Qk.useRef)(null), [Pk, Lk] = (0, Qk.useState)(0), [ik, Ik] = (0, Qk.useState)(null), Tk = (0, Qk.useRef)(null), vk = Math.max(1, Mk.durationMs);
-       ! function(kk, mk, Gk) {
-         (0, Qk.useEffect)((() => {
-           let Qk = 0,
-             hk = NaN;
- ... (204 more removed lines; see GitHub link above)
+       return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L365-L410` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L176-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L176-L183) · [Before (L365-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L365-L410)

```diff
-       const mk = kk.filter((kk => kk.endMs > kk.startMs)).sort(((kk, mk) => kk.startMs - mk.startMs)),
-         Gk = [];
-       for (const Qk of mk) {
-         const kk = Gk.at(-1);
-         void 0 !== kk && Qk.startMs <= kk.endMs ? kk.endMs = Math.max(kk.endMs, Qk.endMs) : Gk.push({
-           ...Qk
-         })
-       }
-       return Gk
-     }
-     class Yk {
-       constructor(kk) {
-         this.RM = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.RM = Ek(kk), this.positionStarts = [];
-         let mk = 0;
-         for (const Gk of this.RM) this.positionStarts.push(mk), mk += Gk.endMs - Gk.startMs;
-         this.durationMs = mk
- ... (30 more removed lines; see GitHub link above)
+       try {
+         const FV = VV.rules || VV.cssRules;
+         if (!FV) return null;
+         let kV = VV.href;
+         !kV && VV.ownerNode && (kV = VV.ownerNode.baseURI);
+         const iV = Array.from(FV, (VV => AV(VV, kV))).join("");
+         return (GV = iV).includes(" background-clip: text;") && !GV.includes(" -webkit-background-clip: text;") && (GV = GV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), GV
+       } catch (FV) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L413-L416` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L186) · [Before (L413-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L413-L416)

```diff
-     }
- 
-     function Ok(kk) {
-       return [...kk].sort(((kk, mk) => kk.startMs - mk.startMs))
+       var GV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L420-L432` → after: `L190-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L190-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L190-L214) · [Before (L420-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L420-L432)

```diff
-       let Gk = 1 / 0,
-         Qk = -1 / 0;
-       const hk = kk => {
-         Gk = Math.min(Gk, kk), Qk = Math.max(Qk, kk)
-       };
-       for (const ck of [...kk.videoSegments, ...kk.telemetryChunks]) hk(ck.startMs), hk(ck.endMs);
-       for (const ck of kk.domEvents) hk(mk.toEpoch(ck.timestamp));
-       return Gk < Qk ? {
-         startMs: Gk,
-         endMs: Qk
-       } : {
-         startMs: 0,
-         endMs: 0
+       if (function(VV) {
+           return "styleSheet" in VV
+         }(VV)) {
+         let GV;
+         try {
+           GV = qV(VV.styleSheet) || function(VV) {
+             const {
+               cssText: GV
+             } = VV;
+             if (GV.split('"').length < 3) return GV;
+             const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
+             return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
+           }(VV)
+         } catch (FV) {
+           GV = VV.cssText
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L436-L440` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L218-L219) · [Before (L436-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L436-L440)

```diff
-       constructor(kk, mk) {
-         this.wallNowMs = mk, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = kk, this.anchorWallMs = mk()
-       }
-       get playing() {
-         return this.playingState
+       constructor() {
+         KV(this, "idNodeMap", new Map), KV(this, "nodeMetaMap", new WeakMap)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L442-L443` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L221-L224) · [Before (L442-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L442-L443)

```diff
-       get speed() {
-         return this.speedState
+       getId(VV) {
+         var GV;
+         if (!VV) return -1;
+         return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L445-L446` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L226-L227) · [Before (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       QJ(VV) {
+         return this.idNodeMap.get(VV) || null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L448-L449` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L229-L230) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L448-L449)

```diff
-       timeAtWall(kk) {
-         return this.playingState ? this.anchorTimeMs + (kk - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L451-L452` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L232-L233) · [Before (L451-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       getMeta(VV) {
+         return this.nodeMetaMap.get(VV) || null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L454-L455` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L235-L237) · [Before (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       removeNodeFromMap(VV) {
+         const GV = this.getId(VV);
+         this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L457-L458` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L239-L240) · [Before (L457-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L457-L458)

```diff
-       seek(kk) {
-         this.anchorTimeMs = kk, this.anchorWallMs = this.wallNowMs()
+       has(VV) {
+         return this.idNodeMap.has(VV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L460-L461` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L242-L243) · [Before (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L460-L461)

```diff
-       setSpeed(kk) {
-         this.reanchor(), this.speedState = kk
+       hasNode(VV) {
+         return this.nodeMetaMap.has(VV)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L463-L465` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L245-L247) · [Before (L463-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L463-L465)

```diff
-       reanchor() {
-         const kk = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(kk), this.anchorWallMs = kk
+       add(VV, GV) {
+         const FV = GV.id;
+         this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L467-L478` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L249-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L249-L253) · [Before (L467-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L467-L478)

```diff
-     }
-     const tk = "bloxd-clock";
-     class Bk {
-       constructor(kk) {
-         this.samples = void 0, this.samples = [];
-         for (const Gk of kk) {
-           var mk;
-           const kk = Gk.data;
-           Gk.type === wk.d.Custom && (null === kk || void 0 === kk ? void 0 : kk.tag) === tk && "number" === typeof(null === (mk = kk.payload) || void 0 === mk ? void 0 : mk.epochMs) && this.samples.push({
-             domMs: Gk.timestamp,
-             offsetMs: kk.payload.epochMs - Gk.timestamp
-           })
+       replace(VV, GV) {
+         const FV = this.QJ(VV);
+         if (FV) {
+           const VV = this.nodeMetaMap.get(FV);
+           VV && this.nodeMetaMap.set(GV, VV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L480-L483` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L255) · [Before (L480-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L480-L483)

```diff
-         this.samples.sort(((kk, mk) => kk.domMs - mk.domMs))
-       }
-       toEpoch(kk) {
-         return kk + this.offsetAtDom(kk)
+         this.idNodeMap.set(VV, GV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L485-L496` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L257-L258) · [Before (L485-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L485-L496)

```diff
-       toDom(kk) {
-         return kk - this.offsetAtDom(kk)
-       }
-       offsetAtDom(kk) {
-         var mk, Gk;
-         let Qk = 0,
-           hk = this.samples.length - 1;
-         for (; Qk < hk;) {
-           const mk = Math.ceil((Qk + hk) / 2);
-           this.samples[mk].domMs <= kk ? Qk = mk : hk = mk - 1
-         }
-         return null !== (mk = null === (Gk = this.samples[Qk]) || void 0 === Gk ? void 0 : Gk.offsetMs) && void 0 !== mk ? mk : 0
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L510-L535` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L262-L263) · [Before (L510-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L510-L535)

```diff
-     function yk(kk, mk, Gk) {
-       return function(kk, mk) {
-         const Gk = [];
-         for (const Qk of kk) {
-           let kk = Qk.startMs;
-           for (const hk of mk) hk.endMs <= kk || hk.startMs >= Qk.endMs || (hk.startMs > kk && Gk.push({
-             startMs: kk,
-             endMs: hk.startMs
-           }), kk = Math.max(kk, hk.endMs));
-           kk < Qk.endMs && Gk.push({
-             startMs: kk,
-             endMs: Qk.endMs
-           })
-         }
-         return Gk
-       }(function(kk) {
- ... (10 more removed lines; see GitHub link above)
+     function cV() {
+       return new TV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L539-L540` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L267-L276) · [Before (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L539-L540)

```diff
-       var mk, Gk, Qk;
-       return kk.type === wk.d.IncrementalSnapshot ? Nk.has(null !== (Gk = null === (Qk = kk.data) || void 0 === Qk ? void 0 : Qk.source) && void 0 !== Gk ? Gk : -1) : kk.type === wk.d.Custom && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.tag) === Wk
+       let {
+         element: GV,
+         maskInputOptions: FV,
+         tagName: kV,
+         type: iV,
+         value: lV,
+         maskInputFn: fV
+       } = VV, KV = lV || "";
+       const yV = iV && aV(iV);
+       return (FV[kV.toLowerCase()] || yV && FV[yV]) && (KV = fV ? fV(KV, GV) : "*".repeat(KV.length)), KV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L553-L561` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L280) · [Before (L553-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L553-L561)

```diff
-       var mk, Gk;
-       const Qk = kk.data;
-       if (kk.type !== wk.d.IncrementalSnapshot || (null === Qk || void 0 === Qk ? void 0 : Qk.source) !== wk.h.MouseInteraction) return null;
-       const hk = fk[null !== (mk = Qk.type) && void 0 !== mk ? mk : -1],
-         ck = null !== hk && void 0 !== hk ? hk : rk[null !== (Gk = Qk.type) && void 0 !== Gk ? Gk : -1];
-       return void 0 === ck ? null : {
-         kind: 1 === Qk.pointerType ? "touch" : ck,
-         change: void 0 === hk ? -1 : 1
-       }
+       return VV.toLowerCase()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L565-L566` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L285-L286) · [Before (L565-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L565-L566)

```diff
-       var mk;
-       return kk.type === wk.d.IncrementalSnapshot && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.source) === wk.h.Scroll
+       const GV = VV.type;
+       return VV.hasAttribute("data-rr-is-password") ? "password" : GV ? aV(GV) : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L569-L599` → after: `L289-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L289-L294) · [Before (L569-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L569-L599)

```diff
-     function mm(kk, mk, Gk) {
-       const Qk = [],
-         hk = {},
-         ck = (kk, mk) => {
-           const Gk = hk[kk];
-           void 0 !== Gk && (Qk.push({
-             startMs: Gk.sinceMs,
-             endMs: Math.min(mk, Gk.sinceMs + 6e4)
-           }), delete hk[kk])
-         };
-       let xk = 0;
-       const Hk = kk => {
-         for (; xk < Gk.length && Gk[xk].startMs <= kk; xk++) ck("mouse", Gk[xk].startMs), ck("touch", Gk[xk].startMs)
-       };
-       for (const Jk of kk) {
-         const kk = mk.toEpoch(Jk.timestamp);
- ... (15 more removed lines; see GitHub link above)
+     function DV(VV, GV) {
+       let FV;
+       try {
+         FV = new URL(VV, GV ?? window.location.href)
+       } catch (iV) {
+         return null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L601` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L296-L297) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L601)

```diff
-       return Hk(1 / 0), ck("mouse", 1 / 0), ck("touch", 1 / 0), Qk.sort(((kk, mk) => kk.startMs - mk.startMs))
+       const kV = FV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == kV ? void 0 : kV[1]) ?? null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L605-L815` → after: `L305-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L305-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L305-L319) · [Before (L605-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L605-L815)

```diff
-       const Gk = [];
-       for (const xk of kk)
-         if (xk.type === wk.d.Custom) {
-           var Qk;
-           const kk = null === (Qk = xk.data) || void 0 === Qk ? void 0 : Qk.tag,
-             hk = void 0 === kk ? void 0 : Ak[kk];
-           void 0 !== hk && Gk.push({
-             kind: hk,
-             atMs: mk.toEpoch(xk.timestamp)
-           })
-         } else if (xk.type === wk.d.Plugin) {
-         var hk, ck;
-         const kk = xk.data;
-         "rrweb/console@1" !== (null === kk || void 0 === kk ? void 0 : kk.plugin) || "error" !== (null === (hk = kk.payload) || void 0 === hk ? void 0 : hk.level) && "assert" !== (null === (ck = kk.payload) || void 0 === ck ? void 0 : ck.level) || Gk.push({
-           kind: "error",
-           atMs: mk.toEpoch(xk.timestamp)
- ... (195 more removed lines; see GitHub link above)
+       return (VV || "").replace(CV, ((VV, FV, kV, iV, lV, fV) => {
+         const KV = kV || lV || fV,
+           yV = FV || iV || "";
+         if (!KV) return VV;
+         if (UV.test(KV) || JV.test(KV)) return `url(${yV}${KV}${yV})`;
+         if (EV.test(KV)) return `url(${yV}${KV}${yV})`;
+         if ("/" === KV[0]) return `url(${yV}${function(VV){let GV="";return GV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],GV=GV.split("?")[0],GV}(GV)+KV}${yV})`;
+         const IV = KV.split("#")[0],
+           dV = KV.substring(IV.length),
+           XV = GV.split("#")[0].split("/"),
+           MV = IV.split("/");
+         XV.pop();
+         for (const GV of MV) "." !== GV && (".." === GV ? XV.pop() : XV.push(GV));
+         return `url(${yV}${XV.join("/")}${dV}${yV})`
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L819-L826` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L326) · [Before (L819-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L819-L826)

```diff
-       return {
-         inputRecorded: kk.some((kk => kk.keys.length > 0)),
-         frames: kk.flatMap((kk => kk.frames)),
-         states: kk.flatMap((kk => kk.states)),
-         events: kk.flatMap((kk => kk.events)),
-         actions: kk.flatMap((kk => kk.actions)),
-         keys: kk.flatMap((kk => kk.keys))
-       }
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.replace(WV, "") : VV.replace(ZV, "$1")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L830-L839` → after: `L330-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L330-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L330-L378) · [Before (L830-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L830-L839)

```diff
-       const {
-         actions: Gk
-       } = kk;
-       return !kk.inputRecorded || Gk.length > 0 && Gk[0].atMs <= mk.startMs + 1 ? kk : {
-         ...kk,
-         actions: [{
-           atMs: mk.startMs,
-           bits: 0
-         }, ...Gk]
-       }
+       return function(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const kV = Array.from(GV.childNodes),
+           iV = [];
+         let lV = 0;
+         if (kV.length > 1 && VV && "string" === typeof VV) {
+           let GV = vV(VV, FV);
+           const fV = GV.length / VV.length;
+           for (let KV = 1; KV < kV.length; KV++)
+             if (kV[KV].textContent && "string" === typeof kV[KV].textContent) {
+               const yV = vV(kV[KV].textContent, FV),
+                 IV = 100;
+               let dV = 3;
+               for (; dV < yV.length && (yV[dV].match(/[a-zA-Z0-9]/) || -1 !== yV.indexOf(yV.substring(0, dV), 1)); dV++);
+               for (; dV < yV.length; dV++) {
+                 let XV = yV.substring(0, dV),
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L843-L850` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L392) · [Before (L843-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L843-L850)

```diff
-       const Gk = kk.actions.at(-1);
-       return void 0 === Gk || 0 === Gk.bits ? kk : {
-         ...kk,
-         actions: [...kk.actions, {
-           atMs: mk,
-           bits: 0
-         }]
-       }
+       return GV && "" !== GV.trim() ? VG(VV, GV) : GV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L854-L863` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L396) · [Before (L854-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L854-L863)

```diff
-       return kk.flatMap((kk => {
-         let {
-           sequence: mk,
-           url: Gk
-         } = kk;
-         return void 0 === mk || void 0 === Gk ? [] : [{
-           sequence: mk,
-           url: Gk
-         }]
-       }))
+       return Boolean("svg" === VV.tagName || VV.ownerSVGElement)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L867-L961` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L400-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L400-L404) · [Before (L867-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L867-L961)

```diff
-       return kk < mk.startMs ? mk.startMs - kk : kk > mk.endMs ? 2 * (kk - mk.endMs) : 0
-     }
-     class Mm {
-       constructor(kk, mk, Gk, Qk) {
-         this.data = kk, this.domClock = mk, this.timeline = Gk, this.options = Qk, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new xm(kk.telemetryChunks, Qk.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), Qk.onTelemetryFailed, Qk.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
- ... (79 more removed lines; see GitHub link above)
+       let FV = bV.get(VV);
+       if (FV || (FV = VV.createElement("a"), bV.set(VV, FV)), GV) {
+         if (GV.startsWith("blob:") || GV.startsWith("data:")) return GV
+       } else GV = "";
+       return FV.setAttribute("href", GV), FV.href
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L964-L977` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L407-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L407-L415) · [Before (L964-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L964-L977)

```diff
-     function nm(kk) {
-       return mk => kk >= mk.startMs && kk < mk.endMs
-     }
-     class em {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (kk, mk, Gk) => {
-             let {
-               replayer: Qk
-             } = Gk;
-             this.record(kk), mk && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(Qk)
-             })))
-           }
+     function GG(VV, GV, FV, kV) {
+       return kV ? "src" === FV || "href" === FV && ("use" !== GV || "#" !== kV[0]) || "xlink:href" === FV && "#" !== kV[0] || "background" === FV && ["table", "td", "th"].includes(GV) ? hV(VV, kV) : "srcset" === FV ? function(VV, GV) {
+         if ("" === GV.trim()) return GV;
+         let FV = 0;
+ 
+         function kV(VV) {
+           let kV;
+           const iV = VV.exec(GV.substring(FV));
+           return iV ? (kV = iV[0], FV += kV.length, kV) : ""
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L979-L1002` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L417-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L417-L439) · [Before (L979-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L979-L1002)

```diff
-       }
-       settle(kk) {
-         const mk = kk.iframe.contentDocument;
-         if (null === mk || void 0 === mk || !mk.documentElement.classList.contains("rrweb-paused")) return;
-         const Gk = kk.getMetaData().startTime + kk.getCurrentTime();
-         ! function(kk, mk, Gk, Qk) {
-           for (const hk of kk) {
-             const kk = hk.effect,
-               ck = Gk.get(mk.getId(kk.target)),
-               xk = void 0 === ck ? 1 / 0 : Qk - ck,
-               Hk = Math.min(Math.max(xk, Number(hk.currentTime)), Number(kk.getComputedTiming().endTime));
-             Number.isFinite(Hk) && (hk.currentTime = Hk)
-           }
-         }(mk.getAnimations(), kk.getMirror(), this.addedAt, Gk)
-       }
-       record(kk) {
- ... (8 more removed lines; see GitHub link above)
+         const iV = [];
+         for (; kV(zV), !(FV >= GV.length);) {
+           let lV = kV(NV);
+           if ("," === lV.slice(-1)) lV = hV(VV, lV.substring(0, lV.length - 1)), iV.push(lV);
+           else {
+             let kV = "";
+             lV = hV(VV, lV);
+             let fV = !1;
+             for (;;) {
+               const VV = GV.charAt(FV);
+               if ("" === VV) {
+                 iV.push((lV + kV).trim());
+                 break
+               }
+               if (fV) ")" === VV && (fV = !1);
+               else {
+ ... (7 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1004` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L441) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1004)

```diff
-             of kk.data.adds) this.addedAt.set(mk.id, kk.timestamp)
+           }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1020-L1026` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L461) · [Before (L1020-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1020-L1026)

```diff
-     function im(kk, mk) {
-       let {
-         hosts: Gk
-       } = mk, Qk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const hk = kk.trim();
-       if (/[\\\u0000-\u001f]/.test(hk)) return !1;
-       if (!Rm.test(hk)) return !0;
+     function iG(VV, GV, FV, kV) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1028-L1031` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L463-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L463-L467) · [Before (L1028-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1028-L1031)

```diff
-       try {
-         ck = new URL(hk.startsWith("//") ? `https:${hk}` : hk)
-       } catch {
-         return !1
+       if (oV(VV)) {
+         if (iV = VV, !wV.childNodes(iV).length) return !1
+       } else {
+         if (null === wV.parentElement(VV)) return !1;
+         iV = wV.parentElement(VV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1033` → after: `L469-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L469-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L469-L480) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1033)

```diff
-       return "data:" === ck.protocol ? Qk ? "text/css" !== hk.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Pm.test(hk) : "blob:" === ck.protocol || ("http:" === ck.protocol || "https:" === ck.protocol) && Gk.some((kk => ck.hostname === kk || ck.hostname.endsWith(`.${kk}`)))
+       try {
+         if ("string" === typeof GV) {
+           if (kV) {
+             if (iV.closest(`.${GV}`)) return !0
+           } else if (iV.classList.contains(GV)) return !0
+         } else if (kG(iV, GV, kV)) return !0;
+         if (FV)
+           if (kV) {
+             if (iV.closest(FV)) return !0
+           } else if (iV.matches(FV)) return !0
+       } catch (lV) {}
+       return !1
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1037-L1042` → after: `L484-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L484-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L484-L695) · [Before (L1037-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1037-L1042)

```diff
-       return kk.replace(pm, (function(kk) {
-         for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
-         if (im(Qk.slice(0, 7).find((kk => "string" === typeof kk)), mk, !0)) return kk;
-         const ck = kk.slice(0, 4).toLowerCase();
-         return "url(" === ck ? `url("${Lm}")` : "@imp" === ck ? `@import "${Lm}"` : `"${Lm}"`
-       }))
+       const {
+         doc: FV,
+         mirror: kV,
+         blockClass: iV,
+         blockSelector: lV,
+         needsMask: fV,
+         inlineStylesheet: KV,
+         maskInputOptions: IV = {},
+         maskTextFn: dV,
+         maskInputFn: XV,
+         dataURLOptions: MV = {},
+         inlineImages: LV,
+         recordCanvas: jV,
+         keepIframeSrcFn: RV,
+         newlyAddedElement: eV = !1,
+         cssCaptured: gV = !1
+ ... (196 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1046` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L699) · [Before (L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1046)

```diff
-       return om.test(kk.replace(pm, '""'))
+       return void 0 === VV || null === VV ? "" : VV.toLowerCase()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1050-L1072` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L703-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L703-L715) · [Before (L1050-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1050-L1072)

```diff
-       let mk = "between";
-       for (let Gk = 0; Gk < kk.length; Gk++) {
-         const Qk = kk[Gk];
-         if ("/" === Qk && "*" === kk[Gk + 1]) {
-           if (Gk = kk.indexOf("*/", Gk + 2), -1 === Gk) return "open";
-           Gk++, mk = "between"
-         } else if ('"' === Qk || "'" === Qk) {
-           for (Gk++; Gk < kk.length && kk[Gk] !== Qk && !/[\n\r\f]/.test(kk[Gk]); Gk++) "\\" === kk[Gk] && Gk++;
-           if (Gk >= kk.length) return "open";
-           mk = "token"
-         } else "\\" === Qk ? (Gk++, mk = "token") : ";" === Qk || "{" === Qk || "}" === Qk ? mk = "between" : /\s/.test(Qk) || (mk = "token")
-       }
-       return mk
-     }
- 
-     function um(kk, mk) {
- ... (7 more removed lines; see GitHub link above)
+       return !0 === VV || "all" === VV ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === VV,
+         headMetaDescKeywords: "all" === VV,
+         headTitleMutations: "all" === VV
+       } : VV || {}
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1076-L1091` → after: `L719-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L719-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L719-L783) · [Before (L1076-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1076-L1091)

```diff
-       const Gk = qm.test(kk) ? um(kk, mk) : kk;
-       return Gk.split("/* rr_split */").every((kk => "between" === Sm(kk))) ? Gk : ""
-     }
- 
-     function am(kk, mk, Gk) {
-       if ("string" === typeof mk) {
-         const Qk = kk.toLowerCase();
-         if (lm.has(Qk)) return null;
-         if (Um.has(Qk)) return function(kk, mk) {
-           return kk.split(",").every((kk => {
-             const Gk = kk.trim().split(/\s+/)[0];
-             return void 0 === Gk || "" === Gk || im(Gk, mk)
-           }))
-         }(mk, Gk) ? mk : null;
-         if (gm.has(Qk)) {
-           return mk.split(";").every((kk => im(kk, Gk))) ? am("", mk, Gk) : null
+       const {
+         doc: FV,
+         mirror: kV,
+         blockClass: iV,
+         blockSelector: lV,
+         maskTextClass: fV,
+         maskTextSelector: KV,
+         skipChild: IV = !1,
+         inlineStylesheet: dV = !0,
+         maskInputOptions: XV = {},
+         maskTextFn: MV,
+         maskInputFn: LV,
+         slimDOMOptions: jV,
+         dataURLOptions: RV = {},
+         inlineImages: eV = !1,
+         recordCanvas: gV = !1,
+ ... (49 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1093-L1106` → after: `L785-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L785-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L785-L838) · [Before (L1093-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1093-L1106)

```diff
-         return Xm.has(Qk) ? im(mk, Gk) ? mk : null : "_csstext" === Qk ? Dm(mk, Gk) : qm.test(mk) ? um(mk, Gk) : mk
-       }
-       if (Array.isArray(mk)) return mk.map((kk => am("", kk, Gk)));
-       if (null !== mk && "object" === typeof mk) {
-         const Qk = "style" === kk.toLowerCase(),
-           hk = {};
-         for (const [kk, xk] of Object.entries(mk)) hk[kk] = am(Qk ? "" : kk, xk, Gk);
-         const {
-           id: ck
-         } = hk;
-         if ("number" === typeof ck && Gk.styleTextIds.has(ck))
-           for (const kk of ["textContent", "value"]) {
-             const mk = hk[kk];
-             "string" === typeof mk && (hk[kk] = Dm(mk, Gk))
+         return !1
+       }(UV, jV) || !CV && UV.type === yV.Text && !UV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : nV();
+       const EV = Object.assign(UV, {
+         id: JV
+       });
+       if (kV.add(VV, EV), -2 === JV) return null;
+       YV && YV(VV);
+       let uV = !IV;
+       if (EV.type === yV.Element) {
+         uV = uV && !EV.needBlock, delete EV.needBlock;
+         const GV = wV.shadowRoot(VV);
+         GV && tV(GV) && (EV.isShadowHost = !0)
+       }
+       if ((EV.type === yV.Document || EV.type === yV.Element) && uV) {
+         jV.headWhitespace && EV.type === yV.Element && "head" === EV.tagName && (CV = !1);
+         const GV = {
+ ... (38 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1126-L1138` → after: `L841-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L841-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L841-L904) · [Before (L1126-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1126-L1138)

```diff
-     }
- 
-     function Em(kk) {
-       const mk = new Set,
-         Gk = [];
-       wm(kk, ((kk, Qk) => {
-         let {
-           id: hk,
-           tagName: ck
-         } = kk;
-         "number" === typeof hk && ("string" === typeof ck && "style" === ck.toLowerCase() && mk.add(hk), Gk.push({
-           id: hk,
-           parentId: Qk
+       const rV = wV.parentNode(VV);
+       return rV && OV(rV) && tV(rV) && (EV.isShadow = !0), EV.type === yV.Element && "iframe" === EV.tagName && function(VV, GV, FV) {
+         const kV = VV.contentWindow;
+         if (!kV) return;
+         let iV, lV = !1;
+         try {
+           iV = kV.document.readyState
+         } catch (KV) {
+           return
+         }
+         if ("complete" !== iV) {
+           const kV = setTimeout((() => {
+             lV || (GV(), lV = !0)
+           }), FV);
+           return void VV.addEventListener("load", (() => {
+             clearTimeout(kV), lV = !0, GV()
+ ... (48 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1140-L1144` → after: `L906-L933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L906-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L906-L933) · [Before (L1140-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1140-L1144)

```diff
-       }));
-       const Qk = new Set;
-       for (const {
-           id: hk,
-           parentId: ck
+       }(VV, (() => {
+         if (TV) {
+           const GV = yG(VV, {
+             doc: FV,
+             mirror: kV,
+             blockClass: iV,
+             blockSelector: lV,
+             needsMask: mV,
+             maskTextClass: fV,
+             maskTextSelector: KV,
+             skipChild: !1,
+             inlineStylesheet: dV,
+             maskInputOptions: XV,
+             maskTextFn: MV,
+             maskInputFn: LV,
+             slimDOMOptions: jV,
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1146-L1147` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L935) · [Before (L1146-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1146-L1147)

```diff
-         of Gk) "number" === typeof ck && mk.has(ck) && Qk.add(hk);
-       return Qk
+       }), cV), EV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1149-L1162` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L937) · [Before (L1149-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1149-L1162)

```diff
-     const Ym = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
+     const IG = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1164-L1167` → after: `L939-L945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L939-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L939-L945) · [Before (L1164-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1164-L1167)

```diff
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
+         postcssPlugin: "postcss-custom-selectors",
+         prepare: () => ({
+           postcssPlugin: "postcss-custom-selectors",
+           AtRule: function(VV) {
+             VV.params.match(IG) && (VV.params = VV.params.replace(IG, "$1-$2"))
+           }
+         })
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1169-L1174` → after: `L947-L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L947-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L947-L959) · [Before (L1169-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1169-L1174)

```diff
-       Km = "(min-width: 0px)",
-       bm = "(not (min-width: 0px))",
-       tm = /@media\b[^{;]*/gi,
-       Bm = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       Nm = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       Wm = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+       XG = {
+         postcssPlugin: "postcss-hover-classes",
+         prepare: function() {
+           const VV = [];
+           return {
+             Rule: function(GV) {
+               -1 === VV.indexOf(GV) && (VV.push(GV), GV.selectors.forEach((function(VV) {
+                 VV.includes(":hover") && (GV.selector += ",\n" + VV.replace(/:hover/g, ".\\:hover"))
+               })))
+             }
+           }
+         }
+       };
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1177-L1180` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L962) · [Before (L1177-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1177-L1180)

```diff
-       const mk = kk.attributes,
-         Gk = null === mk || void 0 === mk ? void 0 : mk.rel,
-         Qk = null === mk || void 0 === mk ? void 0 : mk.href;
-       return "link" === kk.tagName && "string" === typeof Gk && Gk.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Qk ? Qk : null
+       return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1184-L1197` → after: `L966-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L966-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L966-L981) · [Before (L1184-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1184-L1197)

```diff
-       const mk = new Map;
-       wm(kk, (kk => {
-         const Gk = Vm(kk);
-         null !== Gk && mk.set(kk.id, Gk)
-       }));
-       const Gk = new Map;
-       for (const hk of kk) {
-         const kk = hk.data;
-         if (hk.type === wk.d.IncrementalSnapshot && (null === kk || void 0 === kk ? void 0 : kk.source) === wk.h.Mutation)
-           for (const hk of null !== (Qk = kk.attributes) && void 0 !== Qk ? Qk : []) {
-             var Qk;
-             const kk = hk.attributes._cssText,
-               ck = mk.get(hk.id);
-             "string" !== typeof kk || void 0 === ck || Gk.has(ck) || Gk.set(ck, kk)
+       if (VV.__esModule) return VV;
+       var GV = VV.default;
+       if ("function" == typeof GV) {
+         var FV = function VV() {
+           return this instanceof VV ? Reflect.construct(GV, arguments, this.constructor) : GV.apply(this, arguments)
+         };
+         FV.prototype = GV.prototype
+       } else FV = {};
+       return Object.defineProperty(FV, "__esModule", {
+         value: !0
+       }), Object.keys(VV).forEach((function(GV) {
+         var kV = Object.getOwnPropertyDescriptor(VV, GV);
+         Object.defineProperty(FV, GV, kV.get ? kV : {
+           enumerable: !0,
+           get: function() {
+             return VV[GV]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1199-L1200` → after: `L983-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L983-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L983-L984) · [Before (L1199-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1199-L1200)

```diff
-       }
-       return Gk
+         })
+       })), FV
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1203-L1238` → after: `L990-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L990-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L990-L1021) · [Before (L1203-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1203-L1238)

```diff
-     function Am(kk, mk, Gk) {
-       var Qk;
-       if ("string" === typeof kk) {
-         if (!mk) return kk;
-         const Qk = function(kk) {
-           return kk.replace(Nm, "$1-webkit-mask-clip: $3; $2")
-         }(kk);
-         return null === Gk.pointer ? Qk : function(kk, mk) {
-           return kk.replace(tm, (kk => kk.replace(Bm, ((kk, Gk, Qk) => {
-             const hk = Gk.toLowerCase(),
-               ck = Ym[mk][hk];
-             if (void 0 === Qk) return "none" === ck ? bm : Km;
-             const xk = Qk.toLowerCase();
-             return Om[hk].includes(xk) ? xk === ck ? Km : bm : kk
-           }))))
-         }(Qk, Gk.pointer)
- ... (20 more removed lines; see GitHub link above)
+     function eG() {
+       if (jG) return RG.exports;
+       jG = 1;
+       var VV = String,
+         GV = function() {
+           return {
+             isColorSupported: !1,
+             reset: VV,
+             bold: VV,
+             dim: VV,
+             italic: VV,
+             underline: VV,
+             inverse: VV,
+             hidden: VV,
+             strikethrough: VV,
+             black: VV,
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1240-L1252` → after: `L1023-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1023-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1023-L1024) · [Before (L1240-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1240-L1252)

```diff
-         }(kk, Gk),
-         {
-           id: ck
-         } = hk,
-         xk = "number" === typeof ck && Gk.styleTextIds.has(ck);
-       let Hk = null;
-       for (const [Jk, dk] of Object.entries(hk)) {
-         const kk = Am(dk, Wm.has(Jk) || xk && ("textContent" === Jk || "value" === Jk), Gk);
-         kk !== dk && (Hk ??= {
-           ...hk
-         }, Hk[Jk] = kk)
-       }
-       return null !== (Qk = Hk) && void 0 !== Qk ? Qk : hk
+         };
+       return RG.exports = GV(), RG.exports.createColors = GV, RG.exports
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1254-L1341` → after: `L1026-L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1026-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1026-L1067) · [Before (L1254-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1254-L1341)

```diff
-     const ym = "brv-styles",
-       Fm = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
-       fm = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
-     class rm {
-       static create(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
-         if (!mk.some((kk => kk.type === wk.d.FullSnapshot))) return null;
-         const Jk = function(kk, mk) {
-           const Gk = {
-             sheets: zm(kk),
-             styleTextIds: Em(kk),
-             pointer: mk
-           };
-           return kk.map((kk => {
-             if (kk.type !== wk.d.FullSnapshot && kk.type !== wk.d.IncrementalSnapshot) return kk;
-             const mk = Am(kk.data, !1, Gk);
-             return mk === kk.data ? kk : {
- ... (72 more removed lines; see GitHub link above)
+     const gG = LG(Object.freeze(Object.defineProperty({
+       __proto__: null,
+       default: {}
+     }, Symbol.toStringTag, {
+       value: "Module"
+     })));
+     var YG, wG;
+ 
+     function oG() {
+       if (wG) return YG;
+       wG = 1;
+       let VV = eG(),
+         GV = gG;
+       class FV extends Error {
+         constructor(VV, GV, kV, iV, lV, fV) {
+           super(VV), this.name = "CssSyntaxError", this.reason = VV, lV && (this.file = lV), iV && (this.source = iV), fV && (this.plugin = fV), "undefined" !== typeof GV && "undefined" !== typeof kV && ("number" === typeof GV ? (this.line = GV, this.column = kV) : (this.line = G … [truncated]
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1343-L1346` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1069-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1069-L1075) · [Before (L1343-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1343-L1346)

```diff
-             return null
-           }(kk, this.canvasSelectors),
-           Gk = this.videoLayer.element;
-         null !== mk ? (Gk.previousSibling !== mk && mk.after(Gk), Gk.style.display = "", Gk.style.left = `${mk.offsetLeft}px`, Gk.style.top = `${mk.offsetTop}px`, Gk.style.width = `${mk.offsetWidth}px`, Gk.style.height = `${mk.offsetHeight}px`) : Gk.style.display = "none"
+             return " " + lV(kV) + VV
+           })).join("\n")
+         }
+         toString() {
+           let VV = this.showSourceCode();
+           return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
+         }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1349-L1374` → after: `L1079-L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1079-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1079-L1082) · [Before (L1349-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1349-L1374)

```diff
-     const sm = {
-       width: 1280,
-       height: 720
-     };
-     class kG {
-       constructor(kk, mk) {
-         this.root = kk, this.onViewportChanged = mk, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", kk.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(kk)
-       }
-       setViewport(kk) {
-         var mk;
-         null === kk || kk.width <= 0 || kk.height <= 0 || kk.width === (null === (mk = this.viewport) || void 0 === mk ? void 0 : mk.width) && kk.height === this.viewport.height || (this.viewport = kk, this.element.style.width = `${kk.width}px`, this.element.style.height = `${kk. … [truncated]
-       }
-       destroy() {
-         this.resizeObserver.disconnect(), this.element.remove()
- ... (10 more removed lines; see GitHub link above)
+     var OG, tG, qG, AG, TG, cG, pG, aG, BG, mG, DG, CG, UG, JG, EG, uG, rG, ZG, WG, vG, SG, PG, HG, nG, xG, sG, NG, zG, bG, hG, QG, VF, GF, FF, kF, iF, lF, fF, KF, yF, IF, dF, XF, MF, LF, jF, RF, eF, gF, YF, wF, oF, OF, tF = {};
+ 
+     function qF() {
+       return OG || (OG = 1, tF.isClean = Symbol("isClean"), tF.my = Symbol("my")), tF
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1376-L1421` → after: `L1084-L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1084-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1084-L1112) · [Before (L1376-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1376-L1421)

```diff
-     class mG {
-       constructor(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qm;
-         this.urls = void 0, this.urls = new cm(kk, "video URLs", mk, Gk)
-       }
-       reset(kk) {
-         this.urls.reset(kk.flatMap((kk => {
-           var mk;
-           return null !== (mk = function(kk) {
-             return "url" in kk ? null === kk.url ? null : {
-               sequence: kk.sequence,
-               url: kk.url
-             } : void 0 === kk.partUrls ? null : {
-               sequence: kk.sequence,
-               partUrls: kk.partUrls
- ... (30 more removed lines; see GitHub link above)
+ 
+     function AF() {
+       if (qG) return tG;
+       qG = 1;
+       const VV = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+ ... (13 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1424-L1492` → after: `L1115-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1115-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1115-L1249) · [Before (L1424-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1424-L1492)

```diff
-       })()))), Qk.slice(0, hk)
-     }
- 
-     function QG(kk) {
-       const mk = [];
-       let Gk = 0;
-       for (const Zk of kk) mk.push(Gk), Gk += Zk.byteLength;
-       let Qk = 0;
-       const hk = Gk => {
-           for (; mk[Qk] > Gk;) Qk--;
-           for (; Qk + 1 < mk.length && mk[Qk + 1] <= Gk;) Qk++;
-           return kk[Qk][Gk - mk[Qk]]
-         },
-         ck = kk => hk(kk) * 2 ** 24 + 65536 * hk(kk + 1) + 256 * hk(kk + 2) + hk(kk + 3);
-       let xk = 0,
-         Hk = !1,
- ... (53 more removed lines; see GitHub link above)
+         beforeAfter(VV, GV) {
+           let FV;
+           FV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === GV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
+           let kV = VV.parent,
+             iV = 0;
+           for (; kV && "root" !== kV.type;) iV += 1, kV = kV.parent;
+           if (FV.includes("\n")) {
+             let GV = this.raw(VV, null, "indent");
+             if (GV.length)
+               for (let VV = 0; VV < iV; VV++) FV += GV
+           }
+           return FV
+         }
+         block(VV, GV) {
+           let FV, kV = this.raw(VV, "between", "beforeOpen");
+           this.builder(GV + kV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), FV = this.raw(VV, "after")) : FV = this.raw(VV, "after", "emptyBody"), FV && this.builder(FV), this.builder("}", VV, "end")
+ ... (119 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1496-L1511` → after: `L1254-L1257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1254-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1254-L1257) · [Before (L1496-L1511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1496-L1511)

```diff
-     function xG(kk, mk) {
-       return `${kk}/${mk}`
-     }
- 
-     function HG(kk) {
-       const mk = function(kk) {
-         return kk.map(((mk, Gk) => {
-           const Qk = kk[Gk + 1];
-           return void 0 === Qk ? mk.endMs : Math.min(mk.endMs, Qk.startMs)
-         }))
-       }(kk);
-       return kk.map(((kk, Gk) => ({
-         ...kk,
-         endMs: mk[Gk]
-       }))).filter((kk => kk.endMs > kk.startMs))
-     }
+     function TF() {
+       if (TG) return AG;
+       TG = 1;
+       let VV = AF();
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1513-L1523` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1259-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1259-L1260) · [Before (L1513-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1513-L1523)

```diff
-     function JG(kk, mk) {
-       let Gk = 0,
-         Qk = kk.length - 1;
-       for (; Gk <= Qk;) {
-         const hk = Gk + Qk >> 1,
-           ck = kk[hk];
-         if (mk < ck.startMs) Qk = hk - 1;
-         else {
-           if (!(mk >= ck.endMs)) return ck;
-           Gk = hk + 1
-         }
+       function GV(GV, FV) {
+         new VV(FV).stringify(GV)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1525-L1529` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1262) · [Before (L1525-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1525-L1529)

```diff
-       return null
-     }
- 
-     function dG(kk, mk) {
-       return (mk - kk.startMs) / 1e3
+       return AG = GV, GV.default = GV, AG
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1532-L1534` → after: `L1265-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1265-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1265-L1271) · [Before (L1532-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1532-L1534)

```diff
-     function ZG(kk) {
-       return Math.max(.4, .1 * kk)
-     }
+     function cF() {
+       if (pG) return cG;
+       pG = 1;
+       let {
+         isClean: VV,
+         my: GV
+       } = qF(), FV = oG(), kV = AF(), iV = TF();
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1536-L1559` → after: `L1273-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1273-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1273-L1280) · [Before (L1536-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1536-L1559)

```diff
-     function jG(kk) {
-       return Math.max(.0625, Math.min(16, kk))
-     }
-     class MG {
-       constructor(kk, mk, Gk, Qk, hk, ck, xk) {
-         this.still = mk, this.clock = Gk, this.frameDurationS = Qk, this.wallNowMs = hk, this.onLoadFailed = xk, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new cG, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HG(kk), this.segmentUrls = new mG(ck), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
-       get visible() {
- ... (8 more removed lines; see GitHub link above)
+       function lV(VV, GV) {
+         let FV = new VV.constructor;
+         for (let kV in VV) {
+           if (!Object.prototype.hasOwnProperty.call(VV, kV)) continue;
+           if ("proxyCache" === kV) continue;
+           let iV = VV[kV],
+             fV = typeof iV;
+           "parent" === kV && "object" === fV ? GV && (FV[kV] = GV) : "source" === kV ? FV[kV] = iV : Array.isArray(iV) ? FV[kV] = iV.map((VV => lV(VV, FV))) : ("object" === fV && null !== iV && (iV = lV(iV)), FV[kV] = iV)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1562-L1589` → after: `L1284-L1292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1284-L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1284-L1292) · [Before (L1562-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1562-L1589)

```diff
-       failedAt(kk) {
-         const mk = JG(this.segments, kk);
-         return null !== mk && this.failed.has(mk.sequence)
-       }
-       replaceSegments(kk, mk) {
-         for (const Gk of this.slots.values()) this.release(Gk);
-         this.slots.clear(), this.failed.clear(), this.segments = HG(kk), this.segmentUrls.reset(this.segments), this.still = mk
-       }
-       update(kk) {
-         var mk, Gk;
-         this.segmentUrls.update(this.segments, kk, this.clock.speed);
-         const Qk = JG(this.segments, kk),
-           hk = function(kk, mk) {
-             const Gk = kk.find((kk => kk.startMs > mk));
-             return void 0 === Gk ? null : Gk.startMs - mk <= ("parts" in Gk ? 15e3 : 8e3) ? Gk : null
-           }(this.segments, kk);
- ... (12 more removed lines; see GitHub link above)
+       class fV {
+         constructor() {
+           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[VV] = !1, this[GV] = !0;
+           for (let VV in FV)
+             if ("nodes" === VV) {
+               this.nodes = [];
+               for (let GV of FV[VV]) "function" === typeof GV.clone ? this.append(GV.clone()) : this.append(GV)
+             } else this[VV] = FV[VV]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1591-L1605` → after: `L1294-L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1294-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1294-L1299) · [Before (L1591-L1605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: kk,
-           sumAbsDriftMs: mk,
-           maxAbsDriftMs: Gk,
-           withinOneFrame: Qk,
-           seeks: hk
-         } = this.stats;
-         return {
-           frames: kk,
-           meanAbsDriftMs: 0 === kk ? 0 : mk / kk,
-           maxAbsDriftMs: Gk,
-           withinOneFrame: 0 === kk ? 1 : Qk / kk,
-           seeks: hk
+         addToError(VV) {
+           if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
+             let GV = this.source;
+             VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${GV.input.from}:${GV.start.line}:${GV.start.column}$&`)
+           }
+           return VV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1607-L1614` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1301-L1302) · [Before (L1607-L1614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1607-L1614)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         after(VV) {
+           return this.parent.insertAfter(this, VV), this
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1616-L1655` → after: `L1304-L1348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1304-L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1304-L1348) · [Before (L1616-L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1616-L1655)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const kk of this.slots.values()) this.release(kk);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(kk, mk) {
-         const {
-           video: Gk
-         } = kk;
-         if (Gk.seeking) return;
-         const {
-           playing: Qk,
-           speed: hk
- ... (24 more removed lines; see GitHub link above)
+         assign() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           for (let GV in VV) this[GV] = VV[GV];
+           return this
+         }
+         before(VV) {
+           return this.parent.insertBefore(this, VV), this
+         }
+         cleanRaws(VV) {
+           delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
+         }
+         clone() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+             GV = lV(this);
+           for (let FV in VV) GV[FV] = VV[FV];
+           return GV
+ ... (29 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1657-L1658` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1350-L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1350-L1351) · [Before (L1657-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1657-L1658)

```diff
-             kind: "rate",
-             playbackRate: jG(Math.max(.5 * hk, Math.min(1.5 * hk, Hk)))
+             get: (VV, GV) => "proxyOf" === GV ? VV : "root" === GV ? () => VV.root().toProxy() : VV[GV],
+             set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "prop" !== GV && "value" !== GV && "name" !== GV && "params" !== GV && "important" !== GV && "text" !== GV || VV.markDirty()), !0)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1660-L1756` → after: `L1353-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1353-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1353-L1482) · [Before (L1660-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1660-L1756)

```diff
-         }({
-           targetS: mk,
-           currentS: Gk.currentTime,
-           playing: ck,
-           speed: hk,
-           frameDurationS: this.frameDurationS
-         });
-         if ("seek" === xk.kind) {
-           const mk = this.seekLatencyS * hk,
-             Hk = Qk ? ck ? Math.min(mk, ZG(hk) / 2) : mk : 0;
-           kk.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, ck && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Gk.currentTime = Math.max(0, xk.mediaTimeS + Hk)
-         } else "rate" === xk.kind && Math.abs(Gk.playbackRate - xk.playbackRate) > .001 && (Gk.playbackRate = xk.playbackRate);
-         ck && Gk.paused && Gk.currentTime < Gk.duration ? (Gk.playbackRate = jG(hk), Gk.play().catch((kk => {
-           console.warn("Replay video refused to play.", kk)
-         }))) : ck || Gk.paused || Gk.pause()
-       }
- ... (81 more removed lines; see GitHub link above)
+         }
+         markDirty() {
+           if (this[VV]) {
+             this[VV] = !1;
+             let GV = this;
+             for (; GV = GV.parent;) GV[VV] = !1
+           }
+         }
+         next() {
+           if (!this.parent) return;
+           let VV = this.parent.index(this);
+           return this.parent.nodes[VV + 1]
+         }
+         positionBy(VV, GV) {
+           let FV = this.source.start;
+           if (VV.index) FV = this.positionInside(VV.index, GV);
+ ... (114 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1759-L1814` → after: `L1486-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1486-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1486-L1496) · [Before (L1759-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1759-L1814)

```diff
-     const nG = 1 / 30,
-       eG = ["#noa-canvas", "#noa-container"];
-     class XG {
-       constructor(kk, mk) {
-         var Gk, Qk, hk, ck, xk, Hk, Jk, dk;
-         let Zk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.kM);
-           const kk = performance.now();
-           this.applySkips();
-           const mk = this.clock.timeMs();
-           this.annotations.update(mk, this.clock.speed), this.videoLayer.update(mk), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(mk)) : this.domLayer.update(mk, this.clock.playing, kk);
-           const Gk = this.getState();
-           (null === this.lastState || function(kk, mk) {
-             return Object.keys(kk).some((Gk => "positionMs" === Gk ? Math.floor(kk.positionMs / 1e3) !== Math.floor(mk.positionMs / 1e3) : kk[Gk] !== mk[Gk]))
-           }(Gk, this.lastState)) && this.emitState(Gk)
- ... (40 more removed lines; see GitHub link above)
+ 
+     function pF() {
+       if (BG) return aG;
+       BG = 1;
+       let VV = cF();
+       class GV extends VV {
+         constructor(VV) {
+           VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
+             ...VV,
+             value: String(VV.value)
+           }), super(VV), this.type = "decl"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1816-L1827` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1498-L1499) · [Before (L1816-L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1816-L1827)

```diff
-       }
-       getState() {
-         const kk = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(kk),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(kk),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1830-L1899` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1502) · [Before (L1830-L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1830-L1899)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
-       togglePlay() {
- ... (54 more removed lines; see GitHub link above)
+       return aG = GV, GV.default = GV, aG
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1904-L1913` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1505-L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1505-L1524) · [Before (L1904-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1904-L1913)

```diff
-     function lG(kk) {
-       let {
-         label: mk,
-         held: Gk,
-         wide: Qk = !1
-       } = kk;
-       return (0, Uk.jsx)("span", {
-         className: `brv-key${Gk?" brv-key-held":""}${Qk?" brv-key-wide":""}`,
-         children: mk
-       })
+     function aF() {
+       if (DG) return mG;
+       DG = 1;
+       return mG = {
+         nanoid: function() {
+           let VV = "",
+             GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; GV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return VV
+         },
+         customAlphabet: function(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let FV = "",
+               kV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GV;
+             for (; kV--;) FV += VV[Math.random() * VV.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1926-L1965` → after: `L1527-L1587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1527-L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1527-L1587) · [Before (L1926-L1965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1926-L1965)

```diff
-     function qG(kk) {
-       const [mk, Gk] = (0, Qk.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, Qk.useEffect)((() => {
-         let mk = 0,
-           Qk = "";
-         const hk = () => {
-           mk = requestAnimationFrame(hk);
-           const ck = kk.timeline.toTime(kk.getPositionMs()),
-             {
-               actions: xk,
-               keys: Hk
-             } = kk.input,
-             Mk = function(kk, mk) {
- ... (24 more removed lines; see GitHub link above)
+     function BF() {
+       if (UG) return CG;
+       UG = 1;
+       let {
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         existsSync: FV,
+         readFileSync: kV
+       } = gG, {
+         dirname: iV,
+         join: lV
+       } = gG;
+       class fV {
+         constructor(VV, GV) {
+           if (!1 === GV.map) return;
+ ... (45 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1967-L1976` → after: `L1589-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1589-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1589-L1603) · [Before (L1967-L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1967-L1976)

```diff
-               }))
-             }(Hk, ck, UG, gG),
-             ek = `${Mk};${nk.map((kk=>Zk(kk))).join(",")}`;
-           ek !== Qk && (Qk = ek, Gk({
-             bits: Mk,
-             presses: nk
-           }))
-         };
-         return hk(), () => {
-           cancelAnimationFrame(mk)
+               }
+             }
+           } else {
+             if (this.inline) return this.decodeInline(this.annotation);
+             if (this.annotation) {
+               let VV = this.annotation;
+               return FV && (VV = lV(iV(FV), VV)), this.loadFile(VV)
+             }
+           }
+         }
+         startWith(VV, GV) {
+           return !!VV && VV.substr(0, GV.length) === GV
+         }
+         withContent() {
+           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1978` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1605-L1606) · [Before (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1978)

```diff
-       }), [kk]), mk
+       }
+       return CG = fV, fV.default = fV, CG
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1981` → after: `L1609-L1611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1609-L1611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1609-L1611) · [Before (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1981)

```diff
-     function CG(kk) {
+     function mF() {
+       if (EG) return JG;
+       EG = 1;
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1983-L2053` → after: `L1613-L1746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1613-L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1613-L1746) · [Before (L1983-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L1983-L2053)

```diff
-         controller: mk,
-         labels: Gk
-       } = kk;
-       const {
-         bits: Qk,
-         presses: hk
-       } = qG(mk), ck = kk => function(kk, mk) {
-         return 0 !== (kk & 1 << xk.indexOf(mk))
-       }(Qk, kk);
-       return (0, Uk.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, Uk.jsx)("div", {
-           className: "brv-input-slot",
-           children: hk.map((kk => {
-             const mk = nk(kk.code);
- ... (55 more removed lines; see GitHub link above)
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         fileURLToPath: FV,
+         pathToFileURL: kV
+       } = gG, {
+         isAbsolute: iV,
+         resolve: lV
+       } = gG, {
+         nanoid: fV
+       } = aF(), KV = gG, yV = oG(), IV = BF(), dV = Symbol("fromOffsetCache"), XV = Boolean(VV && GV), MV = Boolean(lV && iV);
+       class LV {
+         constructor(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (null === VV || "undefined" === typeof VV || "object" === typeof VV && !VV.toString) throw new Error(`PostCSS received ${VV} instead of CSS string`);
+           if (this.css = VV.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, GV.from && (!MV || /^\w+:\/\//.test(GV.from) || iV(GV.from) ? this.file = GV.from : this.file = lV(GV.from)), MV &&  … [truncated]
+ ... (118 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2074` → after: `L1749-L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1749-L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1749-L1751) · [Before (L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2074)

```diff
-     function RG(kk) {
+     function DF() {
+       if (rG) return uG;
+       rG = 1;
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2076-L2084` → after: `L1753-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1753-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1753-L1927) · [Before (L2076-L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2076-L2084)

```diff
-         path: mk
-       } = kk;
-       return (0, Uk.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Uk.jsx)("path", {
-           d: mk
-         })
-       })
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         dirname: FV,
+         relative: kV,
+         resolve: iV,
+         sep: lV
+       } = gG, {
+         pathToFileURL: fV
+       } = gG, KV = mF(), yV = Boolean(VV && GV), IV = Boolean(FV && iV && kV && lV);
+       return uG = class {
+         constructor(VV, GV, FV, kV) {
+           this.stringify = VV, this.mapOpts = FV.map || {}, this.root = GV, this.opts = FV, this.css = kV, this.originalCSS = kV, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = ne … [truncated]
+         }
+         addAnnotation() {
+           let VV;
+ ... (159 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2092-L2105` → after: `L1930-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1930-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1930-L1939) · [Before (L2092-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2092-L2105)

```diff
-     function LG(kk) {
-       let {
-         label: mk,
-         onClick: Gk,
-         children: Qk
-       } = kk;
-       return (0, Uk.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: mk,
-         "aria-label": mk,
-         onClick: Gk,
-         children: Qk
-       })
+     function CF() {
+       if (WG) return ZG;
+       WG = 1;
+       let VV = cF();
+       class GV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "comment"
+         }
+       }
+       return ZG = GV, GV.default = GV, ZG
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2108-L2113` → after: `L1942-L1951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1942-L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1942-L1951) · [Before (L2108-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2108-L2113)

```diff
-     function iG(kk) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === kk ? document.exitFullscreen() : kk.requestFullscreen()).catch((kk => {
-         console.warn("Couldn't toggle fullscreen.", kk)
-       }))
-     }
+     function UF() {
+       if (SG) return vG;
+       SG = 1;
+       let VV, GV, FV, kV, {
+           isClean: iV,
+           my: lV
+         } = qF(),
+         fV = pF(),
+         KV = CF(),
+         yV = cF();
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2115-L2248` → after: `L1953-L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1953-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1953-L2078) · [Before (L2115-L2248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2115-L2248)

```diff
-     function IG(kk) {
-       let {
-         data: mk,
-         className: Gk,
-         autoPlay: hk = !1,
-         options: ck,
-         labels: xk = oG,
-         onController: Hk
-       } = kk;
-       const Jk = (0, Qk.useRef)(null),
-         dk = (0, Qk.useRef)(null),
-         Zk = (0, Qk.useRef)(ck);
-       Zk.current = ck;
-       const jk = (0, Qk.useRef)(hk);
-       jk.current = hk;
-       const Mk = (0, Qk.useRef)(Hk);
- ... (118 more removed lines; see GitHub link above)
+       function IV(VV) {
+         return VV.map((VV => (VV.nodes && (VV.nodes = IV(VV.nodes)), delete VV.source, VV)))
+       }
+ 
+       function dV(VV) {
+         if (VV[iV] = !1, VV.proxyOf.nodes)
+           for (let GV of VV.proxyOf.nodes) dV(GV)
+       }
+       class XV extends yV {
+         append() {
+           for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+           for (let kV of GV) {
+             let VV = this.normalize(kV, this.last);
+             for (let GV of VV) this.proxyOf.nodes.push(GV)
+           }
+           return this.markDirty(), this
+ ... (110 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2250-L2252` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2080) · [Before (L2250-L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2250-L2252)

```diff
-           }(nk, mk, Xk, {
-             root: kk.currentTarget,
-             toggleKeys: Ck
+             return !1 !== kV && GV.walk && (kV = GV.walk(VV)), kV
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2254-L2347` → after: `L2082-L2134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2082-L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2082-L2134) · [Before (L2254-L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2254-L2347)

```diff
-         },
-         children: [(0, Uk.jsxs)("div", {
-           ref: Jk,
-           className: "brv-viewport",
-           onClick: () => {
-             null === nk || void 0 === nk || nk.togglePlay()
-           },
-           children: [null !== Xk && null !== Xk.notice && (0, Uk.jsx)("div", {
-             className: "brv-overlay",
-             children: xk[Xk.notice]
-           }), null !== nk && pk && Pk && (0, Uk.jsx)(CG, {
-             controller: nk,
-             labels: xk
-           })]
-         }), null !== nk && null !== Xk && (0, Uk.jsxs)(Uk.Fragment, {
-           children: [(0, Uk.jsx)(Rk, {
- ... (78 more removed lines; see GitHub link above)
+         }
+         walkAtRules(VV, GV) {
+           return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
+             if ("atrule" === FV.type && VV.test(FV.name)) return GV(FV, kV)
+           })) : this.walk(((FV, kV) => {
+             if ("atrule" === FV.type && FV.name === VV) return GV(FV, kV)
+           })) : (GV = VV, this.walk(((VV, FV) => {
+             if ("atrule" === VV.type) return GV(VV, FV)
+           })))
+         }
+         walkComments(VV) {
+           return this.walk(((GV, FV) => {
+             if ("comment" === GV.type) return VV(GV, FV)
+           }))
+         }
+         walkDecls(VV, GV) {
+ ... (37 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2352-L2386` → after: `L2137-L2146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2137-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2137-L2146) · [Before (L2352-L2386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2352-L2386)

```diff
-     function SG(kk) {
-       let {
-         gameAnalyticsId: mk,
-         recordingId: Gk,
-         userContext: hk,
-         autoPlay: ck
-       } = kk;
-       const {
-         t: xk
-       } = (0, Lk.F)(), [Hk, Jk] = (0, Qk.useState)({
-         status: "loading"
-       }), [dk, Zk] = (0, Qk.useState)(0), jk = (0, Qk.useMemo)((() => function(kk) {
-         return {
-           play: kk("studio:replayPlay"),
-           pause: kk("studio:replayPause"),
-           speed: kk("studio:replaySpeed"),
- ... (19 more removed lines; see GitHub link above)
+     function JF() {
+       if (HG) return PG;
+       HG = 1;
+       let VV, GV, FV = UF();
+       class kV extends FV {
+         constructor(VV) {
+           super({
+             type: "document",
+             ...VV
+           }), this.nodes || (this.nodes = [])
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2388-L2398` → after: `L2148-L2150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2148-L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2148-L2150) · [Before (L2388-L2398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2388-L2398)

```diff
-       }(xk)), [xk]), Mk = (0, Qk.useMemo)((() => ({
-         resourceHosts: vG,
-         loadTelemetryChunk: Sk.z,
-         refreshUrls: async () => (0, Sk.s)(await TG.d.getReplay(hk, mk, Gk)),
-         segmentUrls: {
-           load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, kk, [])).videoSegments,
-           maxSequences: Dk.e
-         },
-         telemetryUrls: {
-           load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, [], kk)).telemetrySegments,
-           maxSequences: Dk.k
+         toResult() {
+           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new VV(new GV, this, FV).stringify()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2400-L2455` → after: `L2152-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2152-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2152-L2157) · [Before (L2400-L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2400-L2455)

```diff
-       })), [mk, Gk]);
-       return (0, Qk.useEffect)((() => {
-         let kk = !1;
-         return Jk({
-           status: "loading"
-         }), (0, Sk.A)({
-           getReplay: () => TG.d.getReplay(hk, mk, Gk),
-           loadDomEvents: Sk.w,
-           onPreparing: () => {
-             Jk({
-               status: "preparing"
-             })
-           },
-           wait: kk => new Promise((mk => {
-             setTimeout(mk, kk)
-           })),
- ... (40 more removed lines; see GitHub link above)
+       }
+       return kV.registerLazyResult = GV => {
+         VV = GV
+       }, kV.registerProcessor = VV => {
+         GV = VV
+       }, PG = kV, kV.default = kV, PG
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2458-L2476` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2160-L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2160-L2166) · [Before (L2458-L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2458-L2476)

```diff
-     function uG(kk) {
-       let {
-         onPlay: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, Lk.F)();
-       return (0, Uk.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": Gk("general:play"),
-         onClick: mk,
-         children: (0, Uk.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, Uk.jsx)(vk.c, {
-             name: "play"
- ... (3 more removed lines; see GitHub link above)
+     function EF() {
+       if (xG) return nG;
+       xG = 1;
+       let VV = {};
+       return nG = function(GV) {
+         VV[GV] || (VV[GV] = !0, "undefined" !== typeof console && console.warn && console.warn(GV))
+       }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2506-L2536` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2169-L2189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2169-L2189) · [Before (L2506-L2536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2506-L2536)

```diff
-     function KG(kk) {
-       let {
-         item: mk,
-         selected: Gk,
-         onSelect: Qk
-       } = kk;
-       const {
-         t: hk
-       } = (0, Lk.F)(), xk = (0, Sk.p)(mk);
-       return (0, Uk.jsxs)("button", {
-         type: "button",
-         className: ck()("StudioReplayListItem", {
-           StudioReplayListItemSelected: Gk
-         }),
-         onClick: Qk,
-         children: [(0, Uk.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+     function uF() {
+       if (NG) return sG;
+       NG = 1;
+       class VV {
+         constructor(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = VV, GV.node && GV.node.source) {
+             let VV = GV.node.rangeBy(GV);
+             this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
+           }
+           for (let FV in GV) this[FV] = GV[FV]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2539-L2564` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2192-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2192-L2216) · [Before (L2539-L2564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2539-L2564)

```diff
-     function bG(kk) {
-       let {
-         gameAnalyticsId: mk,
-         userContext: Gk,
-         availability: Qk
-       } = kk;
-       const {
-         t: hk
-       } = (0, Lk.F)();
-       return "on" === Qk ? (0, Uk.jsx)(tG, {
-         gameAnalyticsId: mk,
-         userContext: Gk
-       }) : "failed" === Qk ? (0, Uk.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, Uk.jsx)(vk.c, {
-           name: "face-dizzy"
- ... (10 more removed lines; see GitHub link above)
+     function rF() {
+       if (bG) return zG;
+       bG = 1;
+       let VV = uF();
+       class GV {
+         constructor(VV, GV, FV) {
+           this.processor = VV, this.messages = [], this.root = GV, this.opts = FV, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(GV) {
+           let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           FV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FV.plugin = this.lastPlugin.postcssPlugin);
+           let kV = new VV(GV, FV);
+           return this.messages.push(kV), kV
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2567-L2599` → after: `L2219-L2235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2219-L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2219-L2235) · [Before (L2567-L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2567-L2599)

```diff
-     function tG(kk) {
-       var mk, Gk;
-       let {
-         gameAnalyticsId: hk,
-         userContext: xk
-       } = kk;
-       const {
-         t: Hk
-       } = (0, Lk.F)(), Jk = function(kk, mk) {
-         const {
-           t: Gk
-         } = (0, Lk.F)(), [hk, ck] = (0, Qk.useState)({
-           status: "loading"
-         });
-         return (0, Qk.useEffect)((() => {
-           let Qk = !1;
- ... (17 more removed lines; see GitHub link above)
+     function ZF() {
+       if (GF) return VF;
+       GF = 1;
+       let VV = UF();
+       class GV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return VF = GV, GV.default = GV, VV.registerAtRule(GV), VF
+ ... (1 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2601-L2606` → after: `L2237-L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2237-L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2237-L2260) · [Before (L2601-L2606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2601-L2606)

```diff
-       function ak(kk) {
-         kk === lk && kk === gk || (Dk.current = null, Pk.current = !0, Ck(!0), pk(kk), Zk((mk => {
-           (0, ik.f)(mk, aG, kk)
-         }), {
-           push: !0
-         }))
+     function WF() {
+       if (kF) return FF;
+       kF = 1;
+       let VV, GV, FV = UF();
+       class kV extends FV {
+         constructor(VV) {
+           super(VV), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(VV, GV, FV) {
+           let kV = super.normalize(VV);
+           if (GV)
+             if ("prepend" === FV) this.nodes.length > 1 ? GV.raws.before = this.nodes[1].raws.before : delete GV.raws.before;
+             else if (this.first !== GV)
+             for (let iV of kV) iV.raws.before = GV.raws.before;
+           return kV
+         }
+ ... (8 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2609-L2613` → after: `L2269-L11240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2269-L11240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2269-L11240) · [Before (L2609-L2613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/335.js#L2609-L2613)

```diff
-       function wk(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         gk !== lk && (Dk.current = gk), Zk((Gk => {
-           (0, ik.f)(Gk, aG, gk), (0, ik.f)(Gk, wG, (0, Sk.h)(kk)), mk && (0, ik.f)(Gk, EG, null)
-         }))
+     function vF() {
+       if (lF) return iF;
+       lF = 1;
+       let VV = {
+         comma: GV => VV.split(GV, [","], !0),
+         space: GV => VV.split(GV, [" ", "\n", "\t"]),
+         split(VV, GV, FV) {
+           let kV = [],
+             iV = "",
+             lV = !1,
+             fV = 0,
+             KV = !1,
+             yV = "",
+             IV = !1;
+           for (let dV of VV) IV ? IV = !1 : "\\" === dV ? IV = !0 : KV ? dV === yV && (KV = !1) : '"' === dV || "'" === dV ? (KV = !0, yV = dV) : "(" === dV ? fV += 1 : ")" === dV ? fV > 0 && (fV -= 1) : 0 === fV && GV.includes(dV) && (lV = !0), lV ? ("" !== iV && kV.push(iV.trim … [truncated]
+           return (FV || "" !== iV) && kV.push(iV.trim()), kV
+ ... (8956 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6) · [Before (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/336.js#L5-L10)

```diff
-   43890: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => vx,
-       h: () => Sx,
-       k: () => ux,
-       m: () => dJ
+   43870: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       PRESET_SOURCES: () => kV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L28-L11240` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L9-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/336.js#L9-L37) · [Before (L28-L11240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/336.js#L28-L11240)

```diff
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       Zk = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       jk = {},
-       Mk = {};
- 
-     function nk(kk) {
-       if (jk[kk]) return jk[kk];
- ... (11197 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/337.js#L5) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/337.js#L4)

```diff
-   43911: (kk, mk, Gk) => {
+   43882: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L7-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/337.js#L7-L24) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/337.js#L6)

```diff
-       PRESET_SOURCES: () => Qk
+       FirebaseError: () => kV.b,
+       SDK_VERSION: () => kV.f,
+       _DEFAULT_ENTRY_NAME: () => kV.h,
+       _addComponent: () => kV.k,
+       _addOrOverwriteComponent: () => kV.m,
+       _apps: () => kV.q,
+       _clearComponents: () => kV.t,
+       _components: () => kV.v,
+       _getProvider: () => kV.x,
+       _registerComponent: () => kV.B,
+       _removeServiceInstance: () => kV.E,
+       deleteApp: () => kV.F,
+       getApp: () => kV.M,
+       getApps: () => kV.I,
+       initializeApp: () => kV.Q,
+       onLog: () => kV.S,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L39` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/337.js#L26-L27) · [Before (L8-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L39)

```diff
-     const Qk = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
- ... (16 more removed lines; see GitHub link above)
+     var kV = FV(43889);
+     (0, kV.W)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/338.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/338.js#L1)

```diff
- /*! For license information please see n07lhx.338.a90d3697.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.338.aa4994e0.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5-L24` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/338.js#L5-L30) · [Before (L5-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/338.js#L5-L24)

```diff
-   43927: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       FirebaseError: () => Qk.b,
-       SDK_VERSION: () => Qk.e,
-       _DEFAULT_ENTRY_NAME: () => Qk.g,
-       _addComponent: () => Qk.i,
-       _addOrOverwriteComponent: () => Qk.k,
-       _apps: () => Qk.l,
-       _clearComponents: () => Qk.o,
-       _components: () => Qk.p,
-       _getProvider: () => Qk.q,
-       _registerComponent: () => Qk.s,
-       _removeServiceInstance: () => Qk.u,
-       deleteApp: () => Qk.y,
-       getApp: () => Qk.D,
-       getApps: () => Qk.B,
- ... (4 more removed lines; see GitHub link above)
+   43900: (VV, GV, FV) => {
+     FV.d(GV, {
+       $: () => gV,
+       A: () => XV,
+       B: () => dV,
+       D: () => MV,
+       H: () => WV,
+       L: () => jV,
+       P: () => eV,
+       T: () => TV,
+       U: () => YV,
+       Y: () => wV,
+       Z: () => RV,
+       cb: () => BV,
+       e: () => LV,
+       f: () => qV,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L27` → after: `L32-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L32-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/338.js#L32-L1233) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L27)

```diff
-     var Qk = Gk(43929);
-     (0, Qk.M)("firebase", "9.23.0", "app")
+     const kV = function(VV) {
+         const GV = [];
+         let FV = 0;
+         for (let kV = 0; kV < VV.length; kV++) {
+           let iV = VV.charCodeAt(kV);
+           iV < 128 ? GV[FV++] = iV : iV < 2048 ? (GV[FV++] = iV >> 6 | 192, GV[FV++] = 63 & iV | 128) : 55296 === (64512 & iV) && kV + 1 < VV.length && 56320 === (64512 & VV.charCodeAt(kV + 1)) ? (iV = 65536 + ((1023 & iV) << 10) + (1023 & VV.charCodeAt(++kV)), GV[FV++] = iV >> 1 … [truncated]
+         }
+         return GV
+       },
+       iV = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (1186 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see n07lhx.339.4b2ee899.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.339.cb394a16.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L30` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L5-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L18) · [Before (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L30)

```diff
-   43939: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => uk,
-       E: () => jk,
-       F: () => Zk,
-       H: () => Mk,
-       I: () => tk,
-       K: () => ek,
-       O: () => Uk,
-       S: () => ik,
-       T: () => lk,
-       X: () => pk,
-       Y: () => Xk,
-       _: () => gk,
-       ab: () => Sk,
-       b: () => nk,
- ... (10 more removed lines; see GitHub link above)
+   43918: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getAnalytics: () => xG,
+       getGoogleAnalyticsClientId: () => bG,
+       initializeAnalytics: () => sG,
+       isSupported: () => NG,
+       logEvent: () => FF,
+       setAnalyticsCollectionEnabled: () => VF,
+       setConsent: () => kF,
+       setCurrentScreen: () => zG,
+       setDefaultEventParameters: () => GF,
+       setUserId: () => hG,
+       setUserProperties: () => QG,
+       settings: () => HG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L32-L438` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L20-L23) · [Before (L32-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L32-L438)

```diff
-     const Qk = function(kk) {
-         const mk = [];
-         let Gk = 0;
-         for (let Qk = 0; Qk < kk.length; Qk++) {
-           let hk = kk.charCodeAt(Qk);
-           hk < 128 ? mk[Gk++] = hk : hk < 2048 ? (mk[Gk++] = hk >> 6 | 192, mk[Gk++] = 63 & hk | 128) : 55296 === (64512 & hk) && Qk + 1 < kk.length && 56320 === (64512 & kk.charCodeAt(Qk + 1)) ? (hk = 65536 + ((1023 & hk) << 10) + (1023 & kk.charCodeAt(++Qk)), mk[Gk++] = hk >> 1 … [truncated]
-         }
-         return mk
-       },
-       hk = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (391 more removed lines; see GitHub link above)
+     var kV = FV(43889),
+       iV = FV(43909),
+       lV = FV(43900),
+       fV = FV(43897);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L539-L583` → after: `L124-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L124-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L124-L129) · [Before (L539-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L539-L583)

```diff
-     class Rk {
-       constructor(kk) {
-         this.container = kk
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((kk => {
-           if (function(kk) {
-               const mk = kk.getComponent();
-               return "VERSION" === (null === mk || void 0 === mk ? void 0 : mk.type)
-             }(kk)) {
-             const mk = kk.getImmediate();
-             return `${mk.library}/${mk.version}`
-           }
-           return null
-         })).filter((kk => kk)).join(" ")
-       }
- ... (29 more removed lines; see GitHub link above)
+     const qV = "@firebase/installations",
+       AV = "0.6.4",
+       TV = 1e4,
+       cV = `w:${AV}`,
+       pV = "FIS_v2",
+       aV = 36e5,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L585-L610` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L131-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L131-L136) · [Before (L585-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L585-L610)

```diff
-         [Pk]: "fire-core",
-         [Ik]: "fire-core-compat",
-         [vk]: "fire-analytics",
-         [Tk]: "fire-analytics-compat",
-         [uk]: "fire-app-check",
-         [Sk]: "fire-app-check-compat",
-         [Dk]: "fire-auth",
-         [ak]: "fire-auth-compat",
-         [wk]: "fire-rtdb",
-         [Ek]: "fire-rtdb-compat",
-         [Yk]: "fire-fn",
-         [Ok]: "fire-fn-compat",
-         [Kk]: "fire-iid",
-         [bk]: "fire-iid-compat",
-         [tk]: "fire-fcm",
-         [Bk]: "fire-fcm-compat",
- ... (10 more removed lines; see GitHub link above)
+         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
+         "not-registered": "Firebase Installation is not registered.",
+         "installation-not-found": "Firebase Installation not found.",
+         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
+         "app-offline": "Could not process request. Application offline.",
+         "delete-pending-registration": "Can't delete installation while there is a pending registration request."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L612-L613` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L138) · [Before (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L612-L613)

```diff
-       mm = new Map,
-       Gm = new Map;
+       mV = new lV.f("installations", "Installations", BV);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L615-L620` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L140-L141) · [Before (L615-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L615-L620)

```diff
-     function Qm(kk, mk) {
-       try {
-         kk.container.vGk(mk)
-       } catch (Gk) {
-         ik.debug(`Component ${mk.name} failed to register with FirebaseApp ${kk.name}`, Gk)
-       }
+     function DV(VV) {
+       return VV instanceof lV.h && VV.code.includes("request-failed")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L623-L624` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L144-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L144-L148) · [Before (L623-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L623-L624)

```diff
-     function hm(kk, mk) {
-       kk.container.addOrOverwriteComponent(mk)
+     function CV(VV) {
+       let {
+         projectId: GV
+       } = VV;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${GV}/installations`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L628-L632` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L152-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L152-L158) · [Before (L628-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L628-L632)

```diff
-       const mk = kk.name;
-       if (Gm.has(mk)) return ik.debug(`There were multiple attempts to register component ${mk}.`), !1;
-       Gm.set(mk, kk);
-       for (const Gk of mm.values()) Qm(Gk, kk);
-       return !0
+       return {
+         token: VV.token,
+         requestStatus: 2,
+         expiresIn: (GV = VV.expiresIn, Number(GV.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var GV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L634-L639` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L160-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L160-L167) · [Before (L634-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L634-L639)

```diff
- 
-     function xm(kk, mk) {
-       const Gk = kk.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return Gk && Gk.triggerHeartbeat(), kk.container.getProvider(mk)
+     async function JV(VV, GV) {
+       const FV = (await GV.json()).error;
+       return mV.create("request-failed", {
+         requestName: VV,
+         serverCode: FV.code,
+         serverMessage: FV.message,
+         serverStatus: FV.status
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L642-L644` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L170-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L170-L178) · [Before (L642-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L642-L644)

```diff
-     function Hm(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sk;
-       xm(kk, mk).clearInstance(Gk)
+     function EV(VV) {
+       let {
+         apiKey: GV
+       } = VV;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": GV
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L647-L648` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L181-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L181-L188) · [Before (L647-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L647-L648)

```diff
-     function Jm() {
-       Gm.clear()
+     function uV(VV, GV) {
+       let {
+         refreshToken: FV
+       } = GV;
+       const kV = EV(VV);
+       return kV.append("Authorization", function(VV) {
+         return `${pV} ${VV}`
+       }(FV)), kV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L650-L696` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L190-L192) · [Before (L650-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L650-L696)

```diff
-     const dm = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       Zm = new ck.c("app", "Firebase", dm);
-     class jm {
-       constructor(kk, mk, Gk) {
- ... (31 more removed lines; see GitHub link above)
+     async function rV(VV) {
+       const GV = await VV();
+       return GV.status >= 500 && GV.status < 600 ? VV() : GV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L701-L727` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L196-L198) · [Before (L701-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L701-L727)

```diff
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Gk = kk;
-       if ("object" !== typeof mk) {
-         mk = {
-           name: mk
-         }
-       }
-       const hk = Object.assign({
-           name: sk,
-           automaticDataCollectionEnabled: !1
-         }, mk),
-         xk = hk.name;
-       if ("string" !== typeof xk || !xk) throw Zm.create("bad-app-name", {
-         appName: String(xk)
-       });
-       if (Gk || (Gk = (0, ck.E)()), !Gk) throw Zm.create("no-options");
- ... (11 more removed lines; see GitHub link above)
+       return new Promise((GV => {
+         setTimeout(GV, VV)
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L731-L737` → after: `L203-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L203-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L203-L214) · [Before (L731-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L731-L737)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sk;
-       const mk = mm.get(kk);
-       if (!mk && kk === sk && (0, ck.E)()) return nm();
-       if (!mk) throw Zm.create("no-app", {
-         appName: kk
-       });
-       return mk
+       try {
+         const VV = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(VV), VV[0] = 112 + VV[0] % 16;
+         const GV = function(VV) {
+           const GV = (FV = VV, btoa(String.fromCharCode(...FV)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var FV;
+           return GV.substr(0, 22)
+         }(VV);
+         return WV.test(GV) ? GV : ""
+       } catch (VV) {
+         return ""
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L740-L745` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L217-L218) · [Before (L740-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L740-L745)

```diff
-     function Xm() {
-       return Array.from(mm.values())
-     }
-     async function Um(kk) {
-       const mk = kk.name;
-       mm.has(mk) && (mm.delete(mk), await Promise.all(kk.container.getProviders().map((kk => kk.delete()))), kk.isDeleted = !0)
+     function SV(VV) {
+       return `${VV.appName}!${VV.appId}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L748-L761` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L222-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L222-L232) · [Before (L748-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L748-L761)

```diff
-     function gm(kk, mk, Gk) {
-       var hk;
-       let ck = null !== (hk = km[kk]) && void 0 !== hk ? hk : kk;
-       Gk && (ck += `-${Gk}`);
-       const xk = ck.match(/\s|\//),
-         Hk = mk.match(/\s|\//);
-       if (xk || Hk) {
-         const kk = [`Unable to register library "${ck}" with version "${mk}":`];
-         return xk && kk.push(`library name "${ck}" contains illegal characters (whitespace or "/")`), xk && Hk && kk.push("and"), Hk && kk.push(`version name "${mk}" contains illegal characters (whitespace or "/")`), void ik.warn(kk.join(" "))
-       }
-       cm(new Qk.i(`${ck}-version`, (() => ({
-         library: ck,
-         version: mk
-       })), "VERSION"))
+     function HV(VV, GV) {
+       const FV = SV(VV);
+       nV(FV, GV),
+         function(VV, GV) {
+           const FV = sV();
+           FV && FV.postMessage({
+             key: VV,
+             fid: GV
+           });
+           NV()
+         }(FV, GV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L765-L766` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L236-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L236-L238) · [Before (L765-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L765-L766)

```diff
-       if (null !== kk && "function" !== typeof kk) throw Zm.create("invalid-log-argument");
-       (0, hk.i)(kk, mk)
+       const FV = PV.get(VV);
+       if (FV)
+         for (const kV of FV) kV(GV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L769-L770` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L242-L245) · [Before (L769-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L769-L770)

```diff
-     function pm(kk) {
-       (0, hk.h)(kk)
+     function sV() {
+       return !xV && "BroadcastChannel" in self && (xV = new BroadcastChannel("[Firebase] FID Change"), xV.onmessage = VV => {
+         nV(VV.data.key, VV.data.fid)
+       }), xV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L772` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L247-L251) · [Before (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L772)

```diff
-     const qm = "firebase-heartbeat-store";
+ 
+     function NV() {
+       0 === PV.size && xV && (xV.close(), xV = null)
+     }
+     const zV = "firebase-installations-store";
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L786-L788` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L265-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L265-L267) · [Before (L786-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L786-L788)

```diff
-           Qk(Uk(xk.result), kk.oldVersion, kk.newVersion, Uk(xk.transaction), kk)
-         })), Gk && xk.addEventListener("blocked", (kk => Gk(kk.oldVersion, kk.newVersion, kk))), Hk.then((kk => {
-           ck && kk.addEventListener("close", (() => ck())), hk && kk.addEventListener("versionchange", (kk => hk(kk.oldVersion, kk.newVersion, kk)))
+           kV(gV(fV.result), VV.oldVersion, VV.newVersion, gV(fV.transaction))
+         })), FV && fV.addEventListener("blocked", (() => FV())), KV.then((VV => {
+           lV && VV.addEventListener("close", (() => lV())), iV && VV.addEventListener("versionchange", (() => iV()))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L790` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L269) · [Before (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L790)

```diff
-       }("firebase-heartbeat-database", 1, {
+       }("firebase-installations-database", 1, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L794-L798` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L273) · [Before (L794-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L794-L798)

```diff
-       }).catch((kk => {
-         throw Zm.create("idb-open", {
-           originalErrorMessage: kk.message
-         })
-       }))), Cm
+       })), bV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L801-L813` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L276-L280) · [Before (L801-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L801-L813)

```diff
-       try {
-         const Gk = (await om()).transaction(qm, "readwrite"),
-           Qk = Gk.objectStore(qm);
-         await Qk.put(mk, Pm(kk)), await Gk.done
-       } catch (Gk) {
-         if (Gk instanceof ck.d) ik.warn(Gk.message);
-         else {
-           const kk = Zm.create("idb-set", {
-             originalErrorMessage: null === Gk || void 0 === Gk ? void 0 : Gk.message
-           });
-           ik.warn(kk.message)
-         }
-       }
+       const FV = SV(VV),
+         kV = (await hV()).transaction(zV, "readwrite"),
+         iV = kV.objectStore(zV),
+         lV = await iV.get(FV);
+       return await iV.put(GV, FV), await kV.done, lV && lV.fid === GV.fid || HV(VV, GV.fid), GV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L815-L817` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L282-L285) · [Before (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L815-L817)

```diff
- 
-     function Pm(kk) {
-       return `${kk.name}!${kk.options.appId}`
+     async function VG(VV) {
+       const GV = SV(VV),
+         FV = (await hV()).transaction(zV, "readwrite");
+       await FV.objectStore(zV).delete(GV), await FV.done
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L819-L851` → after: `L287-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L287-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L287-L310) · [Before (L819-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L819-L851)

```diff
-     class Lm {
-       constructor(kk) {
-         this.container = kk, this._heartbeatsCache = null;
-         const mk = this.container.getProvider("app").getImmediate();
-         this.SGk = new Im(mk), this._heartbeatsCachePromise = this.SGk.read().then((kk => (this._heartbeatsCache = kk, kk)))
-       }
-       async triggerHeartbeat() {
-         const kk = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           mk = im();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== mk && !this._heartbeatsCache.heartbeats.some((kk => kk.date === mk))) return this._heartbeatsCache.heartbeats.push({
-           date: mk,
-           agent: kk
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((kk => {
-           const mk = new Date(kk.date).valueOf();
-           return Date.now() - mk <= 2592e6
-         })), this.SGk.overwrite(this._heartbeatsCache)
- ... (17 more removed lines; see GitHub link above)
+     async function GG(VV, GV) {
+       const FV = SV(VV),
+         kV = (await hV()).transaction(zV, "readwrite"),
+         iV = kV.objectStore(zV),
+         lV = await iV.get(FV),
+         fV = GV(lV);
+       return void 0 === fV ? await iV.delete(FV) : await iV.put(fV, FV), await kV.done, !fV || lV && lV.fid === fV.fid || HV(VV, fV.fid), fV
+     }
+     async function FG(VV) {
+       let GV;
+       const FV = await GG(VV.appConfig, (FV => {
+         const kV = function(VV) {
+             const GV = VV || {
+               fid: vV(),
+               registrationStatus: 0
+             };
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L860` → after: `L313-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L313-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L313-L370) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L860)

```diff
-               Qk = Qk.slice(1)
+               const FV = {
+                   fid: GV.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 kV = async function(VV, GV) {
+                   try {
+                     const FV = await async function(VV, GV) {
+                       let {
+                         appConfig: FV,
+                         heartbeatServiceProvider: kV
+                       } = VV, {
+                         fid: iV
+                       } = GV;
+                       const lV = CV(FV),
+                         fV = EV(FV),
+ ... (42 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L862-L864` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L372-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L372-L376) · [Before (L862-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: Gk,
-               unsentEntries: Qk
+             return 1 === GV.registrationStatus ? {
+               installationEntry: GV,
+               registrationPromise: kG(VV)
+             } : {
+               installationEntry: GV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L866-L871` → after: `L378-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L378-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L378-L385) · [Before (L866-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L866-L871)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           Qk = (0, ck.p)(JSON.stringify({
-             version: 2,
-             heartbeats: mk
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = kk, Gk.length > 0 ? (this._heartbeatsCache.heartbeats = Gk, await this.SGk.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.SGk.overwrite(this._heartbeatsCache)), Qk
+           }(VV, kV);
+         return GV = iV.registrationPromise, iV.installationEntry
+       }));
+       return "" === FV.fid ? {
+         installationEntry: await GV
+       } : {
+         installationEntry: FV,
+         registrationPromise: GV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L875-L876` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L401-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L401-L405) · [Before (L875-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L875-L876)

```diff
-     function im() {
-       return (new Date).toISOString().substring(0, 10)
+     function iG(VV) {
+       return GG(VV, (VV => {
+         if (!VV) throw mV.create("installation-not-found");
+         return lG(VV)
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L878-L880` → after: `L407-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L407-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L407-L432) · [Before (L878-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L878-L880)

```diff
-     class Im {
-       constructor(kk) {
-         this.app = kk, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+ 
+     function lG(VV) {
+       return 1 === (GV = VV).registrationStatus && GV.registrationTime + TV < Date.now() ? {
+         fid: VV.fid,
+         registrationStatus: 0
+       } : VV;
+       var GV
+     }
+     async function fG(VV, GV) {
+       let {
+         appConfig: FV,
+         heartbeatServiceProvider: kV
+       } = VV;
+       const iV = function(VV, GV) {
+           let {
+             fid: FV
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L882-L883` → after: `L434-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L434-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L434-L447) · [Before (L882-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L882-L883)

```diff
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, ck.X)() && (0, ck.gb)().then((() => !0)).catch((() => !1))
+       const KV = {
+           installation: {
+             sdkVersion: cV,
+             appId: FV.appId
+           }
+         },
+         yV = {
+           method: "POST",
+           headers: lV,
+           body: JSON.stringify(KV)
+         },
+         IV = await rV((() => fetch(iV, yV)));
+       if (IV.ok) {
+         return UV(await IV.json())
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L885-L887` → after: `L449-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L449-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L449-L479) · [Before (L885-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L885-L887)

```diff
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(kk) {
+       throw await JV("Generate Auth Token", IV)
+     }
+     async function KG(VV) {
+       let GV, FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const kV = await GG(VV.appConfig, (kV => {
+         if (!IG(kV)) throw mV.create("not-registered");
+         const iV = kV.authToken;
+         if (!FV && function(VV) {
+             return 2 === VV.requestStatus && ! function(VV) {
+               const GV = Date.now();
+               return GV < VV.creationTime || VV.creationTime + VV.expiresIn < GV + aV
+             }(VV)
+           }(iV)) return kV;
+         if (1 === iV.requestStatus) return GV = async function(VV, GV) {
+           let FV = await yG(VV.appConfig);
+           for (; 1 === FV.authToken.requestStatus;) await ZV(100), FV = await yG(VV.appConfig);
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L889-L890` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L481-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L481-L485) · [Before (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L889-L890)

```diff
-               const mk = await om();
-               return await mk.transaction(qm).objectStore(qm).get(Pm(kk))
+               const FV = await fG(VV, GV),
+                 kV = Object.assign(Object.assign({}, GV), {
+                   authToken: FV
+                 });
+               return await QV(VV.appConfig, kV), FV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L892-L895` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L487-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L487-L491) · [Before (L892-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L892-L895)

```diff
-               if (mk instanceof ck.d) ik.warn(mk.message);
-               else {
-                 const kk = Zm.create("idb-get", {
-                   originalErrorMessage: null === mk || void 0 === mk ? void 0 : mk.message
+               if (!DV(FV) || 401 !== FV.customData.serverCode && 404 !== FV.customData.serverCode) {
+                 const FV = Object.assign(Object.assign({}, GV), {
+                   authToken: {
+                     requestStatus: 0
+                   }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L897-L898` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L493-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L493-L495) · [Before (L897-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L897-L898)

```diff
-                 ik.warn(kk.message)
-               }
+                 await QV(VV.appConfig, FV)
+               } else await VG(VV.appConfig);
+               throw FV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L900-L902` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L497) · [Before (L900-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L900-L902)

```diff
-           }(this.app) || {
-             heartbeats: []
-           }
+           }(VV, FV), FV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L905` → after: `L553-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L553-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L553-L556) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L905)

```diff
-           heartbeats: []
+           app: GV,
+           appConfig: FV,
+           heartbeatServiceProvider: (0, kV.x)(GV, "heartbeat"),
+           _delete: () => Promise.resolve()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L907-L925` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L558-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L558-L571) · [Before (L907-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L907-L925)

```diff
-       }
-       async overwrite(kk) {
-         var mk;
-         if (await this._canUseIndexedDBPromise) {
-           const Gk = await this.read();
-           return Rm(this.app, {
-             lastSentHeartbeatDate: null !== (mk = kk.lastSentHeartbeatDate) && void 0 !== mk ? mk : Gk.lastSentHeartbeatDate,
-             heartbeats: kk.heartbeats
-           })
-         }
-       }
-       async add(kk) {
-         var mk;
-         if (await this._canUseIndexedDBPromise) {
-           const Gk = await this.read();
-           return Rm(this.app, {
- ... (3 more removed lines; see GitHub link above)
+       },
+       jG = VV => {
+         const GV = VV.getProvider("app").getImmediate(),
+           FV = (0, kV.x)(GV, MG).getImmediate();
+         return {
+           getId: () => async function(VV) {
+             const GV = VV,
+               {
+                 installationEntry: FV,
+                 registrationPromise: kV
+               } = await FG(GV);
+             return kV ? kV.catch(console.error) : KG(GV).catch(console.error), FV.fid
+           }(FV),
+           getToken: VV => dG(FV, VV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L931-L934` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L605) · [Before (L931-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L931-L934)

```diff
-       return (0, ck.p)(JSON.stringify({
-         version: 2,
-         heartbeats: kk
-       })).length
+       return Promise.all(VV.map((VV => VV.catch((VV => VV)))))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L936-L960` → after: `L607-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L607-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L607-L617) · [Before (L936-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L936-L960)

```diff
-     var Sm;
-     Sm = "", cm(new Qk.i("platform-logger", (kk => new Rk(kk)), "PRIVATE")), cm(new Qk.i("heartbeat", (kk => new Lm(kk)), "PRIVATE")), gm(Pk, Lk, Sm), gm(Pk, Lk, "esm2017"), gm("fire-js", "")
-   },
-   43934: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Hk,
-       i: () => hk
-     });
-     var Qk = Gk(43939);
-     class hk {
-       constructor(kk, mk, Gk) {
-         this.name = kk, this.instanceFactory = mk, this.type = Gk, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(kk) {
-         return this.instantiationMode = kk, this
-       }
- ... (9 more removed lines; see GitHub link above)
+ 
+     function tG(VV, GV) {
+       const FV = function(VV, GV) {
+           let FV;
+           return window.trustedTypes && (FV = window.trustedTypes.createPolicy(VV, GV)), FV
+         }("firebase-js-sdk-policy", {
+           createScriptURL: oG
+         }),
+         kV = document.createElement("script"),
+         iV = `${eG}?l=${VV}&id=${GV}`;
+       kV.src = FV ? null === FV || void 0 === FV ? void 0 : FV.createScriptURL(iV) : iV, kV.async = !0, document.head.appendChild(kV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L962-L987` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L619-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L619-L621) · [Before (L962-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L962-L987)

```diff
-     const ck = "[DEFAULT]";
-     class xk {
-       constructor(kk, mk) {
-         this.name = kk, this.container = mk, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(kk) {
-         const mk = this.normalizeInstanceIdentifier(kk);
-         if (!this.instancesDeferred.has(mk)) {
-           const kk = new Qk.b;
-           if (this.instancesDeferred.set(mk, kk), this.isInitialized(mk) || this.shouldAutoInitialize()) try {
-             const Gk = this.getOrInitializeService({
-               instanceIdentifier: mk
-             });
-             Gk && kk.resolve(Gk)
-           } catch (Gk) {}
-         }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function qG(VV, GV, FV, kV) {
+       return async function(iV) {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L989-L991` → after: `L623-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L623-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L623-L672) · [Before (L989-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L989-L991)

```diff
-           return this.getOrInitializeService({
-             instanceIdentifier: Gk
-           })
+           for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
+           if ("event" === iV) {
+             const [kV, iV] = fV;
+             await async function(VV, GV, FV, kV, iV) {
+               try {
+                 let lV = [];
+                 if (iV && iV.send_to) {
+                   let VV = iV.send_to;
+                   Array.isArray(VV) || (VV = [VV]);
+                   const kV = await OG(FV);
+                   for (const FV of VV) {
+                     const VV = kV.find((VV => VV.measurementId === FV)),
+                       iV = VV && GV[VV.appId];
+                     if (!iV) {
+                       lV = [];
+                       break
+ ... (34 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L993-L1019` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L674) · [Before (L993-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L993-L1019)

```diff
-           if (Qk) return null;
-           throw hk
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(kk) {
-         if (kk.name !== this.name) throw Error(`Mismatching Component ${kk.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = kk, this.shouldAutoInitialize()) {
-           if (function(kk) {
-               return "EAGER" === kk.instantiationMode
-             }(kk)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: ck
- ... (11 more removed lines; see GitHub link above)
+           gG.error(yV)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1022-L1028` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L677-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L677-L682) · [Before (L1022-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1022-L1028)

```diff
-       clearInstance() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
-         this.instancesDeferred.delete(kk), this.instancesOptions.delete(kk), this.instances.delete(kk)
-       }
-       async delete() {
-         const kk = Array.from(this.instances.values());
-         await Promise.all([...kk.filter((kk => "INTERNAL" in kk)).map((kk => kk.INTERNAL.delete())), ...kk.filter((kk => "_delete" in kk)).map((kk => kk._delete()))])
+     }
+     const AG = new class {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = VV, this.intervalMillis = GV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1030-L1031` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L684-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L684-L685) · [Before (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getThrottleMetadata(VV) {
+         return this.throttleMetadata[VV]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1033-L1035` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L687-L688) · [Before (L1033-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1033-L1035)

```diff
-       isInitialized() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
-         return this.instances.has(kk)
+       setThrottleMetadata(VV, GV) {
+         this.throttleMetadata[VV] = GV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1037-L1039` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L690-L691) · [Before (L1037-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1037-L1039)

```diff
-       getOptions() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
-         return this.instancesOptions.get(kk) || {}
+       deleteThrottleMetadata(VV) {
+         delete this.throttleMetadata[VV]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1041-L1055` → after: `L693-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L693-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L693-L758) · [Before (L1041-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1041-L1055)

```diff
-       initialize() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: mk = {}
-         } = kk, Gk = this.normalizeInstanceIdentifier(kk.instanceIdentifier);
-         if (this.isInitialized(Gk)) throw Error(`${this.name}(${Gk}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const Qk = this.getOrInitializeService({
-           instanceIdentifier: Gk,
-           options: mk
-         });
-         for (const [hk, ck] of this.instancesDeferred.entries()) {
-           Gk === this.normalizeInstanceIdentifier(hk) && ck.resolve(Qk)
-         }
-         return Qk
+     };
+ 
+     function TG(VV) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": VV
+       })
+     }
+     async function cG(VV) {
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AG,
+         FV = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: kV,
+         apiKey: iV,
+         measurementId: lV
+       } = VV.options;
+ ... (50 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1057-L1064` → after: `L760-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L760-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L760-L795) · [Before (L1057-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1057-L1064)

```diff
-       QM(kk, mk) {
-         var Gk;
-         const Qk = this.normalizeInstanceIdentifier(mk),
-           hk = null !== (Gk = this.onInitCallbacks.get(Qk)) && void 0 !== Gk ? Gk : new Set;
-         hk.add(kk), this.onInitCallbacks.set(Qk, hk);
-         const ck = this.instances.get(Qk);
-         return ck && kk(ck, Qk), () => {
-           hk.delete(kk)
+       try {
+         const GV = await async function(VV) {
+           var GV;
+           const {
+             appId: FV,
+             apiKey: kV
+           } = VV, iV = {
+             method: "GET",
+             headers: TG(kV)
+           }, lV = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FV), fV = await fetch(lV, iV);
+           if (200 !== fV.status && 304 !== fV.status) {
+             let VV = "";
+             try {
+               const FV = await fV.json();
+               (null === (GV = FV.error) || void 0 === GV ? void 0 : GV.message) && (VV = FV.error.message)
+             } catch (KV) {}
+ ... (20 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1066-L1093` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L797-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L797-L802) · [Before (L1066-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1066-L1093)

```diff
-       }
-       invokeOnInitCallbacks(kk, mk) {
-         const Gk = this.onInitCallbacks.get(mk);
-         if (Gk)
-           for (const hk of Gk) try {
-             hk(kk, mk)
-           } catch (Qk) {}
-       }
-       getOrInitializeService(kk) {
-         let {
-           instanceIdentifier: mk,
-           options: Gk = {}
-         } = kk, Qk = this.instances.get(mk);
-         if (!Qk && this.component && (Qk = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (hk = mk, hk === ck ? void 0 : hk),
-             options: Gk
- ... (12 more removed lines; see GitHub link above)
+         const kV = 503 === Number(null === (KV = null === GV || void 0 === GV ? void 0 : GV.customData) || void 0 === KV ? void 0 : KV.httpStatus) ? (0, lV.s)(iV, fV.intervalMillis, 30) : (0, lV.s)(iV, fV.intervalMillis),
+           XV = {
+             throttleEndTimeMillis: Date.now() + kV,
+             backoffCount: iV + 1
+           };
+         return fV.setThrottleMetadata(yV, XV), gG.debug(`Calling attemptFetch again in ${kV} millis`), pG(VV, XV, FV, fV)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1097-L1106` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L806-L807) · [Before (L1097-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1097-L1106)

```diff
-       constructor(kk) {
-         this.name = kk, this.providers = new Map
-       }
-       vGk(kk) {
-         const mk = this.getProvider(kk.name);
-         if (mk.isComponentSet()) throw new Error(`Component ${kk.name} has already been registered with ${this.name}`);
-         mk.setComponent(kk)
-       }
-       addOrOverwriteComponent(kk) {
-         this.getProvider(kk.name).isComponentSet() && this.providers.delete(kk.name), this.vGk(kk)
+       constructor() {
+         this.listeners = []
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1108-L1111` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L809-L810) · [Before (L1108-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1108-L1111)

```diff
-       getProvider(kk) {
-         if (this.providers.has(kk)) return this.providers.get(kk);
-         const mk = new xk(kk, this);
-         return this.providers.set(kk, mk), mk
+       addEventListener(VV) {
+         this.listeners.push(VV)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1113-L1114` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L812-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L812-L813) · [Before (L1113-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       abort() {
+         this.listeners.forEach((VV => VV()))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1117-L1153` → after: `L816-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L816-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L816-L852) · [Before (L1117-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1117-L1153)

```diff
-   },
-   43946: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => hk,
-       f: () => dk,
-       h: () => Zk,
-       i: () => jk
-     });
-     const Qk = [];
-     var hk;
-     ! function(kk) {
-       kk[kk.DEBUG = 0] = "DEBUG", kk[kk.VERBOSE = 1] = "VERBOSE", kk[kk.INFO = 2] = "INFO", kk[kk.WARN = 3] = "WARN", kk[kk.ERROR = 4] = "ERROR", kk[kk.SILENT = 5] = "SILENT"
-     }(hk || (hk = {}));
-     const ck = {
-         debug: hk.DEBUG,
-         verbose: hk.VERBOSE,
- ... (21 more removed lines; see GitHub link above)
+     let BG, mG;
+ 
+     function DG(VV) {
+       mG = VV
+     }
+ 
+     function CG(VV) {
+       BG = VV
+     }
+     async function UG(VV, GV, FV, kV, iV, fV, KV) {
+       var yV;
+       const IV = cG(VV);
+       IV.then((GV => {
+         FV[GV.measurementId] = GV.appId, VV.options.measurementId && GV.measurementId !== VV.options.measurementId && gG.warn(`The measurement ID in the local Firebase config (${VV.options.measurementId}) does not match the measurement ID fetched from the server (${GV.measurement … [truncated]
+       })).catch((VV => gG.error(VV))), GV.push(IV);
+       const dV = async function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1156-L1166` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L855) · [Before (L1156-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1156-L1166)

```diff
-         this.name = kk, this._logLevel = xk, this._logHandler = Jk, this._userLogHandler = null, Qk.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(kk) {
-         if (!(kk in hk)) throw new TypeError(`Invalid value "${kk}" assigned to \`logLevel\``);
-         this._logLevel = kk
-       }
-       setLogLevel(kk) {
-         this._logLevel = "string" === typeof kk ? ck[kk] : kk
+         this.app = VV
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1168-L1169` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L857-L858) · [Before (L1168-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       _delete() {
+         return delete EG[this.app.options.appId], Promise.resolve()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1171-L1199` → after: `L860-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L860-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L860-L911) · [Before (L1171-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1171-L1199)

```diff
-       set logHandler(kk) {
-         if ("function" !== typeof kk) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = kk
-       }
-       get userLogHandler() {
-         return this._userLogHandler
-       }
-       set userLogHandler(kk) {
-         this._userLogHandler = kk
-       }
-       debug() {
-         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
-         this._userLogHandler && this._userLogHandler(this, hk.DEBUG, ...mk), this._logHandler(this, hk.DEBUG, ...mk)
-       }
-       log() {
-         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
- ... (13 more removed lines; see GitHub link above)
+     }
+     let EG = {},
+       uG = [];
+     const rG = {};
+     let ZG, WG, vG = "dataLayer",
+       SG = "gtag",
+       PG = !1;
+ 
+     function HG(VV) {
+       if (PG) throw wG.create("already-initialized");
+       VV.dataLayerName && (vG = VV.dataLayerName), VV.gtagName && (SG = VV.gtagName)
+     }
+ 
+     function nG(VV, GV, FV) {
+       ! function() {
+         const VV = [];
+ ... (36 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1204-L1206` → after: `L925-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L925-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L925-L992) · [Before (L1204-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1204-L1206)

```diff
-       Qk.forEach((mk => {
-         mk.setLogLevel(kk)
-       }))
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const FV = (0, kV.x)(VV, RG);
+       if (FV.isInitialized()) {
+         const VV = FV.getImmediate();
+         if ((0, lV.x)(GV, FV.getOptions())) return VV;
+         throw wG.create("already-initialized")
+       }
+       return FV.initialize({
+         options: GV
+       })
+     }
+     async function NG() {
+       if ((0, lV.P)()) return !1;
+       if (!(0, lV.j)()) return !1;
+       if (!(0, lV.Y)()) return !1;
+       try {
+ ... (52 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1210-L1230` → after: `L996-L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L996-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L996-L1013) · [Before (L1210-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1210-L1230)

```diff
-       for (const Gk of Qk) {
-         let Qk = null;
-         mk && mk.level && (Qk = ck[mk.level]), Gk.userLogHandler = null === kk ? null : function(mk, Gk) {
-           for (var ck = arguments.length, xk = new Array(ck > 2 ? ck - 2 : 0), Hk = 2; Hk < ck; Hk++) xk[Hk - 2] = arguments[Hk];
-           const Jk = xk.map((kk => {
-             if (null == kk) return null;
-             if ("string" === typeof kk) return kk;
-             if ("number" === typeof kk || "boolean" === typeof kk) return kk.toString();
-             if (kk instanceof Error) return kk.message;
-             try {
-               return JSON.stringify(kk)
-             } catch (mk) {
-               return null
-             }
-           })).filter((kk => kk)).join(" ");
-           Gk >= (null !== Qk && void 0 !== Qk ? Qk : mk.logLevel) && kk({
- ... (5 more removed lines; see GitHub link above)
+       VV = (0, lV.H)(VV), async function(VV, GV) {
+         const FV = await VV;
+         window[`ga-disable-${FV}`] = !GV
+       }(EG[VV.app.options.appId], GV).catch((VV => gG.error(VV)))
+     }
+ 
+     function GF(VV) {
+       WG ? WG("set", VV) : CG(VV)
+     }
+ 
+     function FF(VV, GV, FV, kV) {
+       VV = (0, lV.H)(VV), async function(VV, GV, FV, kV, iV) {
+         if (iV && iV.global) VV("event", FV, kV);
+         else {
+           const iV = await GV;
+           VV("event", FV, Object.assign(Object.assign({}, kV), {
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1232` → after: `L1015-L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1015-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L1015-L1019) · [Before (L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/339.js#L1232)

```diff
-       }
+       }(WG, EG[VV.app.options.appId], GV, FV, kV).catch((VV => gG.error(VV)))
+     }
+ 
+     function kF(VV) {
+       WG ? WG("consent", "update", VV) : DG(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see n07lhx.340.b12590e7.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.340.ebdc8532.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L68` → after: `L5-L2364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L2364) · [Before (L5-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L68)

```diff
-   43948: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       getAnalytics: () => ym,
-       getGoogleAnalyticsClientId: () => sm,
-       initializeAnalytics: () => Fm,
-       isSupported: () => fm,
-       logEvent: () => hG,
-       setAnalyticsCollectionEnabled: () => GG,
-       setConsent: () => cG,
-       setCurrentScreen: () => rm,
-       setDefaultEventParameters: () => QG,
-       setUserId: () => kG,
-       setUserProperties: () => mG,
-       settings: () => zm
-     });
-     var Qk = Gk(43929),
- ... (48 more removed lines; see GitHub link above)
+     43925: (VV, GV, FV) => {
+         FV.r(GV), FV.d(GV, {
+           ActionCodeOperation: () => MV,
+           ActionCodeURL: () => bG,
+           AuthCredential: () => rG,
+           AuthErrorCodes: () => gV,
+           EmailAuthCredential: () => nG,
+           EmailAuthProvider: () => QG,
+           FacebookAuthProvider: () => kF,
+           FactorId: () => yV,
+           GithubAuthProvider: () => lF,
+           GoogleAuthProvider: () => iF,
+           OAuthCredential: () => sG,
+           OAuthProvider: () => FF,
+           OperationType: () => XV,
+           PhoneAuthCredential: () => zG,
+ ... (2344 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L70-L81` → after: `L2366-L2413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2366-L2413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2366-L2413) · [Before (L70-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L70-L81)

```diff
-           kk.addEventListener("complete", hk), kk.addEventListener("error", ck), kk.addEventListener("abort", ck)
-         }));
-         Zk.set(kk, mk)
-       }(kk), mk = kk, (Hk || (Hk = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((kk => mk instanceof kk)) ? new Proxy(kk, ek) : kk);
-       var mk
-     }
- 
-     function gk(kk) {
-       if (kk instanceof IDBRequest) return function(kk) {
-         const mk = new Promise(((mk, Gk) => {
-           const Qk = () => {
-               kk.removeEventListener("success", hk), kk.removeEventListener("error", ck)
+           if (null === (kV = iV._getRecaptchaConfig()) || void 0 === kV ? void 0 : kV.emailPasswordEnabled) {
+             const VV = await aG(iV, lV, "getOobCode", !0);
+             FV && aF(iV, VV, FV), await PG(iV, VV)
+           } else FV && aF(iV, lV, FV), await PG(iV, lV).catch((async VV => {
+             if ("auth/missing-recaptcha-token" !== VV.code) return Promise.reject(VV);
+             {
+               console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
+               const VV = await aG(iV, lV, "getOobCode", !0);
+               FV && aF(iV, VV, FV), await PG(iV, VV)
+             }
+           }))
+         }
+         async function mF(VV, GV, FV) {
+           await ZG((0, kV.H)(VV), {
+             oobCode: GV,
+             newPassword: FV
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L83-L84` → after: `L2415-L2490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2415-L2490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2415-L2490) · [Before (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L83-L84)

```diff
-             hk = () => {
-               mk(gk(kk.result)), Qk()
+             operation: lV
+           }
+         }
+         async function UF(VV, GV) {
+           const {
+             data: FV
+           } = await CF((0, kV.H)(VV), GV);
+           return FV.email
+         }
+         async function JF(VV, GV, FV) {
+           var kV;
+           const iV = DG(VV),
+             lV = {
+               returnSecureToken: !0,
+               email: GV,
+               password: FV,
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L86-L87` → after: `L2492-L2518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2492-L2518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2492-L2518) · [Before (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L86-L87)

```diff
-             ck = () => {
-               Gk(kk.error), Qk()
+             {
+               signinMethods: iV
+             } = await async function(VV, GV) {
+               return rV(VV, "POST", "/v1/accounts:createAuthUri", uV(VV, GV))
+             }((0, kV.H)(VV), FV);
+           return iV || []
+         }
+         async function vF(VV, GV) {
+           const FV = (0, kV.H)(VV),
+             iV = {
+               requestType: "VERIFY_EMAIL",
+               idToken: await VV.getIdToken()
+             };
+           GV && aF(FV.auth, iV, GV);
+           const {
+             email: lV
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L89-L207` → after: `L2520-L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2520-L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2520-L2737) · [Before (L89-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L89-L207)

```diff
-           kk.addEventListener("success", hk), kk.addEventListener("error", ck)
-         }));
-         return mk.then((mk => {
-           mk instanceof IDBCursor && dk.set(mk, kk)
-         })).catch((() => {})), nk.set(mk, kk), mk
-       }(kk);
-       if (Mk.has(kk)) return Mk.get(kk);
-       const mk = Uk(kk);
-       return mk !== kk && (Mk.set(kk, mk), nk.set(mk, kk)), mk
-     }
-     const lk = kk => nk.get(kk);
-     const pk = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       qk = ["put", "add", "delete", "clear"],
-       Ck = new Map;
- 
-     function Rk(kk, mk) {
- ... (103 more removed lines; see GitHub link above)
+           FV && aF(iV.auth, lV, FV);
+           const {
+             email: fV
+           } = await async function(VV, GV) {
+             return SG(VV, GV)
+           }(iV.auth, lV);
+           fV !== VV.email && await VV.reload()
+         }
+         async function PF(VV, GV) {
+           let {
+             displayName: FV,
+             photoURL: iV
+           } = GV;
+           if (void 0 === FV && void 0 === iV) return;
+           const lV = (0, kV.H)(VV),
+             fV = {
+ ... (202 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L209-L229` → after: `L2739-L3074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2739-L3074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L2739-L3074) · [Before (L209-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L209-L229)

```diff
-           return mk.substr(0, 22)
-         }(kk);
-         return tk.test(mk) ? mk : ""
-       } catch (kk) {
-         return ""
-       }
-     }
- 
-     function Nk(kk) {
-       return `${kk.appName}!${kk.appId}`
-     }
-     const Wk = new Map;
- 
-     function Vk(kk, mk) {
-       const Gk = Nk(kk);
-       zk(Gk, mk),
- ... (5 more removed lines; see GitHub link above)
+           const iV = (0, kV.H)(VV),
+             lV = GV;
+           return TV(GV.customData.operationType, iV, "argument-error"), TV(null === (FV = lV.customData._serverResponse) || void 0 === FV ? void 0 : FV.mfaPendingCredential, iV, "argument-error"), Xk._fromError(iV, lV)
+         }
+         class Lk {
+           constructor(VV) {
+             this.user = VV, this.enrolledFactors = [], VV._onReload((GV => {
+               GV.mfaInfo && (this.enrolledFactors = GV.mfaInfo.map((GV => TF._fromServerResponse(VV.auth, GV))))
+             }))
+           }
+           static _fromUser(VV) {
+             return new Lk(VV)
+           }
+           async getSession() {
+             return dk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
+           }
+ ... (320 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L231-L310` → after: `L3076-L3115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3076-L3115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3076-L3115) · [Before (L231-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L231-L310)

```diff
-           Fk()
-         }(Gk, mk)
-     }
- 
-     function zk(kk, mk) {
-       const Gk = Wk.get(kk);
-       if (Gk)
-         for (const Qk of Gk) Qk(mk)
-     }
-     let Ak = null;
- 
-     function yk() {
-       return !Ak && "BroadcastChannel" in self && (Ak = new BroadcastChannel("[Firebase] FID Change"), Ak.onmessage = kk => {
-         zk(kk.data.key, kk.data.fid)
-       }), Ak
-     }
- ... (64 more removed lines; see GitHub link above)
+           return new Dk(kV).toPromise()
+         }
+ 
+         function Ek(VV, GV) {
+           const FV = Ck(VV, !0).delete(GV);
+           return new Dk(FV).toPromise()
+         }
+         class uk {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+           }
+           async _openDb() {
+             return this.db || (this.db = await Uk()), this.db
+           }
+           async _withRetries(VV) {
+             let GV = 0;
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L313-L369` → after: `L3175-L3363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3175-L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3175-L3363) · [Before (L313-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L313-L369)

```diff
-               const Gk = {
-                   fid: mk.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 Qk = async function(kk, mk) {
-                   try {
-                     const Gk = await async function(kk, mk) {
-                       let {
-                         appConfig: Gk,
-                         heartbeatServiceProvider: Qk
-                       } = kk, {
-                         fid: hk
-                       } = mk;
-                       const ck = ak(Gk),
-                         xk = Yk(Gk),
- ... (41 more removed lines; see GitHub link above)
+               of VV) FV.add(kV), JSON.stringify(this.localCache[kV]) !== JSON.stringify(iV) && (this.notifyListeners(kV, iV), GV.push(kV));
+             for (const kV of Object.keys(this.localCache)) this.localCache[kV] && !FV.has(kV) && (this.notifyListeners(kV, null), GV.push(kV));
+             return GV
+           }
+           notifyListeners(VV, GV) {
+             this.localCache[VV] = GV;
+             const FV = this.listeners[VV];
+             if (FV)
+               for (const kV of Array.from(FV)) kV(GV)
+           }
+           startPolling() {
+             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
+           }
+           stopPolling() {
+             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
+           }
+ ... (173 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L372-L376` → after: `L3366-L3377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3366-L3377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3366-L3377) · [Before (L372-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L372-L376)

```diff
-             return 1 === mk.registrationStatus ? {
-               installationEntry: mk,
-               registrationPromise: hm(kk)
-             } : {
-               installationEntry: mk
+           }
+           assertNotDestroyed() {
+             TV(!this.destroyed, this.auth, "internal-error")
+           }
+           async makeRenderPromise() {
+             if (await this.init(), !this.widgetId) {
+               let VV = this.container;
+               if (!this.isInvisible) {
+                 const GV = document.createElement("div");
+                 VV.appendChild(GV), VV = GV
+               }
+               this.widgetId = this.getAssertedRecaptcha().render(VV, this.parameters)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L422` → after: `L3379-L3549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3379-L3549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3379-L3549) · [Before (L378-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L378-L422)

```diff
-           }(kk, Qk);
-         return mk = hk.registrationPromise, hk.installationEntry
-       }));
-       return "" === Gk.fid ? {
-         installationEntry: await mk
-       } : {
-         installationEntry: Gk,
-         registrationPromise: mk
-       }
-     }
-     async function hm(kk) {
-       let mk = await cm(kk.appConfig);
-       for (; 1 === mk.registrationStatus;) await bk(100), mk = await cm(kk.appConfig);
-       if (0 === mk.registrationStatus) {
-         const {
-           installationEntry: mk,
- ... (29 more removed lines; see GitHub link above)
+             return this.widgetId
+           }
+           async init() {
+             TV(BV() && !pk(), this.auth, "internal-error"), await
+             function() {
+               let VV = null;
+               return new Promise((GV => {
+                 "complete" !== document.readyState ? (VV = () => GV(), window.addEventListener("load", VV)) : GV()
+               })).catch((GV => {
+                 throw VV && window.removeEventListener("load", VV), GV
+               }))
+             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
+             const VV = await async function(VV) {
+               return (await rV(VV, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
+             }(this.auth);
+             TV(VV, this.auth, "internal-error"), this.parameters.sitekey = VV
+ ... (155 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L424-L470` → after: `L3551-L3587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3551-L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3551-L3587) · [Before (L424-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L424-L470)

```diff
-           return `${ak(kk)}/${Gk}/authTokens:generate`
-         }(Gk, mk),
-         ck = Ok(Gk, mk),
-         xk = Qk.getImmediate({
-           optional: !0
-         });
-       if (xk) {
-         const kk = await xk.getHeartbeatsHeader();
-         kk && ck.append("x-firebase-client", kk)
-       }
-       const Hk = {
-           installation: {
-             sdkVersion: Ik,
-             appId: Gk.appId
-           }
-         },
- ... (31 more removed lines; see GitHub link above)
+           return TV(FV, GV, "internal-error"), wF(FV, new ii(VV), VV.bypassAuthState)
+         }
+         async function Ki(VV) {
+           const {
+             auth: GV,
+             user: FV
+           } = VV;
+           return TV(FV, GV, "internal-error"), gF(FV, new ii(VV), VV.bypassAuthState)
+         }
+         class yi {
+           constructor(VV, GV, FV, kV) {
+             let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+             this.auth = VV, this.resolver = FV, this.user = kV, this.bypassAuthState = iV, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(GV) ? GV : [GV]
+           }
+           execute() {
+             return new Promise((async (VV, GV) => {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L472-L473` → after: `L3589-L3595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3589-L3595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3589-L3595) · [Before (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L472-L473)

```diff
-               requestStatus: 1,
-               requestTime: Date.now()
+               auth: this.auth,
+               requestUri: GV,
+               sessionId: FV,
+               tenantId: iV || void 0,
+               postBody: kV || void 0,
+               user: this.user,
+               bypassAuthState: this.bypassAuthState
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L481-L485` → after: `L3598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3598) · [Before (L481-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L481-L485)

```diff
-               const Gk = await Hm(kk, mk),
-                 Qk = Object.assign(Object.assign({}, mk), {
-                   authToken: Gk
-                 });
-               return await km(kk.appConfig, Qk), Gk
+               this.resolve(await this.getIdpTask(fV)(KV))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L487-L495` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3600) · [Before (L487-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L487-L495)

```diff
-               if (!Dk(Gk) || 401 !== Gk.customData.serverCode && 404 !== Gk.customData.serverCode) {
-                 const Gk = Object.assign(Object.assign({}, mk), {
-                   authToken: {
-                     requestStatus: 0
-                   }
-                 });
-                 await km(kk.appConfig, Gk)
-               } else await mm(kk.appConfig);
-               throw Gk
+               this.reject(yV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L497-L549` → after: `L3602-L3709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3602-L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3602-L3709) · [Before (L497-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L497-L549)

```diff
-           }(kk, Gk), Gk
-         }
-       }));
-       return mk ? await mk : Qk.authToken
-     }
- 
-     function dm(kk) {
-       return Gm(kk, (kk => {
-         if (!Zm(kk)) throw uk.create("not-registered");
-         const mk = kk.authToken;
-         return 1 === (Gk = mk).requestStatus && Gk.requestTime + ik < Date.now() ? Object.assign(Object.assign({}, kk), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : kk;
-         var Gk
- ... (37 more removed lines; see GitHub link above)
+           }
+           onError(VV) {
+             this.reject(VV)
+           }
+           getIdpTask(VV) {
+             switch (VV) {
+               case "signInViaPopup":
+               case "signInViaRedirect":
+                 return li;
+               case "linkViaPopup":
+               case "linkViaRedirect":
+                 return Ki;
+               case "reauthViaPopup":
+               case "reauthViaRedirect":
+                 return fi;
+               default:
+ ... (92 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L552-L602` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3854-L3858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3854-L3858) · [Before (L552-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L552-L602)

```diff
-         return {
-           app: mk,
-           appConfig: Gk,
-           heartbeatServiceProvider: (0, Qk.q)(mk, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       Xm = kk => {
-         const mk = kk.getProvider("app").getImmediate(),
-           Gk = (0, Qk.q)(mk, nm).getImmediate();
-         return {
-           getId: () => async function(kk) {
-             const mk = kk,
-               {
-                 installationEntry: Gk,
-                 registrationPromise: Qk
- ... (35 more removed lines; see GitHub link above)
+           for (const kV of GV) try {
+             if (Ji(kV)) return
+           } catch (FV) {}
+           oV(VV, "unauthorized-domain")
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L604-L606` → after: `L3860-L3875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3860-L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3860-L3875) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L604-L606)

```diff
-     function om(kk) {
-       return Promise.all(kk.map((kk => kk.catch((kk => kk)))))
-     }
+         function Ji(VV) {
+           const GV = aV(),
+             {
+               protocol: FV,
+               hostname: kV
+             } = new URL(GV);
+           if (VV.startsWith("chrome-extension://")) {
+             const iV = new URL(VV);
+             return "" === iV.hostname && "" === kV ? "chrome-extension:" === FV && VV.replace("chrome-extension://", "") === GV.replace("chrome-extension://", "") : "chrome-extension:" === FV && iV.hostname === kV
+           }
+           if (!Ci.test(FV)) return !1;
+           if (Di.test(VV)) return kV === VV;
+           const iV = VV.replace(/\./g, "\\.");
+           return new RegExp("^(.+\\." + iV + "|" + iV + ")$", "i").test(kV)
+         }
+         const Ei = new DV(3e4, 6e4);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L608-L645` → after: `L3877-L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3877-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3877-L3900) · [Before (L608-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L608-L645)

```diff
-     function Rm(kk, mk) {
-       const Gk = function(kk, mk) {
-           let Gk;
-           return window.trustedTypes && (Gk = window.trustedTypes.createPolicy(kk, mk)), Gk
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Cm
-         }),
-         Qk = document.createElement("script"),
-         hk = `${gm}?l=${kk}&id=${mk}`;
-       Qk.src = Gk ? null === Gk || void 0 === Gk ? void 0 : Gk.createScriptURL(hk) : hk, Qk.async = !0, document.head.appendChild(Qk)
-     }
- 
-     function Pm(kk, mk, Gk, Qk) {
-       return async function(hk) {
-         try {
-           for (var ck = arguments.length, xk = new Array(ck > 1 ? ck - 1 : 0), Hk = 1; Hk < ck; Hk++) xk[Hk - 1] = arguments[Hk];
- ... (22 more removed lines; see GitHub link above)
+         function ui() {
+           const VV = ck().___jsl;
+           if (null === VV || void 0 === VV ? void 0 : VV.H)
+             for (const GV of Object.keys(VV.H))
+               if (VV.H[GV].r = VV.H[GV].r || [], VV.H[GV].L = VV.H[GV].L || [], VV.H[GV].r = [...VV.H[GV].L], VV.CP)
+                 for (let FV = 0; FV < VV.CP.length; FV++) VV.CP[FV] = null
+         }
+         let ri = null;
+ 
+         function Zi(VV) {
+           return ri = ri || function(VV) {
+             return new Promise(((GV, FV) => {
+               var kV, iV, lV;
+ 
+               function fV() {
+                 ui(), gapi.load("gapi.iframes", {
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L647-L656` → after: `L3902-L3908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3902-L3908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3902-L3908) · [Before (L647-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L647-L656)

```diff
-             }(kk, mk, Gk, Qk, hk)
-           } else if ("config" === hk) {
-             const [hk, ck] = xk;
-             await async function(kk, mk, Gk, Qk, hk, ck) {
-               const xk = Qk[hk];
-               try {
-                 if (xk) await mk[xk];
-                 else {
-                   const kk = (await om(Gk)).find((kk => kk.measurementId === hk));
-                   kk && await mk[kk.appId]
+               if (null === (iV = null === (kV = ck().gapi) || void 0 === kV ? void 0 : kV.iframes) || void 0 === iV ? void 0 : iV.Iframe) GV(gapi.iframes.getContext());
+               else {
+                 if (!(null === (lV = ck().gapi) || void 0 === lV ? void 0 : lV.load)) {
+                   const GV = cG("iframefcb");
+                   return ck()[GV] = () => {
+                     gapi.load ? fV() : FV(OV(VV, "network-request-failed"))
+                   }, TG(`https://apis.google.com/js/api.js?onload=${GV}`).catch((VV => FV(VV)))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L658-L659` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3910) · [Before (L658-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L658-L659)

```diff
-               } catch (Hk) {
-                 lm.error(Hk)
+                 fV()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L661-L749` → after: `L3912-L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3912-L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3912-L3913) · [Before (L661-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L661-L749)

```diff
-               kk("config", hk, ck)
-             }(kk, mk, Gk, Qk, hk, ck)
-           } else if ("consent" === hk) {
-             const [mk] = xk;
-             kk("consent", "update", mk)
-           } else if ("get" === hk) {
-             const [mk, Gk, Qk] = xk;
-             kk("get", mk, Gk, Qk)
-           } else if ("set" === hk) {
-             const [mk] = xk;
-             kk("set", mk)
-           } else kk(hk, ...xk)
-         } catch (Jk) {
-           lm.error(Jk)
-         }
-       }
- ... (73 more removed lines; see GitHub link above)
+             })).catch((VV => {
+               throw ri = null, VV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L751-L756` → after: `L3915-L3952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3915-L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3915-L3952) · [Before (L751-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L751-L756)

```diff
-           }))
-         }(Gk, Qk)
-       } catch (Zk) {
-         if (dk) return lm.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dk} provided in the "measurementId" field in the local Firebase config. [${null===Zk||void 0===Zk?void 0:Zk.message}]`), {
-           appId: Jk,
-           measurementId: dk
+           }(VV), ri
+         }
+         const Wi = new DV(5e3, 15e3),
+           vi = {
+             style: {
+               position: "absolute",
+               top: "-100px",
+               width: "1px",
+               height: "1px"
+             },
+             "aria-hidden": "true",
+             tabindex: "-1"
+           },
+           Si = new Map([
+             ["identitytoolkit.googleapis.com", "p"],
+             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L758-L774` → after: `L3954-L3960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3954-L3960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3954-L3960) · [Before (L758-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L758-L774)

```diff
-         throw Zk
-       }
-       try {
-         const mk = await async function(kk) {
-           var mk;
-           const {
-             appId: Gk,
-             apiKey: Qk
-           } = kk, hk = {
-             method: "GET",
-             headers: im(Qk)
-           }, ck = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Gk), xk = await fetch(ck, hk);
-           if (200 !== xk.status && 304 !== xk.status) {
-             let kk = "";
-             try {
-               const Gk = await xk.json();
- ... (1 more removed lines; see GitHub link above)
+         class ni {
+           constructor(VV) {
+             this.window = VV, this.associatedEvent = null
+           }
+           close() {
+             if (this.window) try {
+               this.window.close()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L797-L1013` → after: `L3964-L3997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3964-L3997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3964-L3997) · [Before (L797-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L797-L1013)

```diff
-         const Qk = 503 === Number(null === (Hk = null === mk || void 0 === mk ? void 0 : mk.customData) || void 0 === Hk ? void 0 : Hk.httpStatus) ? (0, ck.r)(hk, xk.intervalMillis, 30) : (0, ck.r)(hk, xk.intervalMillis),
-           jk = {
-             throttleEndTimeMillis: Date.now() + Qk,
-             backoffCount: hk + 1
-           };
-         return xk.setThrottleMetadata(Jk, jk), lm.debug(`Calling attemptFetch again in ${Qk} millis`), Tm(kk, jk, Gk, xk)
-       }
-     }
-     class Sm {
-       constructor() {
-         this.listeners = []
-       }
-       addEventListener(kk) {
-         this.listeners.push(kk)
-       }
-       abort() {
- ... (201 more removed lines; see GitHub link above)
+ 
+         function xi(VV, GV, FV) {
+           let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
+             lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
+           const fV = Math.max((window.screen.availHeight - lV) / 2, 0).toString(),
+             KV = Math.max((window.screen.availWidth - iV) / 2, 0).toString();
+           let yV = "";
+           const IV = Object.assign(Object.assign({}, Hi), {
+               width: iV.toString(),
+               height: lV.toString(),
+               top: fV,
+               left: KV
+             }),
+             dV = (0, kV.L)().toLowerCase();
+           FV && (yV = LG(dV) ? "_blank" : FV), XG(dV) && (GV = GV || "http://localhost", IV.scrollbars = "yes");
+           const XV = Object.entries(IV).reduce(((VV, GV) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1015-L1043` → after: `L3999-L4026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3999-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/340.js#L3999-L4026) · [Before (L1015-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/340.js#L1015-L1043)

```diff
-       }(Bm, Om[kk.app.options.appId], mk, Gk, Qk).catch((kk => lm.error(kk)))
-     }
- 
-     function cG(kk) {
-       Bm ? Bm("consent", "update", kk) : am(kk)
-     }
-     const xG = "@firebase/analytics",
-       HG = "0.10.0";
-     (0, Qk.s)(new xk.i(Um, ((kk, mk) => {
-       let {
-         options: Gk
-       } = mk;
-       return Am(kk.getProvider("app").getImmediate(), kk.getProvider("installations-internal").getImmediate(), Gk)
-     }), "PUBLIC")), (0, Qk.s)(new xk.i("analytics-internal", (function(kk) {
-       try {
-         const mk = kk.getProvider(Um).getImmediate();
- ... (13 more removed lines; see GitHub link above)
+         const si = "__/auth/handler",
+           Ni = "emulator/auth/handler",
+           zi = encodeURIComponent("fac");
+         async function bi(VV, GV, FV, lV, fV, KV) {
+             TV(VV.config.authDomain, VV, "auth-domain-config-required"), TV(VV.config.apiKey, VV, "invalid-api-key");
+             const yV = {
+               apiKey: VV.config.apiKey,
+               appName: VV.name,
+               authType: FV,
+               redirectUrl: lV,
+               v: iV.f,
+               eventId: fV
+             };
+             if (GV instanceof VF) {
+               GV.setDefaultLanguage(VV.languageCode), yV.providerId = GV.providerId || "", (0, kV.T)(GV.getCustomParameters()) || (yV.customParameters = JSON.stringify(GV.getCustomParameters()));
+               for (const [VV, GV] of Object.entries(KV || {})) yV[VV] = GV
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L5-L536` → after: `L4-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L47) · [Before (L5-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/341.js#L5-L536)

```diff
-     43956: (kk, mk, Gk) => {
-         Gk.r(mk), Gk.d(mk, {
-           ActionCodeOperation: () => Mk,
-           ActionCodeURL: () => sm,
-           AuthCredential: () => bm,
-           AuthErrorCodes: () => gk,
-           EmailAuthCredential: () => Am,
-           EmailAuthProvider: () => mG,
-           FacebookAuthProvider: () => cG,
-           FactorId: () => Jk,
-           GithubAuthProvider: () => HG,
-           GoogleAuthProvider: () => xG,
-           OAuthCredential: () => Fm,
-           OAuthProvider: () => hG,
-           OperationType: () => jk,
-           PhoneAuthCredential: () => rm,
- ... (516 more removed lines; see GitHub link above)
+   43932: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       VenatusHashedEmailId: () => XV,
+       hashEmailForVenatus: () => dV,
+       normaliseEmailForVenatus: () => IV,
+       startVenatusHashedEmailId: () => MV
+     });
+     var kV = FV(1103),
+       iV = FV(1227),
+       lV = FV(1832),
+       fV = FV(6223),
+       KV = FV(27),
+       yV = FV(1475);
+ 
+     function IV(VV) {
+       const GV = VV.trim().toLowerCase(),
+ ... (28 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L538-L1173` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L49-L51) · [Before (L538-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/341.js#L538-L1173)

```diff
-         }
-         async function bk(kk, mk, Gk) {
-           kk._canInitEmulator = !1;
-           const hk = Object.assign(Object.assign({}, Ek), mk);
-           try {
-             const mk = new Nk(kk),
-               Qk = await Promise.race([Gk(), mk.promise]);
-             mk.clearNetworkTimeout();
-             const ck = await Qk.json();
-             if ("needConfirmation" in ck) throw Wk(kk, "account-exists-with-different-credential", ck);
-             if (Qk.ok && !("errorMessage" in ck)) return ck;
-             {
-               const mk = Qk.ok ? ck.errorMessage : ck.error.message,
-                 [Gk, xk] = mk.split(" : ");
-               if ("FEDERATED_USER_ID_ALREADY_LINKED" === Gk) throw Wk(kk, "credential-already-in-use", ck);
-               if ("EMAIL_EXISTS" === Gk) throw Wk(kk, "email-already-in-use", ck);
- ... (620 more removed lines; see GitHub link above)
+         }), (() => {
+           window.__VM.push(((VV, GV) => {
+             GV.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1175-L3068` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L53-L56) · [Before (L1175-L3068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/341.js#L1175-L3068)

```diff
-         }
- 
-         function Im(kk) {
-           return `__${kk}${Math.floor(1e6*Math.random())}`
-         }
-         class Tm {
-           constructor(kk) {
-             this.type = "recaptcha-enterprise", this.auth = am(kk)
-           }
-           async verify() {
-             let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
-               mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- 
-             function Gk(mk, Gk, Qk) {
-               const hk = window.grecaptcha;
-               Pm(hk) ? hk.enterprise.ready((() => {
- ... (1878 more removed lines; see GitHub link above)
+         })),
+         GV = GV => {
+           VV.onLogin(GV.type).catch((VV => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", VV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3070-L4026` → after: `L58-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L58-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/341.js#L58-L65) · [Before (L3070-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/341.js#L3070-L4026)

```diff
-         }
-         async function EQ(kk, mk, Gk) {
-           const Qk = aQ(kk, !0).put({
-             [uQ]: mk,
-             value: Gk
-           });
-           return new DQ(Qk).toPromise()
-         }
- 
-         function YQ(kk, mk) {
-           const Gk = aQ(kk, !0).delete(mk);
-           return new DQ(Gk).toPromise()
-         }
-         class OQ {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
- ... (941 more removed lines; see GitHub link above)
+         },
+         FV = yV.userContextManager.peekCurrentUserContext();
+       null !== FV && GV(FV), KV.i.subscribe("userContextUpdated", GV)
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const VV in modules) Object.freeze(modules[VV]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L9` → after: `L4-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L145) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L9)

```diff
-   43963: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       VenatusHashedEmailId: () => jk,
-       hashEmailForVenatus: () => Zk,
-       normaliseEmailForVenatus: () => dk,
-       startVenatusHashedEmailId: () => Mk
+   43945: (VV, GV, FV) => {
+     FV.d(GV, {
+       $c: () => RV,
+       $e: () => WF,
+       Ab: () => ZV,
+       Ac: () => kG,
+       Ad: () => nG,
+       Ae: () => CF,
+       B: () => HV,
+       Bb: () => FF,
+       Bf: () => Kk,
+       Bg: () => nF,
+       Cb: () => GF,
+       Df: () => Fk,
+       Ec: () => XG,
+       Ed: () => WV,
+ ... (126 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11-L16` → after: `L147-L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L147-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L147-L920) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/342.js#L11-L16)

```diff
-     var Qk = Gk(1055),
-       hk = Gk(1143),
-       ck = Gk(1707),
-       xk = Gk(6213),
-       Hk = Gk(27),
-       Jk = Gk(1362);
+     const kV = -2147483648,
+       iV = 12,
+       lV = 12,
+       fV = 4095,
+       KV = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       yV = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (758 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L19-L21` → after: `L923-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L923-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/342.js#L923-L941) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/342.js#L19-L21)

```diff
-       const mk = kk.trim().toLowerCase(),
-         Gk = mk.lastIndexOf("@");
-       return "gmail.com" !== mk.slice(Gk + 1) ? mk : `${mk.slice(0,Gk).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       return dF.buffer !== VV.buffer && (dF = new Uint8Array(VV.buffer)), dF
+     }
+ 
+     function MF(VV, GV, FV) {
+       const kV = VV.EX(66, GV, 4);
+       if (kV < 0) return !1;
+       return VV.view.setUint8(kV + 0, FV), !0
+     }
+ 
+     function LF(VV, GV, FV) {
+       const kV = VV.EX(67, GV, 4);
+       if (kV < 0) return !1;
+       return VV.view.setUint32(kV + 0, FV, !0), !0
+     }
+ 
+     function jF(VV, GV, FV) {
+ ... (3 more added lines; see GitHub link above)
```
