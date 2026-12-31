# Changed — Bundle Modifications Report (Part 041 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `41 / 210` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (574 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 470. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8789-L8792` → after: `L30407-L30408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30407-L30408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30407-L30408) · [Before (L8789-L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8789-L8792)

```diff
-       add(DD, ED) {
-         this.active || (this.active = !0, requestAnimationFrame((() => {
-           this.nodeMap = new WeakMap, this.active = !1
-         }))), this.nodeMap.set(DD, (this.nodeMap.get(DD) || new Set).add(ED))
+       _createUbo() {
+         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
```

#### 471. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8794-L8800` → after: `L30410-L30411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30410-L30411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30410-L30411) · [Before (L8794-L8800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8794-L8800)

```diff
-       destroy() {}
-     }
-     let Pv, Nv, Gv, tv = !1;
-     try {
-       if (2 !== Array.from([1], (DD => 2 * DD))[0]) {
-         const DD = document.createElement("iframe");
-         document.body.appendChild(DD), Array.from = (null == (cD = DD.contentWindow) ? void 0 : cD.Array.from) || Array.from, document.body.removeChild(DD)
+       simulatePointerMove(UU, pU) {
+         return this._inputManager.simulatePointerMove(UU, pU), this
```

#### 472. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8802-L8916` → after: `L30413-L30444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30413-L30444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30413-L30444) · [Before (L8802-L8916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8802-L8916)

```diff
-     } catch (Sn) {
-       console.debug("Unable to override Array.from", Sn)
-     }
-     const Kv = GD();
- 
-     function Hv() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         emit: ED,
-         checkoutEveryNms: aD,
-         checkoutEveryNth: cD,
-         blockClass: mD = "rr-block",
-         blockSelector: kD = null,
-         ignoreClass: TD = "rr-ignore",
-         ignoreSelector: vD = null,
-         maskTextClass: nD = "rr-mask",
- ... (99 more removed lines; see GitHub link above)
+       simulatePointerDown(UU, pU) {
+         return this._inputManager.simulatePointerDown(UU, pU), this
+       }
+       simulatePointerUp(UU, pU, aU) {
+         return this._inputManager.simulatePointerUp(UU, pU, aU), this
+       }
+       isPointerCaptured() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._inputManager.isPointerCaptured(UU)
+       }
+       attachControl() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._inputManager.attachControl(UU, pU, aU)
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 473. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8918-L8923` → after: `L30446-L30448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30446-L30448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30446-L30448) · [Before (L8918-L8923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8918-L8923)

```diff
-         }),
-         fD = DD => Pv({
-           type: HT.IncrementalSnapshot,
-           data: {
-             source: QT.CanvasMutation,
-             ...DD
+           const XU = EU.hasThinInstances || "InstancedMesh" === EU.getClassName() || "InstancedLinesMesh" === EU.getClassName() || aU.getCaps().instancedArrays && EU.instances.length > 0;
+           for (let UU = 0, pU = this._isReadyForMeshStage; UU < pU.length; UU++) {
+             pU[UU].action(EU, XU) || (cU = !1)
```

#### 474. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8925-L9222` → after: `L30450-L30461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30450-L30461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30450-L30461) · [Before (L8925-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8925-L9222)

```diff
-         }),
-         lD = new Mv({
-           mutationCb: iD,
-           adoptedStyleSheetCb: DD => Pv({
-             type: HT.IncrementalSnapshot,
-             data: {
-               source: QT.AdoptedStyleSheet,
-               ...DD
-             }
-           })
-         }),
-         hD = new Tv({
-           mirror: Kv,
-           mutationCb: iD,
-           stylesheetManager: lD,
-           recordCrossOriginIframes: AD,
- ... (282 more removed lines; see GitHub link above)
+           if (!pU) continue;
+           const dU = EU.material || this.defaultMaterial;
+           if (dU)
+             if (dU._storeEffectOnSubMeshes)
+               for (const UU of EU.TpU) {
+                 const pU = UU.NpU();
+                 pU && pU.hasRenderTargetTextures && null != pU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(pU) && (this._processedMaterials.push(pU), this._materialsRenderTargets.concatWithNoDuplicate(pU.getRenderTargetTextures()))
+               } else dU.hasRenderTargetTextures && null != dU.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(dU) && (this._processedMaterials.push(dU), this._materialsRenderTargets.concatWithNoDuplicate(dU.getRenderTargetTextures()))
+         }
+         if (pU) {
+           for (UU = 0; UU < this._materialsRenderTargets.length; ++UU) {
+             this._materialsRenderTargets.data[UU].isReadyForRendering() || (cU = !1)
```

#### 475. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9224` → after: `L30463-L30498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30463-L30498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30463-L30498) · [Before (L9224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9224)

```diff
-         }));
+           for (UU = 0; UU < this.customRenderTargets.length; ++UU) {
+             this.customRenderTargets[UU].isReadyForRendering() || (cU = !1)
+           }
+         }
+         for (UU = 0; UU < this.geometries.length; UU++) {
+           2 === this.geometries[UU].delayLoadState && (cU = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const XU of this.activeCameras) XU.isReady(!0) || (cU = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (cU = !1));
+         for (const XU of this.particleSystems) XU.isReady() || (cU = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const XU of this.proceduralTextures) XU.isReady() || (cU = !1);
+         if (this.layers)
+           for (const XU of this.layers) XU.isReady() || (cU = !1);
+         if (this.effectLayers)
+ ... (20 more added lines; see GitHub link above)
```

#### 476. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9226` → after: `L30500-L30502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30500-L30502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30500-L30502) · [Before (L9226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9226)

```diff
-           Nv(), DD.push(ED(document)), tv = !0
+           UU(), setTimeout((() => {
+             this.unregisterBeforeRender(pU)
+           }))
```

#### 477. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9228-L9248` → after: `L30504-L30567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30504-L30567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30504-L30567) · [Before (L9228-L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9228-L9248)

```diff
-         return ["interactive", "complete"].includes(document.readyState) ? aD() : (DD.push(DT("DOMContentLoaded", (() => {
-           Pv({
-             type: HT.DomContentLoaded,
-             data: {}
-           }), "DOMContentLoaded" === PD && aD()
-         }))), DD.push(DT("load", (() => {
-           Pv({
-             type: HT.Load,
-             data: {}
-           }), "load" === PD && aD()
-         }), window))), () => {
-           DD.forEach((DD => {
-             try {
-               DD()
-             } catch (ED) {
-               String(ED).toLowerCase().includes("cross-origin") || console.warn(ED)
- ... (5 more removed lines; see GitHub link above)
+         this.registerBeforeRender(pU)
+       }
+       executeOnceBeforeRender(UU, pU) {
+         void 0 !== pU ? setTimeout((() => {
+           this._executeOnceBeforeRender(UU)
+         }), pU) : this._executeOnceBeforeRender(UU)
+       }
+       addPendingData(UU) {
+         this._pendingData.push(UU)
+       }
+       removePendingData(UU) {
+         const pU = this.isLoading,
+           aU = this._pendingData.indexOf(UU); - 1 !== aU && this._pendingData.splice(aU, 1), pU && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+ ... (48 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9250-L9268` → after: `L30569-L30570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30569-L30570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30569-L30570) · [Before (L9250-L9268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9250-L9268)

```diff
-     }
- 
-     function Qv() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in ED.documentElement.style && !0 !== DD.__forceSmoothScrollPolyfill__) return;
-       const aD = DD.HTMLElement || DD.Element,
-         cD = {
-           scroll: DD.scroll || DD.scrollTo,
-           scrollBy: DD.scrollBy,
-           elementScroll: aD.prototype.scroll || vD,
-           scrollIntoView: aD.prototype.scrollIntoView
-         },
-         mD = DD.performance && DD.performance.now ? DD.performance.now.bind(DD.performance) : Date.now;
-       const kD = (TD = DD.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(TD) ? 1 : 0);
-       var TD;
- ... (3 more removed lines; see GitHub link above)
+       getTransformMatrix() {
+         return this._transformMatrix
```

#### 479. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9270-L9274` → after: `L30572-L30573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30572-L30573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30572-L30573) · [Before (L9270-L9274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9270-L9274)

```diff
- 
-       function nD(DD) {
-         if (null === DD || "object" !== typeof DD || void 0 === DD.behavior || "auto" === DD.behavior || "instant" === DD.behavior) return !0;
-         if ("object" === typeof DD && "smooth" === DD.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + DD.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       setTransformMatrix(UU, pU, aU, EU) {
+         this._multiviewSceneUboIsActive = !!(aU && EU && this._multiviewSceneUbo), this._viewUpdateFlag === UU.updateFlag && this._projectionUpdateFlag === pU.updateFlag || (this._viewUpdateFlag = UU.updateFlag, this._projectionUpdateFlag = pU.updateFlag, this._viewMatrix = UU, t … [truncated]
```

#### 480. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9276-L9278` → after: `L30575-L30576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30575-L30576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30575-L30576) · [Before (L9276-L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9276-L9278)

```diff
- 
-       function sD(DD, ED) {
-         return "Y" === ED ? DD.clientHeight + kD < DD.scrollHeight : "X" === ED ? DD.clientWidth + kD < DD.scrollWidth : void 0
+       getSceneUniformBuffer() {
+         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
```

#### 481. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9280-L9283` → after: `L30578-L30581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30578-L30581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30578-L30581) · [Before (L9280-L9283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9280-L9283)

```diff
- 
-       function ID(ED, aD) {
-         const cD = DD.getComputedStyle(ED, null)["overflow" + aD];
-         return "auto" === cD || "scroll" === cD
+       createSceneUniformBuffer(UU, pU) {
+         const aU = "boolean" === typeof pU ? pU : pU?.trackUBOsInFrame,
+           EU = new AU.d(this._engine, void 0, !1, UU ?? "ip", void 0, aU);
+         return EU.addUniform("viewProjection", 16), EU.addUniform("view", 16), EU.addUniform("projection", 16), EU.addUniform("vEyePosition", 4), EU.addUniform("inverseProjection", 16), EU
```

#### 482. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9285-L9289` → after: `L30583-L30584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30583-L30584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30583-L30584) · [Before (L9285-L9289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9285-L9289)

```diff
- 
-       function uD(DD) {
-         const ED = sD(DD, "Y") && ID(DD, "Y"),
-           aD = sD(DD, "X") && ID(DD, "X");
-         return ED || aD
+       setSceneUniformBuffer(UU) {
+         this._sceneUbo = UU, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
```

#### 483. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9291-L9295` → after: `L30586-L30587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30586-L30587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30586-L30587) · [Before (L9291-L9295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9291-L9295)

```diff
- 
-       function yD(ED) {
-         let aD, cD, kD, TD = (mD() - ED.startTime) / 468;
-         var vD;
-         TD = TD > 1 ? 1 : TD, vD = TD, aD = .5 * (1 - Math.cos(Math.PI * vD)), cD = ED.startX + (ED.x - ED.startX) * aD, kD = ED.startY + (ED.y - ED.startY) * aD, ED.method.call(ED.scrollable, cD, kD), cD === ED.x && kD === ED.y || DD.requestAnimationFrame(yD.bind(DD, ED))
+       get floatingOriginMode() {
+         return void 0 !== this._floatingOriginScene
```

#### 484. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9297-L9309` → after: `L30589-L30590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30589-L30590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30589-L30590) · [Before (L9297-L9309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9297-L9309)

```diff
- 
-       function SD(aD, kD, TD) {
-         let nD, sD, ID, uD;
-         const SD = mD();
-         aD === ED.body ? (nD = DD, sD = DD.scrollX || DD.pageXOffset, ID = DD.scrollY || DD.pageYOffset, uD = cD.scroll) : (nD = aD, sD = aD.scrollLeft, ID = aD.scrollTop, uD = vD), yD({
-           scrollable: nD,
-           method: uD,
-           startTime: SD,
-           startX: sD,
-           startY: ID,
-           x: kD,
-           y: TD
-         })
+       get floatingOriginOffset() {
+         return this.floatingOriginMode ? this._eyePosition : DU.t.ZeroReadOnly
```

#### 485. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9311-L9346` → after: `L30592-L30593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30592-L30593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30592-L30593) · [Before (L9311-L9346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9311-L9346)

```diff
-       DD.scroll = DD.scrollTo = function() {
-         void 0 !== arguments[0] && (!0 !== nD(arguments[0]) ? SD.call(DD, ED.body, void 0 !== arguments[0].left ? ~~arguments[0].left : DD.scrollX || DD.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : DD.scrollY || DD.pageYOffset) : cD.scroll.call(DD, void 0 !== a … [truncated]
-       }, DD.scrollBy = function() {
-         void 0 !== arguments[0] && (nD(arguments[0]) ? cD.scrollBy.call(DD, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : SD.ca … [truncated]
-       }, aD.prototype.scroll = aD.prototype.scrollTo = function() {
-         if (void 0 === arguments[0]) return;
-         if (!0 === nD(arguments[0])) {
-           if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
-           return void cD.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop … [truncated]
-         }
-         const DD = arguments[0].left,
-           ED = arguments[0].top;
-         SD.call(this, this, "undefined" === typeof DD ? this.scrollLeft : ~~DD, "undefined" === typeof ED ? this.scrollTop : ~~ED)
-       }, aD.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== nD(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
- ... (20 more removed lines; see GitHub link above)
+       getUniqueId() {
+         return kU.UniqueId
```

#### 486. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9348-L9355` → after: `L30595-L30601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30595-L30601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30595-L30601) · [Before (L9348-L9355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9348-L9355)

```diff
-     }
-     Hv.addCustomEvent = (DD, ED) => {
-       if (!tv) throw new Error("please add custom event after start recording");
-       Pv({
-         type: HT.Custom,
-         data: {
-           tag: DD,
-           payload: ED
+       addMesh(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this._blockEntityCollection && (this.meshes.push(UU), UU._resyncLightSources(), UU.parent || UU._addToSceneRootNodes(), cU.c.SetImmediate((() => {
+             this.onNewMeshAddedObservable.notifyObservers(UU)
+           })), pU)) {
+           const pU = UU.getChildMeshes();
+           for (const UU of pU) this.addMesh(UU)
```

#### 487. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9370-L9375` → after: `L30604-L30623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30604-L30623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30604-L30623) · [Before (L9370-L9375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9370-L9375)

```diff
-       addAction(DD) {
-         const ED = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= DD.delay) this.actions.push(DD);
-         else {
-           const ED = this.findActionIndex(DD);
-           this.actions.splice(ED, 0, DD)
+       removeMesh(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const aU = this.meshes.indexOf(UU);
+         if (-1 !== aU && (this.meshes.splice(aU, 1), UU.parent || UU._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(UU), this.onMeshRemovedObservable.notifyObservers(UU), pU) {
+           const pU = UU.getChildMeshes();
+           for (const UU of pU) this.removeMesh(UU)
+         }
+         return aU
+       }
+       addTransformNode(UU) {
+         this._blockEntityCollection || UU.CpU() === this && -1 !== UU._indexInSceneTransformNodesArray || (UU._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(UU), UU.parent || UU._addToSceneRootNodes(), this.onNewTransformNodeAddedObservabl … [truncated]
+       }
+       removeTransformNode(UU) {
+         const pU = UU._indexInSceneTransformNodesArray;
+         if (-1 !== pU) {
+           if (pU !== this.transformNodes.length - 1) {
+ ... (4 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9377` → after: `L30625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30625) · [Before (L9377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9377)

```diff
-         ED && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+         return this.onTransformNodeRemovedObservable.notifyObservers(UU), pU
```

#### 489. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9379-L9380` → after: `L30627-L30629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30627-L30629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30627-L30629) · [Before (L9379-L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9379-L9380)

```diff
-       start() {
-         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       removeSkeleton(UU) {
+         const pU = this.skeletons.indexOf(UU);
+         return -1 !== pU && (this.skeletons.splice(pU, 1), this.onSkeletonRemovedObservable.notifyObservers(UU), this._executeActiveContainerCleanup(this._activeSkeletons)), pU
```

#### 490. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9382-L9383` → after: `L30631-L30633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30631-L30633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30631-L30633) · [Before (L9382-L9383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9382-L9383)

```diff
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
+       removeMorphTargetManager(UU) {
+         const pU = this.morphTargetManagers.indexOf(UU);
+         return -1 !== pU && this.morphTargetManagers.splice(pU, 1), pU
```

#### 491. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9385-L9390` → after: `L30635-L30639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30635-L30639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30635-L30639) · [Before (L9385-L9390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9385-L9390)

```diff
-       rafCheck() {
-         const DD = performance.now();
-         for (this.timeOffset += (DD - this.lastTimestamp) * this.speed, this.lastTimestamp = DD; this.actions.length;) {
-           const DD = this.actions[0];
-           if (!(this.timeOffset >= DD.delay)) break;
-           this.actions.shift(), DD.doAction()
+       removeLight(UU) {
+         const pU = this.lights.indexOf(UU);
+         if (-1 !== pU) {
+           for (const pU of this.meshes) pU._removeLightSource(UU, !1);
+           this.lights.splice(pU, 1), this.sortLightsByPriority(), UU.parent || UU._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(UU)
```

#### 492. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9392` → after: `L30641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30641) · [Before (L9392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9392)

```diff
-         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
+         return pU
```

#### 493. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9394-L9395` → after: `L30643-L30648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30643-L30648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30643-L30648) · [Before (L9394-L9395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9394-L9395)

```diff
-       clear() {
-         this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
+       removeCamera(UU) {
+         const pU = this.cameras.indexOf(UU);
+         if (-1 !== pU && (this.cameras.splice(pU, 1), UU.parent || UU._removeFromSceneRootNodes()), this.activeCameras) {
+           const pU = this.activeCameras.indexOf(UU); - 1 !== pU && this.activeCameras.splice(pU, 1)
+         }
+         return this.activeCamera === UU && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(UU), pU
```

#### 494. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9397-L9398` → after: `L30650-L30652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30650-L30652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30650-L30652) · [Before (L9397-L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9397-L9398)

```diff
-       setSpeed(DD) {
-         this.speed = DD
+       removeParticleSystem(UU) {
+         const pU = this.particleSystems.indexOf(UU);
+         return -1 !== pU && (this.particleSystems.splice(pU, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(UU), pU
```

#### 495. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9400-L9401` → after: `L30654-L30656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30654-L30656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30654-L30656) · [Before (L9400-L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       removeAnimation(UU) {
+         const pU = this.animations.indexOf(UU);
+         return -1 !== pU && this.animations.splice(pU, 1), pU
```

#### 496. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9403-L9411` → after: `L30658-L30672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30658-L30672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30658-L30672) · [Before (L9403-L9411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9403-L9411)

```diff
-       findActionIndex(DD) {
-         let ED = 0,
-           aD = this.actions.length - 1;
-         for (; ED <= aD;) {
-           const cD = Math.floor((ED + aD) / 2);
-           if (this.actions[cD].delay < DD.delay) ED = cD + 1;
-           else {
-             if (!(this.actions[cD].delay > DD.delay)) return cD + 1;
-             aD = cD - 1
+       stopAnimation(UU, pU, aU) {}
+       removeAnimationGroup(UU) {
+         const pU = this.animationGroups.indexOf(UU);
+         return -1 !== pU && this.animationGroups.splice(pU, 1), this.onAnimationGroupRemovedObservable.notifyObservers(UU), pU
+       }
+       removeMultiMaterial(UU) {
+         const pU = this.multiMaterials.indexOf(UU);
+         return -1 !== pU && this.multiMaterials.splice(pU, 1), this.onMultiMaterialRemovedObservable.notifyObservers(UU), pU
+       }
+       removeMaterial(UU) {
+         const pU = UU._indexInSceneMaterialArray;
+         if (-1 !== pU && pU < this.materials.length) {
+           if (pU !== this.materials.length - 1) {
+             const UU = this.materials[this.materials.length - 1];
+             this.materials[pU] = UU, UU._indexInSceneMaterialArray = pU
```

#### 497. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9414` → after: `L30676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30676) · [Before (L9414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9414)

```diff
-         return ED
+         return this.onMaterialRemovedObservable.notifyObservers(UU), pU
```

#### 498. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9416-L9422` → after: `L30678-L30680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30678-L30680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30678-L30680) · [Before (L9416-L9422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9416-L9422)

```diff
-     }
- 
-     function qv(DD, ED) {
-       if (DD.type === HT.IncrementalSnapshot && DD.data.source === QT.MouseMove && DD.data.positions && DD.data.positions.length) {
-         const aD = DD.data.positions[0].timeOffset,
-           cD = DD.timestamp + aD;
-         return DD.delay = cD - ED, cD - ED
+       removeActionManager(UU) {
+         const pU = this.actionManagers.indexOf(UU);
+         return -1 !== pU && this.actionManagers.splice(pU, 1), pU
```

#### 499. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9424-L9443` → after: `L30682-L30708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30682-L30708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30682-L30708) · [Before (L9424-L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9424-L9443)

```diff
-       return DD.delay = DD.timestamp - ED, DD.delay
-     }
- 
-     function Bv(DD, ED) {
-       var aD = "function" == typeof Symbol && DD[Symbol.iterator];
-       if (!aD) return DD;
-       var cD, mD, kD = aD.call(DD),
-         TD = [];
-       try {
-         for (;
-           (void 0 === ED || ED-- > 0) && !(cD = kD.next()).done;) TD.push(cD.value)
-       } catch (vD) {
-         mD = {
-           error: vD
-         }
-       } finally {
- ... (4 more removed lines; see GitHub link above)
+       removeTexture(UU) {
+         const pU = this.textures.indexOf(UU);
+         return -1 !== pU && this.textures.splice(pU, 1), this.onTextureRemovedObservable.notifyObservers(UU), pU
+       }
+       removeFrameGraph(UU) {
+         const pU = this.frameGraphs.indexOf(UU);
+         return -1 !== pU && this.frameGraphs.splice(pU, 1), this.onFrameGraphRemovedObservable.notifyObservers(UU), pU
+       }
+       removeObjectRenderer(UU) {
+         const pU = this.objectRenderers.indexOf(UU);
+         return -1 !== pU && this.objectRenderers.splice(pU, 1), this.onObjectRendererRemovedObservable.notifyObservers(UU), pU
+       }
+       removePostProcess(UU) {
+         const pU = this.postProcesses.indexOf(UU);
+         return -1 !== pU && this.postProcesses.splice(pU, 1), this.onPostProcessRemovedObservable.notifyObservers(UU), pU
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9446-L9461` → after: `L30711-L30712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30711-L30712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30711-L30712) · [Before (L9446-L9461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9446-L9461)

```diff
-       return TD
-     }
-     var Jv, Rv;
-     (Rv = Jv || (Jv = {}))[Rv.NotStarted = 0] = "NotStarted", Rv[Rv.Running = 1] = "Running", Rv[Rv.Stopped = 2] = "Stopped";
-     var Xv = {
-       type: "xstate.init"
-     };
- 
-     function ov(DD) {
-       return void 0 === DD ? [] : [].concat(DD)
-     }
- 
-     function Lv(DD) {
-       return {
-         type: "xstate.assign",
-         assignment: DD
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(gU.b.CompareLightsPriority)
```

#### 501. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9463-L9476` → after: `L30714-L30717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30714-L30717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30714-L30717) · [Before (L9463-L9476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9463-L9476)

```diff
-     }
- 
-     function xv(DD, ED) {
-       return "string" == typeof(DD = "string" == typeof DD && ED && ED[DD] ? ED[DD] : DD) ? {
-         type: DD
-       } : "function" == typeof DD ? {
-         type: DD.name,
-         exec: DD
-       } : DD
-     }
- 
-     function iv(DD) {
-       return function(ED) {
-         return DD === ED
+       addCamera(UU) {
+         this._blockEntityCollection || (this.cameras.push(UU), cU.c.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(UU)
+         })), UU.parent || UU._addToSceneRootNodes())
```

#### 502. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9478-L9492` → after: `L30719-L30722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30719-L30722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30719-L30722) · [Before (L9478-L9492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9478-L9492)

```diff
-     }
- 
-     function zv(DD) {
-       return "string" == typeof DD ? {
-         type: DD
-       } : DD
-     }
- 
-     function fv(DD, ED) {
-       return {
-         value: DD,
-         context: ED,
-         actions: [],
-         changed: !1,
-         matches: iv(DD)
+       addSkeleton(UU) {
+         this._blockEntityCollection || (this.skeletons.push(UU), cU.c.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(UU)
+         })))
```

#### 503. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9494-L9505` → after: `L30724-L30799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30724-L30799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30724-L30799) · [Before (L9494-L9505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9494-L9505)

```diff
-     }
- 
-     function lv(DD, ED, aD) {
-       var cD = ED,
-         mD = !1;
-       return [DD.filter((function(DD) {
-         if ("xstate.assign" === DD.type) {
-           mD = !0;
-           var ED = Object.assign({}, cD);
-           return "function" == typeof DD.assignment ? ED = DD.assignment(cD, aD) : Object.keys(DD.assignment).forEach((function(mD) {
-             ED[mD] = "function" == typeof DD.assignment[mD] ? DD.assignment[mD](cD, aD) : DD.assignment[mD]
-           })), cD = ED, !1
+       addParticleSystem(UU) {
+         this._blockEntityCollection || (this.particleSystems.push(UU), cU.c.SetImmediate((() => {
+           this.onNewParticleSystemAddedObservable.notifyObservers(UU)
+         })))
+       }
+       addAnimation(UU) {
+         this._blockEntityCollection || this.animations.push(UU)
+       }
+       addAnimationGroup(UU) {
+         this._blockEntityCollection || (this.animationGroups.push(UU), cU.c.SetImmediate((() => {
+           this.onNewAnimationGroupAddedObservable.notifyObservers(UU)
+         })))
+       }
+       addMultiMaterial(UU) {
+         this._blockEntityCollection || (this.multiMaterials.push(UU), cU.c.SetImmediate((() => {
+           this.onNewMultiMaterialAddedObservable.notifyObservers(UU)
+ ... (60 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9507-L9719` → after: `L30801-L30804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30801-L30804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30801-L30804) · [Before (L9507-L9719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9507-L9719)

```diff
-         return !0
-       })), cD, mD]
-     }
- 
-     function hv(DD, ED) {
-       void 0 === ED && (ED = {});
-       var aD = Bv(lv(ov(DD.states[DD.initial].entry).map((function(DD) {
-           return xv(DD, ED.actions)
-         })), DD.context, Xv), 2),
-         cD = aD[0],
-         mD = aD[1],
-         kD = {
-           config: DD,
-           _options: ED,
-           initialState: {
-             value: DD.initial,
- ... (197 more removed lines; see GitHub link above)
+         if (UU)
+           for (let aU = 0; aU < this.multiMaterials.length; aU++) {
+             const UU = this.multiMaterials[aU];
+             if (pU(UU)) return UU
```

#### 505. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9722-L9870` → after: `L30864-L30870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30864-L30870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30864-L30870) · [Before (L9722-L9870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9722-L9870)

```diff
-       }, {
-         actions: {
-           castEvent: Lv({
-             lastPlayedEvent: (DD, ED) => "CAST_EVENT" === ED.type ? ED.payload.event : DD.lastPlayedEvent
-           }),
-           recordTimeOffset: Lv(((DD, ED) => {
-             let aD = DD.timeOffset;
-             return "payload" in ED && "timeOffset" in ED.payload && (aD = ED.payload.timeOffset), {
-               ...DD,
-               timeOffset: aD,
-               baselineTime: DD.events[0].timestamp + aD
-             }
-           })),
-           play(DD) {
-             var ED;
-             const {
- ... (133 more removed lines; see GitHub link above)
+         return null
+       }
+       getBoneByName(UU) {
+         for (let pU = 0; pU < this.skeletons.length; pU++) {
+           const aU = this.skeletons[pU];
+           for (let pU = 0; pU < aU.bones.length; pU++)
+             if (aU.bones[pU].name === UU) return aU.bones[pU]
```

#### 506. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9872` → after: `L30872-L30882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30872-L30882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30872-L30882) · [Before (L9872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9872)

```diff
-         return cD
+         return null
+       }
+       getLightByName(UU) {
+         for (let pU = 0; pU < this.lights.length; pU++)
+           if (this.lights[pU].name === UU) return this.lights[pU];
+         return null
+       }
+       getLightById(UU) {
+         for (let pU = 0; pU < this.lights.length; pU++)
+           if (this.lights[pU].id === UU) return this.lights[pU];
+         return null
```

#### 507. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9874-L9906` → after: `L30884-L30887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30884-L30887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30884-L30887) · [Before (L9874-L9906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9874-L9906)

```diff
-     }
-     const dv = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function Dn(DD) {
-       let {
-         mutation: ED,
-         target: aD,
-         type: cD,
-         imageMap: mD,
-         errorHandler: kD
-       } = DD;
-       try {
-         const DD = function(DD, ED) {
-           try {
-             return ED === BT.WebGL ? DD.getContext("webgl") || DD.getContext("experimental-webgl") : DD.getContext("webgl2")
-           } catch (aD) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       getLightByUniqueId(UU) {
+         for (let pU = 0; pU < this.lights.length; pU++)
+           if (this.lights[pU].uniqueId === UU) return this.lights[pU];
+         return null
```

#### 508. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9908-L9932` → after: `L30889-L30925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30889-L30925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30889-L30925) · [Before (L9908-L9932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9908-L9932)

```diff
-     }
-     async function En(DD) {
-       let {
-         event: ED,
-         mutation: aD,
-         target: cD,
-         imageMap: mD,
-         canvasEventMap: kD,
-         errorHandler: TD
-       } = DD;
-       try {
-         const DD = kD.get(ED) || aD,
-           vD = "commands" in DD ? DD.commands : [DD];
-         if ([BT.WebGL, BT.WebGL2].includes(aD.type)) {
-           for (let DD = 0; DD < vD.length; DD++) {
-             const ED = vD[DD];
- ... (9 more removed lines; see GitHub link above)
+       getParticleSystemById(UU) {
+         for (let pU = 0; pU < this.particleSystems.length; pU++)
+           if (this.particleSystems[pU].id === UU) return this.particleSystems[pU];
+         return null
+       }
+       getGeometryById(UU) {
+         for (let pU = 0; pU < this.geometries.length; pU++)
+           if (this.geometries[pU].id === UU) return this.geometries[pU];
+         return null
+       }
+       _getGeometryByUniqueId(UU) {
+         if (this._geometriesByUniqueId) {
+           const pU = this._geometriesByUniqueId[UU];
+           if (void 0 !== pU) return this.geometries[pU]
+         } else
+           for (let pU = 0; pU < this.geometries.length; pU++)
+ ... (21 more added lines; see GitHub link above)
```

#### 509. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9934-L9963` → after: `L30927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30927) · [Before (L9934-L9963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9934-L9963)

```diff
-         await async function(DD) {
-           let {
-             event: ED,
-             mutations: aD,
-             target: cD,
-             imageMap: mD,
-             errorHandler: kD
-           } = DD;
-           const TD = cD.getContext("2d");
-           if (!TD) return void kD(aD[0], new Error("Canvas context is null"));
-           const vD = aD.map((async DD => Promise.all(DD.args.map(Ov(mD, TD)))));
-           (await Promise.all(vD)).forEach(((DD, cD) => {
-             const vD = aD[cD];
-             try {
-               if (vD.setter) return void(TD[vD.property] = vD.args[0]);
-               const aD = TD[vD.property];
- ... (14 more removed lines; see GitHub link above)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(UU), !0
```

#### 510. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9965-L9969` → after: `L30929-L30939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30929-L30939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30929-L30939) · [Before (L9965-L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9965-L9969)

```diff
-     }
-     class an {
-       constructor(DD) {
-         kD(this, "mediaMap", new Map), kD(this, "warn"), kD(this, "service"), kD(this, "speedService"), kD(this, "emitter"), kD(this, "getCurrentTime"), kD(this, "metadataCallbackMap", new Map), this.warn = DD.warn, this.service = DD.service, this.speedService = DD.speedService,  … [truncated]
-           this.syncAllMediaElements()
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(UU) {
+         for (let pU = 0; pU < this.meshes.length; pU++)
+           if (this.meshes[pU].id === UU) return this.meshes[pU];
+         return null
+       }
+       getMeshesById(UU) {
+         return this.meshes.filter((function(pU) {
+           return pU.id === UU
```

#### 511. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9972-L9977` → after: `L30942-L30954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30942-L30954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30942-L30954) · [Before (L9972-L9977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9972-L9977)

```diff
-       syncAllMediaElements() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((ED, aD) => {
-           this.syncTargetWithState(aD), DD.pause && aD.pause()
+       getTransformNodeById(UU) {
+         for (let pU = 0; pU < this.transformNodes.length; pU++)
+           if (this.transformNodes[pU].id === UU) return this.transformNodes[pU];
+         return null
+       }
+       getTransformNodeByUniqueId(UU) {
+         for (let pU = 0; pU < this.transformNodes.length; pU++)
+           if (this.transformNodes[pU].uniqueId === UU) return this.transformNodes[pU];
+         return null
+       }
+       getTransformNodesById(UU) {
+         return this.transformNodes.filter((function(pU) {
+           return pU.id === UU
```

#### 512. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9980-L9981` → after: `L30957-L30960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30957-L30960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30957-L30960) · [Before (L9980-L9981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9980-L9981)

```diff
-       start() {
-         this.syncAllMediaElements()
+       getMeshByUniqueId(UU) {
+         for (let pU = 0; pU < this.meshes.length; pU++)
+           if (this.meshes[pU].uniqueId === UU) return this.meshes[pU];
+         return null
```

#### 513. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9983-L9986` → after: `L30962-L30965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30962-L30965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30962-L30965) · [Before (L9983-L9986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9983-L9986)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       getLastMeshById(UU) {
+         for (let pU = this.meshes.length - 1; pU >= 0; pU--)
+           if (this.meshes[pU].id === UU) return this.meshes[pU];
+         return null
```

#### 514. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L9988-L10016` → after: `L30967-L30970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30967-L30970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30967-L30970) · [Before (L9988-L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L9988-L10016)

```diff
-       seekTo(DD) {
-         let {
-           time: ED,
-           target: aD,
-           mediaState: cD
-         } = DD;
-         if (cD.isPlaying) {
-           const DD = (ED - cD.lastInteractionTimeOffset) / 1e3 * cD.playbackRate,
-             mD = "duration" in aD && aD.duration;
-           if (Number.isNaN(mD)) return void this.waitForMetadata(aD);
-           let kD = cD.currentTimeAtLastInteraction + DD;
-           aD.loop && !1 !== mD && (kD %= mD), aD.currentTime = kD
-         } else aD.pause(), aD.currentTime = cD.currentTimeAtLastInteraction
-       }
-       waitForMetadata(DD) {
-         if (this.metadataCallbackMap.has(DD)) return;
- ... (13 more removed lines; see GitHub link above)
+       getLastTransformNodeById(UU) {
+         for (let pU = this.transformNodes.length - 1; pU >= 0; pU--)
+           if (this.transformNodes[pU].id === UU) return this.transformNodes[pU];
+         return null
```

#### 515. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10018-L10040` → after: `L30972-L30985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30972-L30985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30972-L30985) · [Before (L10018-L10040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10018-L10040)

```diff
-       getMediaStateFromMutation(DD) {
-         let {
-           target: ED,
-           timeOffset: aD,
-           mutation: cD
-         } = DD;
-         const mD = this.mediaMap.get(ED),
-           {
-             type: kD,
-             playbackRate: TD,
-             currentTime: vD,
-             muted: nD,
-             volume: sD,
-             loop: ID
-           } = cD;
-         return {
- ... (7 more removed lines; see GitHub link above)
+       getLastEntryById(UU) {
+         let pU;
+         for (pU = this.meshes.length - 1; pU >= 0; pU--)
+           if (this.meshes[pU].id === UU) return this.meshes[pU];
+         for (pU = this.transformNodes.length - 1; pU >= 0; pU--)
+           if (this.transformNodes[pU].id === UU) return this.transformNodes[pU];
+         for (pU = this.cameras.length - 1; pU >= 0; pU--)
+           if (this.cameras[pU].id === UU) return this.cameras[pU];
+         for (pU = this.lights.length - 1; pU >= 0; pU--)
+           if (this.lights[pU].id === UU) return this.lights[pU];
+         for (pU = this.skeletons.length - 1; pU >= 0; pU--) {
+           const aU = this.skeletons[pU];
+           for (let pU = aU.bones.length - 1; pU >= 0; pU--)
+             if (aU.bones[pU].id === UU) return aU.bones[pU]
```

#### 516. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10043-L10059` → after: `L30989-L31054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30989-L31054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30989-L31054) · [Before (L10043-L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10043-L10059)

```diff
-       syncTargetWithState(DD) {
-         const ED = this.mediaMap.get(DD);
-         if (!ED) return;
-         const {
-           muted: aD,
-           loop: cD,
-           volume: mD,
-           isPlaying: kD
-         } = ED, TD = this.service.state.matches("paused"), vD = ED.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: DD,
-             mediaState: ED
-           }), DD.volume !== mD && (DD.volume = mD), DD.muted = aD, DD.loop = cD, DD.playbackRate !== vD && (DD.playbackRate = vD), kD && !TD ? DD.play() : DD.pause()
-         } catch (nD) {
- ... (1 more removed lines; see GitHub link above)
+       getNodeById(UU) {
+         const pU = this.getMeshById(UU);
+         if (pU) return pU;
+         const aU = this.getTransformNodeById(UU);
+         if (aU) return aU;
+         const EU = this.getLightById(UU);
+         if (EU) return EU;
+         const cU = this.getCameraById(UU);
+         if (cU) return cU;
+         const XU = this.getBoneById(UU);
+         return XU || null
+       }
+       getNodeByName(UU) {
+         const pU = this.getMeshByName(UU);
+         if (pU) return pU;
+         const aU = this.getTransformNodeByName(UU);
+ ... (50 more added lines; see GitHub link above)
```

#### 517. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10062-L10100` → after: `L31058-L31066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31058-L31066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31058-L31066) · [Before (L10062-L10100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10062-L10100)

```diff
-       addMediaElements(DD, ED, aD) {
-         if (!["AUDIO", "VIDEO"].includes(DD.nodeName)) return;
-         const cD = DD,
-           mD = aD.getMeta(cD);
-         if (!mD || !("attributes" in mD)) return;
-         const kD = this.service.state.matches("paused"),
-           TD = mD.attributes;
-         let vD = !1;
-         vD = TD.rr_mediaState ? "played" === TD.rr_mediaState : null !== cD.getAttribute("autoplay"), vD && kD && cD.pause();
-         let nD = 1;
-         "number" === typeof TD.rr_mediaPlaybackRate && (nD = TD.rr_mediaPlaybackRate);
-         let sD = !1;
-         sD = "boolean" === typeof TD.rr_mediaMuted ? TD.rr_mediaMuted : null !== cD.getAttribute("muted");
-         let ID = !1;
-         ID = "boolean" === typeof TD.rr_mediaLoop ? TD.rr_mediaLoop : null !== cD.getAttribute("loop");
-         let uD = 1;
- ... (23 more removed lines; see GitHub link above)
+       getMorphTargetByName(UU) {
+         for (let pU = 0; pU < this.morphTargetManagers.length; ++pU) {
+           const aU = this.morphTargetManagers[pU];
+           for (let pU = 0; pU < aU.numTargets; ++pU) {
+             const EU = aU.getTarget(pU);
+             if (EU.name === UU) return EU
+           }
+         }
+         return null
```

#### 518. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10102-L10103` → after: `L31068-L31073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31068-L31073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31068-L31073) · [Before (L10102-L10103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10102-L10103)

```diff
-       isSupportedMediaElement(DD) {
-         return ["AUDIO", "VIDEO"].includes(DD.nodeName)
+       getPostProcessByName(UU) {
+         for (let pU = 0; pU < this.postProcesses.length; ++pU) {
+           const aU = this.postProcesses[pU];
+           if (aU.name === UU) return aU
+         }
+         return null
```

#### 519. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10105-L10106` → after: `L31075-L31076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31075-L31076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31075-L31076) · [Before (L10105-L10106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10105-L10106)

```diff
-       reset() {
-         this.mediaMap.clear()
+       isActiveMesh(UU) {
+         return -1 !== this._activeMeshes.indexOf(UU)
```

#### 520. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10108-L10143` → after: `L31078-L31096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31078-L31096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31078-L31096) · [Before (L10108-L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10108-L10143)

```diff
-     }
- 
-     function cn(DD, ED) {
-       if ("DIALOG" !== DD.nodeName || DD instanceof Ek) return;
-       const aD = DD,
-         cD = aD.open,
-         mD = cD && aD.matches("dialog:modal"),
-         kD = aD.getAttribute("rr_open_mode"),
-         TD = "string" === typeof(null == ED ? void 0 : ED.attributes.open) || "string" === typeof aD.getAttribute("open"),
-         vD = "modal" === kD;
-       cD && !(mD && "non-modal" === kD || !mD && vD) || (aD.isConnected ? (cD && aD.close(), TD && (vD ? aD.showModal() : aD.show())) : console.warn("dialog is not attached to the dom", aD))
-     }
- 
-     function mn(DD, ED) {
-       if ("DIALOG" !== DD.nodeName || DD instanceof Ek) return;
-       const aD = DD;
- ... (20 more removed lines; see GitHub link above)
+       get uid() {
+         return this._uid || (this._uid = EU.g.RandomId()), this._uid
+       }
+       addExternalData(UU, pU) {
+         return this._externalData || (this._externalData = new sU), this._externalData.add(UU, pU)
+       }
+       getExternalData(UU) {
+         return this._externalData ? this._externalData.get(UU) : null
+       }
+       getOrAddExternalDataWithFactory(UU, pU) {
+         return this._externalData || (this._externalData = new sU), this._externalData.getOrAddWithFactory(UU, pU)
+       }
+       removeExternalData(UU) {
+         return this._externalData.remove(UU)
+       }
+       _evaluateSubMesh(UU, pU, aU, EU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 521. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10146-L10221` → after: `L31101-L31156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31101-L31156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31101-L31156) · [Before (L10146-L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10146-L10221)

```diff
-       },
-       Tn = "[replayer]",
-       vn = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function nn(DD) {
-       return DD.type == HT.IncrementalSnapshot && (DD.data.source == QT.TouchMove || DD.data.source == QT.MouseInteraction && DD.data.type == rT.TouchStart)
-     }
-     class sn {
-       constructor(DD, ED) {
-         var aD = this;
-         if (kD(this, "wrapper"), kD(this, "iframe"), kD(this, "UNSAFE_replayCanvas", !1), kD(this, "service"), kD(this, "speedService"), kD(this, "config"), kD(this, "usingVirtualDom", !1), kD(this, "virtualDom", new Ak), kD(this, "mouse"), kD(this, "mouseTail", null), kD(this, " … [truncated]
- ... (60 more removed lines; see GitHub link above)
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(UU) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== UU && (UU && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = UU)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let UU = 0; UU < this.activeCameras.length; UU++) {
+             const pU = this.activeCameras[UU];
+             pU && pU._activeMeshes && pU._activeMeshes.dispose()
+           }
+ ... (40 more added lines; see GitHub link above)
```

#### 522. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10223-L10240` → after: `L31158-L31217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31158-L31217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31158-L31217) · [Before (L10223-L10240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10223-L10240)

```diff
-             return () => {
-               ED && ED();
-               for (const ED of aD.config.plugins || []) ED.handler && ED.handler(DD, cD, {
-                 replayer: aD
-               });
-               aD.service.send({
-                 type: "CAST_EVENT",
-                 payload: {
-                   event: DD
-                 }
-               });
-               const mD = aD.service.state.context.events.length - 1;
-               if (!aD.config.liveMode && DD === aD.service.state.context.events[mD]) {
-                 const ED = () => {
-                   mD < aD.service.state.context.events.length - 1 || (aD.backToNormal(), aD.service.send("END"), aD.emitter.emit(RT.Finish))
-                 };
- ... (2 more removed lines; see GitHub link above)
+           })), this
+         }
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = XU, this._skipEvaluateActiveMeshesCompletely = UU, EU)
+               for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._freeze();
+             pU && pU()
+           } else aU && aU("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let UU = 0; UU < this.meshes.length; UU++) {
+           const pU = this.meshes[UU];
+           pU._internalAbstractMeshDataInfo && (pU._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+ ... (44 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10242` → after: `L31219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31219) · [Before (L10242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10242)

```diff
-               aD.emitter.emit(RT.EventCast, DD)
+               pU._activate(this._renderId, !1) && (pU.isAnInstance ? pU._internalAbstractMeshDataInfo._actAsRegularMesh && (HU = pU) : HU._internalAbstractMeshDataInfo._onlyForInstances = !1, HU._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(pU, HU)), pU._postActi … [truncated]
```

#### 524. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10244-L10291` → after: `L31221-L31299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31221-L31299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31221-L31299) · [Before (L10244-L10291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10244-L10291)

```diff
-           })), !(null == ED ? void 0 : ED.liveMode) && DD.length < 2) throw new Error("Replayer need at least 2 events.");
-         const cD = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
-           skipInactive: !1,
-           inactivePeriodThreshold: 1e4,
-           showWarning: !0,
-           showDebug: !1,
-           blockClass: "rr-block",
-           liveMode: !1,
-           insertStyleRules: [],
-           triggerFocus: !0,
-           UNSAFE_replayCanvas: !1,
-           pauseAnimation: !0,
- ... (32 more removed lines; see GitHub link above)
+           }
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let UU = 0; UU < this.particleSystems.length; UU++) {
+             const pU = this.particleSystems[UU];
+             if (!pU.isStarted() || !pU.emitter) continue;
+             const aU = pU.emitter;
+             aU.position && !aU.isEnabled() || (this._activeParticleSystems.push(pU), pU.animate(), this._renderingManager.dispatchParticles(pU))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(UU) {
+         this._skeletonsEnabled && UU.skeleton && (this._activeSkeletons.pushNoDuplicate(UU.skeleton) && (UU.skeleton.prepare(), this._activeBones.addCount(UU.skeleton.bones.length, !1)), UU.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(UU) && this.frameG … [truncated]
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 525. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10299-L10305` → after: `L31302-L31357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31302-L31357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31302-L31357) · [Before (L10299-L10305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10299-L10305)

```diff
-             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
-               for (const DD in this.legacy_missingNodeRetryMap) try {
-                 const ED = this.legacy_missingNodeRetryMap[DD],
-                   cD = Wk(ED.node, this.mirror, this.virtualDom.mirror);
-                 ek(cD, ED.node, aD, this.virtualDom.mirror), ED.node = cD
-               } catch (ED) {
-                 this.warn(ED)
+             pU && UU && (pU.renderList.data = UU, pU.renderList.length = UU.length), EU.g.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const pU = this.getBoundingBoxRenderer?.();
+             pU && !UU && (UU = pU.renderList.length > 0 ? pU.renderList.data.slice() : [], UU.length = pU.renderList.length);
+             for (let UU = 0, aU = this._cameraDrawRenderTargetStage; UU < aU.length; UU++) {
+               XU = aU[UU].action(this.activeCamera) || XU
+             }
+             pU && UU && (pU.renderList.data = UU, pU.renderList.length = UU.length)
+           }
+           this._intermediateRendering = !1
+         }
+         XU && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || UU._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let EU = 0, HU = this._beforeCameraDrawStage; EU < HU.length; EU++) {
+           HU[EU].action(this.activeCamera)
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 526. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10307-L10311` → after: `L31359-L31386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31359-L31386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31359-L31386) · [Before (L10307-L10311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10307-L10311)

```diff
-             this.constructedStyleMutations.forEach((DD => {
-               this.applyStyleSheetMutation(DD)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((DD => {
-               this.applyAdoptedStyleSheet(DD)
-             })), this.adoptedStyleSheets = []
+             }
+         }
+       }
+       _advancePhysicsEngineStep(UU) {}
+       _animate(UU) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let UU = Math.max(da.MinDeltaTime, Math.min(this._engine.getDeltaTime(), da.MaxDeltaTime)) + this._timeAccumulator;
+           const pU = this._engine.getTimeStep(),
+             aU = 1e3 / pU / 1e3;
+           let EU = 0;
+           const cU = this._engine.getLockstepMaxSteps();
+           let XU = Math.floor(UU / pU);
+           for (XU = Math.min(XU, cU); UU > 0 && EU < XU;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = pU * aU, this._animate(pU), this.onAfterAnimationsObservable.notifyObservers(this), this.jpU && this._advancePhysicsEngineStep(pU), this.onAfterStep … [truncated]
+           this._timeAccumulator = UU < 0 ? 0 : UU
+         } else {
+ ... (12 more added lines; see GitHub link above)
```

#### 527. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10313-L10315` → after: `L31388-L31415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31388-L31415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31388-L31415) · [Before (L10313-L10315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10313-L10315)

```diff
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [DD, ED] = this.lastMouseDownEvent;
-             DD.dispatchEvent(ED)
+       }
+       resetDrawCache(UU) {
+         if (this.meshes)
+           for (const pU of this.meshes) pU.resetDrawCache(UU)
+       }
+       _renderWithFrameGraph() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, UU)
+           for (const aU of this.cameras)
+             if (aU.update(), 0 !== aU.cameraRigMode)
+               for (let UU = 0; UU < aU._rigCameras.length; UU++) aU._rigCameras[UU].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(pU)
+         } finally {
+ ... (12 more added lines; see GitHub link above)
```

#### 528. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10317-L10355` → after: `L31417-L31431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31417-L31431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31417-L31431) · [Before (L10317-L10355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10317-L10355)

```diff
-           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
-         })), this.emitter.on(RT.PlayBack, (() => {
-           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
-         }));
-         const mD = new rv([], {
-           speed: this.config.speed
-         });
-         this.service = pv({
-           events: DD.map((DD => ED && ED.unpackFn ? ED.unpackFn(DD) : DD)).sort(((DD, ED) => DD.timestamp - ED.timestamp)),
-           timer: mD,
-           timeOffset: 0,
-           baselineTime: 0,
-           lastPlayedEvent: null
-         }, {
-           getCastFn: this.getCastFn,
-           applyEventsSynchronously: this.applyEventsSynchronously,
- ... (23 more removed lines; see GitHub link above)
+           EU.g.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let aU = 0, EU = this._beforeClearStage; aU < EU.length; aU++) {
+           EU[aU].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const pU = this.getActiveMeshCandidates(),
+             aU = pU.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let UU = 0; UU < aU; UU++) {
+                 const aU = pU.data[UU];
+                 aU._internalAbstractMeshDataInfo._wasActiveLastFrame && aU.computeWorldMatrix()
```

#### 529. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10357-L10367` → after: `L31433-L31448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31433-L31448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31433-L31448) · [Before (L10357-L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10357-L10367)

```diff
-             },
-             skipping: {
-               on: {
-                 BACK_TO_NORMAL: {
-                   target: "normal",
-                   actions: ["restoreSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
+             if (this.particlesEnabled) {
+               const UU = this._activeParticleSystems.length;
+               for (let pU = 0; pU < UU; pU++) this._activeParticleSystems.data[pU].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let EU = 0; EU < aU; EU++) {
+               const aU = pU.data[EU];
+               aU._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, aU.isBlocked || (this._totalVertices.addCount(aU.getTotalVertices(), !1), aU.isReady() && aU.isEnabled() && !aU.VA.hasAZeroComponent && (aU.computeWorldMatrix(UU), aU.actionManager && aU.actionManager.hasSpe … [truncated]
+             }
+             if (this.particlesEnabled)
+               for (let UU = 0; UU < this.particleSystems.length; UU++) {
+                 const pU = this.particleSystems[UU];
+                 if (!pU.isStarted() || !pU.emitter) continue;
+                 const aU = pU.emitter;
+                 aU.position && !aU.isEnabled() || (this._activeParticleSystems.push(pU), pU.animate())
```

#### 530. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10371-L10380` → after: `L31502-L31566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31502-L31566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31502-L31566) · [Before (L10371-L10380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10371-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (DD, ED) => {
-               "payload" in ED && DD.timer.setSpeed(ED.payload.speed)
-             },
-             recordSpeed: Lv({
-               normalSpeed: DD => DD.timer.speed
-             }),
-             restoreSpeed: DD => {
-               DD.timer.setSpeed(DD.normalSpeed)
+           this._engine.currentRenderPassId = UU?.renderPassId ?? 0, this.activeCamera = UU, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let pU = 0, aU = this._beforeClearStage; pU < aU.length; pU++) {
+             aU[pU].action()
+           }
+           this._clearFrameBuffer(this.activeCamera);
+           for (let pU = 0, aU = this._gatherRenderTargetsStage; pU < aU.length; pU++) {
+             aU[pU].action(this._renderTargets)
+           }
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let pU = 0; pU < this.activeCameras.length; pU++) this._processSubCameras(this.activeCameras[pU], pU > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+ ... (49 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10408-L10411` → after: `L31571-L31591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31571-L31591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31571-L31591) · [Before (L10408-L10411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10408-L10411)

```diff
-         vD && setTimeout((() => {
-           var DD;
-           this.firstFullSnapshot || (this.firstFullSnapshot = vD, this.rebuildFullSnapshot(vD), null == (DD = this.iframe.contentWindow) || DD.scrollTo(vD.data.initialOffset))
-         }), 1), this.service.state.context.events.find(nn) && this.mouse.classList.add("touch-device")
+         EU = this._engine._virtualScenes.indexOf(this), EU > -1 && this._engine._virtualScenes.splice(EU, 1), this._engine.wipeCaches(!0), this.rpU.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
+       }
+       _disposeList(UU, pU) {
+         const aU = UU.slice(0);
+         pU = pU ?? (UU => UU.dispose());
+         for (const EU of aU) pU(EU);
+         UU.length = 0
+       }
+       get fpU() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let UU = 0; UU < this.meshes.length; UU++) {
+           const pU = this.meshes[UU].geometry;
+           pU && pU.clearCachedData()
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 532. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10413-L10414` → after: `L31593-L31611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31593-L31611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31593-L31611) · [Before (L10413-L10414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10413-L10414)

```diff
-       get timer() {
-         return this.service.state.context.timer
+       getWorldExtends(UU) {
+         const pU = new DU.t(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           aU = new DU.t(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         UU = UU || (() => !0);
+         const EU = this.meshes.filter(UU);
+         for (const cU of EU) {
+           if (cU.computeWorldMatrix(!0), !cU.TpU || 0 === cU.TpU.length || cU.infiniteDistance) continue;
+           const UU = cU.getBoundingInfo(),
+             EU = UU.boundingBox.minimumWorld,
+             XU = UU.boundingBox.maximumWorld;
+           DU.t.CheckExtends(EU, pU, aU), DU.t.CheckExtends(XU, pU, aU)
+         }
+         return pU.x === Number.MAX_VALUE ? {
+           min: DU.t.Zero(),
+           max: DU.t.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 533. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10416-L10417` → after: `L31613-L31614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31613-L31614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31613-L31614) · [Before (L10416-L10417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10416-L10417)

```diff
-       on(DD, ED) {
-         return this.emitter.on(DD, ED), this
+       createPickingRay(UU, pU, aU, EU) {
+         throw (0, fU.g)("Ray")
```

#### 534. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10419-L10420` → after: `L31616-L31617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31616-L31617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31616-L31617) · [Before (L10419-L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10419-L10420)

```diff
-       off(DD, ED) {
-         return this.emitter.off(DD, ED), this
+       createPickingRayToRef(UU, pU, aU, EU, cU) {
+         throw (0, fU.g)("Ray")
```

#### 535. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10422-L10430` → after: `L31619-L31620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31619-L31620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31619-L31620) · [Before (L10422-L10430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10422-L10430)

```diff
-       setConfig(DD) {
-         Object.keys(DD).forEach((ED => {
-           DD[ED], this.config[ED] = DD[ED]
-         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof DD.speed && this.speedService.send({
-           type: "SET_SPEED",
-           payload: {
-             speed: DD.speed
-           }
-         }), "undefined" !== typeof DD.mouseTail && (!1 === DD.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
+       createPickingRayInCameraSpace(UU, pU, aU) {
+         throw (0, fU.g)("Ray")
```

#### 536. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10432-L10439` → after: `L31622-L31623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31622-L31623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31622-L31623) · [Before (L10432-L10439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10432-L10439)

```diff
-       getMetaData() {
-         const DD = this.service.state.context.events[0],
-           ED = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: DD.timestamp,
-           endTime: ED.timestamp,
-           totalTime: ED.timestamp - DD.timestamp
-         }
+       createPickingRayInCameraSpaceToRef(UU, pU, aU, EU) {
+         throw (0, fU.g)("Ray")
```

#### 537. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10441-L10442` → after: `L31625-L31627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31625-L31627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31625-L31627) · [Before (L10441-L10442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10441-L10442)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       mM(UU, pU, aU, EU, cU, XU) {
+         const dU = (0, fU.g)("Ray", !0);
+         return dU && pa.b.Warn(dU), new nU.b
```

#### 538. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10444-L10449` → after: `L31629-L31631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31629-L31631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31629-L31631) · [Before (L10444-L10449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10444-L10449)

```diff
-       getTimeOffset() {
-         const {
-           baselineTime: DD,
-           events: ED
-         } = this.service.state.context;
-         return DD - ED[0].timestamp
+       pickWithBoundingInfo(UU, pU, aU, EU, cU) {
+         const XU = (0, fU.g)("Ray", !0);
+         return XU && pa.b.Warn(XU), new nU.b
```

#### 539. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10451-L10452` → after: `L31633-L31634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31633-L31634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31633-L31634) · [Before (L10451-L10452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10451-L10452)

```diff
-       getMirror() {
-         return this.mirror
+       pickWithRay(UU, pU, aU, EU) {
+         throw (0, fU.g)("Ray")
```

#### 540. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10454-L10464` → after: `L31636-L31637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31636-L31637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31636-L31637) · [Before (L10454-L10464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10454-L10464)

```diff
-       play() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var ED, aD;
-         this.service.state.matches("paused") || this.service.send({
-           type: "PAUSE"
-         }), this.service.send({
-           type: "PLAY",
-           payload: {
-             timeOffset: DD
-           }
-         }), null == (aD = null == (ED = this.iframe.contentDocument) ? void 0 : ED.getElementsByTagName("html")[0]) || aD.classList.remove("rrweb-paused"), this.emitter.emit(RT.Start)
+       multiPick(UU, pU, aU, EU, cU) {
+         throw (0, fU.g)("Ray")
```

#### 541. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10466-L10472` → after: `L31639-L31640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31639-L31640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31639-L31640) · [Before (L10466-L10472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10466-L10472)

```diff
-       pause(DD) {
-         var ED, aD;
-         void 0 === DD && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof DD && (this.play(DD), this.service.send({
-           type: "PAUSE"
-         })), null == (aD = null == (ED = this.iframe.contentDocument) ? void 0 : ED.getElementsByTagName("html")[0]) || aD.classList.add("rrweb-paused"), this.emitter.emit(RT.Pause)
+       multiPickWithRay(UU, pU, aU) {
+         throw (0, fU.g)("Ray")
```

#### 542. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10474-L10476` → after: `L31642-L31643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31642-L31643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31642-L31643) · [Before (L10474-L10476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10474-L10476)

```diff
-       resume() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(DD), this.emitter.emit(RT.Resume)
+       setPointerOverMesh(UU, pU, aU) {
+         this._inputManager.setPointerOverMesh(UU, pU, aU)
```

#### 543. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10478-L10479` → after: `L31645-L31646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31645-L31646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31645-L31646) · [Before (L10478-L10479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10478-L10479)

```diff
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(RT.Destroy)
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
```

#### 544. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10481-L10487` → after: `L31648-L31655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31648-L31655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31648-L31655) · [Before (L10481-L10487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10481-L10487)

```diff
-       startLive(DD) {
-         this.service.send({
-           type: "TO_LIVE",
-           payload: {
-             baselineTime: DD
-           }
-         })
+       _rebuildGeometries() {
+         for (const UU of this.geometries) UU._rebuild();
+         for (const UU of this.meshes) UU._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const UU of this._components) UU.rebuild();
+         for (const UU of this.particleSystems) UU.rebuild();
+         if (this.spriteManagers)
+           for (const UU of this.spriteManagers) UU.rebuild()
```

#### 545. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10489-L10496` → after: `L31657-L31659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31657-L31659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31657-L31659) · [Before (L10489-L10496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10489-L10496)

```diff
-       addEvent(DD) {
-         const ED = this.config.unpackFn ? this.config.unpackFn(DD) : DD;
-         nn(ED) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: ED
-           }
-         })))
+       _rebuildTextures() {
+         for (const UU of this.textures) UU._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
```

#### 546. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10498-L10499` → after: `L31661-L31668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31661-L31668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31661-L31668) · [Before (L10498-L10499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10498-L10499)

```diff
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
+       _getByTags(UU, pU, aU) {
+         if (void 0 === pU) return UU;
+         const EU = [];
+         for (const cU in UU) {
+           const XU = UU[cU];
+           hU.d && hU.d.MatchesQuery(XU, pU) && (!aU || aU(XU)) && EU.push(XU)
+         }
+         return EU
```

#### 547. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10501-L10502` → after: `L31670-L31671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31670-L31671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31670-L31671) · [Before (L10501-L10502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10501-L10502)

```diff
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
+       getMeshesByTags(UU, pU) {
+         return this._getByTags(this.meshes, UU, pU)
```

#### 548. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10504-L10505` → after: `L31673-L31674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31673-L31674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31673-L31674) · [Before (L10504-L10505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10504-L10505)

```diff
-       resetCache() {
-         this.cache = Za()
+       getCamerasByTags(UU, pU) {
+         return this._getByTags(this.cameras, UU, pU)
```

#### 549. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10507-L10555` → after: `L31676-L31677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31676-L31677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31676-L31677) · [Before (L10507-L10555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10507-L10555)

```diff
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var ED;
-           if (!DD.root.isConnected) throw new Error(Oa);
-           const aD = DD.root.ownerDocument.createElement("iframe");
-           for (const [mD, kD] of Object.entries(DD.iframeAttributes || {})) "sandbox" !== mD && aD.setAttribute(mD, kD);
-           aD.setAttribute("sandbox", "allow-same-origin"), DD.root.appendChild(aD);
-           const cD = aD.contentDocument;
-           if (!cD || !aD.contentWindow) throw null == (ED = aD.parentNode) || ED.removeChild(aD), new Error(Oa);
-           return da.add(cD), aD
-         }({
-           root: this.wrapper
-         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Qv(this.iframe.contentWindow, this.iframe.contentDocument), CT(this.iframe.contentWindow))
-       }
-       rebuildFullSnapshot(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (33 more removed lines; see GitHub link above)
+       getLightsByTags(UU, pU) {
+         return this._getByTags(this.lights, UU, pU)
```

#### 550. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10557-L10575` → after: `L31679-L31680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31679-L31680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31679-L31680) · [Before (L10557-L10575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10557-L10575)

```diff
-       insertStyleRules(DD, ED) {
-         var aD;
-         const cD = (mD = this.config.blockClass, [`.${mD} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var mD;
-         if (this.config.pauseAnimation && cD.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), cD.length)
-           if (this.usingVirtualDom) {
-             const aD = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(aD, Lk(aD, this.virtualDom.unserializedId)), DD.insertBefore(aD, ED), aD.rules.push({
-               source: QT.StyleSheetRule,
-               adds: cD.map(((DD, ED) => ({
-                 rule: DD,
-                 index: ED
-               })))
-             })
-           } else {
-             const mD = document.createElement("style");
- ... (3 more removed lines; see GitHub link above)
+       getMaterialByTags(UU, pU) {
+         return this._getByTags(this.materials, UU, pU).concat(this._getByTags(this.multiMaterials, UU, pU))
```

#### 551. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10577-L10619` → after: `L31682-L31683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31682-L31683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31682-L31683) · [Before (L10577-L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10577-L10619)

```diff
-       attachDocumentToIframe(DD, ED) {
-         const aD = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           cD = [],
-           mD = new Set,
-           kD = (DD, kD) => {
-             "DIALOG" === DD.nodeName && mD.add(DD), this.collectIframeAndAttachDocument(cD, DD);
-             const TD = aD.getMeta(DD);
-             if ((null == TD ? void 0 : TD.type) === XT.Element && "HTML" === (null == TD ? void 0 : TD.tagName.toUpperCase())) {
-               const {
-                 documentElement: DD,
-                 head: aD
-               } = ED.contentDocument;
-               this.insertStyleRules(DD, aD)
-             }
-             if (!this.usingVirtualDom)
-               for (const ED of this.config.plugins || []) ED.onBuild && ED.onBuild(DD, {
- ... (27 more removed lines; see GitHub link above)
+       getTransformNodesByTags(UU, pU) {
+         return this._getByTags(this.transformNodes, UU, pU)
```

#### 552. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10621-L10653` → after: `L31685-L31689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31685-L31689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31685-L31689) · [Before (L10621-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10621-L10653)

```diff
-       waitForStylesheetLoad() {
-         var DD;
-         const ED = null == (DD = this.iframe.contentDocument) ? void 0 : DD.head;
-         if (ED) {
-           const DD = new Set;
-           let aD, cD = this.service.state;
-           const mD = () => {
-             cD = this.service.state
-           };
-           this.emitter.on(RT.Start, mD), this.emitter.on(RT.Pause, mD);
-           const kD = () => {
-             this.emitter.off(RT.Start, mD), this.emitter.off(RT.Pause, mD)
-           };
-           ED.querySelectorAll('link[rel="stylesheet"]').forEach((ED => {
-             ED.sheet || (DD.add(ED), ED.addEventListener("load", (() => {
-               DD.delete(ED), 0 === DD.size && -1 !== aD && (cD.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(RT.LoadStylesheetEnd), aD && clearTimeout(aD), kD())
- ... (17 more removed lines; see GitHub link above)
+       setRenderingOrder(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(UU, pU, aU, EU)
```

#### 553. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10655-L10661` → after: `L31691-L31694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31691-L31694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31691-L31694) · [Before (L10655-L10661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10655-L10661)

```diff
-       preloadImages(DD, ED) {
-         if ("drawImage" === DD.property && "string" === typeof DD.args[0] && !this.imageMap.has(ED)) {
-           const DD = document.createElement("canvas"),
-             ED = DD.getContext("2d"),
-             aD = null == ED ? void 0 : ED.createImageData(DD.width, DD.height);
-           null == ED || ED.putImageData(aD, 0, 0)
-         }
+       setRenderingAutoClearDepthStencil(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(UU, pU, aU, EU)
```

#### 554. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10663-L10687` → after: `L31696-L31697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31696-L31697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31696-L31697) · [Before (L10663-L10687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(DD, ED) {
-         if (!this.canvasEventMap.has(ED)) {
-           const aD = {
-             isUnchanged: !0
-           };
-           if ("commands" in DD) {
-             const cD = await Promise.all(DD.commands.map((async DD => {
-               const ED = await Promise.all(DD.args.map(Ov(this.imageMap, null, aD)));
-               return {
-                 ...DD,
-                 args: ED
-               }
-             })));
-             !1 === aD.isUnchanged && this.canvasEventMap.set(ED, {
-               ...DD,
-               commands: cD
- ... (9 more removed lines; see GitHub link above)
+       getAutoClearDepthStencilSetup(UU) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(UU)
```

#### 555. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10689-L10833` → after: `L31699-L31734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31699-L31734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31699-L31734) · [Before (L10689-L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10689-L10833)

```diff
-       applyIncremental(DD, ED) {
-         var aD, cD, mD;
-         const {
-           data: kD
-         } = DD;
-         switch (kD.source) {
-           case QT.Mutation:
-             try {
-               this.applyMutation(kD, ED)
-             } catch (TD) {
-               this.warn(`Exception in mutation ${TD.message||TD}`, kD)
-             }
-             break;
-           case QT.Drag:
-           case QT.TouchMove:
-           case QT.MouseMove:
- ... (129 more removed lines; see GitHub link above)
+       _forceBlockMaterialDirtyMechanism(UU) {
+         this._blockMaterialDirtyMechanism = UU
+       }
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
+       }
+       set blockMaterialDirtyMechanism(UU) {
+         this._blockMaterialDirtyMechanism !== UU && (this._blockMaterialDirtyMechanism = UU, UU || this.markAllMaterialsAsDirty(127))
+       }
+       markAllMaterialsAsDirty(UU, pU) {
+         if (!this._blockMaterialDirtyMechanism)
+           for (const aU of this.materials) pU && !pU(aU) || aU.markAsDirty(UU)
+       }
+       _loadFile(UU, pU, aU, EU, cU, XU, dU) {
+         const HU = (0, oU.h)(UU, pU, aU, EU ? this.offlineProvider : void 0, cU, XU, dU);
+         return this._activeRequests.push(HU), HU.onCompleteObservable.add((UU => {
+ ... (20 more added lines; see GitHub link above)
```

#### 556. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10835-L10849` → after: `L31736-L31739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31736-L31739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31736-L31739) · [Before (L10835-L10849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10835-L10849)

```diff
-               const DD = new FontFace(kD.family, kD.buffer ? new Uint8Array(JSON.parse(kD.fontSource)) : kD.fontSource, kD.descriptors);
-               null == (mD = this.iframe.contentDocument) || mD.fonts.add(DD)
-             } catch (TD) {
-               this.warn(TD)
-             }
-             break;
-           case QT.Selection:
-             if (ED) {
-               this.lastSelectionData = kD;
-               break
-             }
-             this.applySelection(kD);
-             break;
-           case QT.AdoptedStyleSheet:
-             this.usingVirtualDom ? this.adoptedStyleSheets.push(kD) : this.applyAdoptedStyleSheet(kD)
+               await XU
+             } catch {}
+             this._delayedFileRequests?.delete(EU)
+           })(), this._delayedFileRequests.set(EU, cU)
```

#### 557. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10852-L11020` → after: `L31743-L31747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31743-L31747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31743-L31747) · [Before (L10852-L11020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L10852-L11020)

```diff
-       applyMutation(DD, ED) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && ED && (this.usingVirtualDom = !0, Rk(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const nD in this.legacy_missingNodeRetryMap) try {
-             const DD = this.legacy_missingNodeRetryMap[nD],
-               ED = Jk(DD.node, this.virtualDom, this.mirror);
-             ED && (DD.node = ED)
-           } catch (vD) {
-             this.warn(vD)
-           }
-         const aD = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         DD.removes = DD.removes.filter((ED => !!aD.getNode(ED.id) || (this.warnNodeNotFound(DD, ED.id), !1))), DD.removes.forEach((ED => {
-           var cD;
-           const mD = aD.getNode(ED.id);
-           if (!mD) return;
-           let kD = aD.getNode(ED.parentId);
-           if (!kD) return this.warnNodeNotFound(DD, ED.parentId);
- ... (153 more removed lines; see GitHub link above)
+       _requestFile(UU, pU, aU, EU, cU, XU, dU) {
+         const HU = (0, oU.v)(UU, pU, aU, EU ? this.offlineProvider : void 0, cU, XU, dU);
+         return this._activeRequests.push(HU), HU.onCompleteObservable.add((UU => {
+           this._activeRequests.splice(this._activeRequests.indexOf(UU), 1)
+         })), HU
```

#### 558. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11022-L11043` → after: `L31749-L31756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31749-L31756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31749-L31756) · [Before (L11022-L11043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11022-L11043)

```diff
-       applyScroll(DD, ED) {
-         var aD, cD;
-         const mD = this.mirror.getNode(DD.id);
-         if (!mD) return this.debugNodeNotFound(DD, DD.id);
-         const kD = this.mirror.getMeta(mD);
-         if (mD === this.iframe.contentDocument) null == (aD = this.iframe.contentWindow) || aD.scrollTo({
-           top: DD.y,
-           left: DD.x,
-           behavior: ED ? "auto" : "smooth"
-         });
-         else if ((null == kD ? void 0 : kD.type) === XT.Document) null == (cD = mD.defaultView) || cD.scrollTo({
-           top: DD.y,
-           left: DD.x,
-           behavior: ED ? "auto" : "smooth"
-         });
-         else try {
- ... (6 more removed lines; see GitHub link above)
+       async _requestFileAsync(UU, pU, aU, EU, cU) {
+         return await new Promise(((XU, dU) => {
+           this._requestFile(UU, (UU => {
+             XU(UU)
+           }), pU, aU, EU, (UU => {
+             dU(UU)
+           }), cU)
+         }))
```

#### 559. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11045-L11050` → after: `L31758-L31762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31758-L31762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31758-L31762) · [Before (L11045-L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11045-L11050)

```diff
-       applyInput(DD) {
-         const ED = this.mirror.getNode(DD.id);
-         if (!ED) return this.debugNodeNotFound(DD, DD.id);
-         try {
-           ED.checked = DD.isChecked, ED.value = DD.text
-         } catch (aD) {}
+       _readFile(UU, pU, aU, EU, cU) {
+         const XU = (0, oU.o)(UU, pU, aU, EU, cU);
+         return this._activeRequests.push(XU), XU.onCompleteObservable.add((UU => {
+           this._activeRequests.splice(this._activeRequests.indexOf(UU), 1)
+         })), XU
```

#### 560. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11052-L11076` → after: `L31764-L31769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31764-L31769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31764-L31769) · [Before (L11052-L11076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11052-L11076)

```diff
-       applySelection(DD) {
-         try {
-           const ED = new Set,
-             aD = DD.zy.map((DD => {
-               let {
-                 start: aD,
-                 startOffset: cD,
-                 end: mD,
-                 endOffset: kD
-               } = DD;
-               const TD = this.mirror.getNode(aD),
-                 vD = this.mirror.getNode(mD);
-               if (!TD || !vD) return;
-               const nD = new Range;
-               nD.setStart(TD, cD), nD.setEnd(vD, kD);
-               const sD = TD.ownerDocument,
- ... (9 more removed lines; see GitHub link above)
+       async _readFileAsync(UU, pU, aU) {
+         return await new Promise(((EU, cU) => {
+           this._readFile(UU, (UU => {
+             EU(UU)
+           }), pU, aU, (UU => {
+             cU(UU)
```

#### 561. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11078` → after: `L31771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31771) · [Before (L11078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11078)

```diff
-         } catch (ED) {}
+         }))
```

#### 562. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11080-L11122` → after: `L31773-L31774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31773-L31774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31773-L31774) · [Before (L11080-L11122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11080-L11122)

```diff
-       applyStyleSheetMutation(DD) {
-         var ED;
-         let aD = null;
-         DD.styleId ? aD = this.styleMirror.getStyle(DD.styleId) : DD.id && (aD = (null == (ED = this.mirror.getNode(DD.id)) ? void 0 : ED.sheet) || null), aD && (DD.source === QT.StyleSheetRule ? this.applyStyleSheetRule(DD, aD) : DD.source === QT.StyleDeclaration && this.applySt … [truncated]
-       }
-       applyStyleSheetRule(DD, ED) {
-         var aD, cD, mD, kD;
-         if (null == (aD = DD.adds) || aD.forEach((DD => {
-             let {
-               rule: aD,
-               index: cD
-             } = DD;
-             try {
-               if (Array.isArray(cD)) {
-                 const {
-                   positions: DD,
- ... (27 more removed lines; see GitHub link above)
+       getPerfCollector() {
+         throw (0, fU.g)("performanceViewerSceneExtension")
```

#### 563. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11124-L11132` → after: `L31776-L31777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31776-L31777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31776-L31777) · [Before (L11124-L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11124-L11132)

```diff
-       applyStyleDeclaration(DD, ED) {
-         if (DD.set) {
-           const aD = wT(ED.rules, DD.index);
-           (null == aD ? void 0 : aD.style) && aD.style.setProperty(DD.set.property, DD.set.value, DD.set.priority)
-         }
-         if (DD.remove) {
-           const aD = wT(ED.rules, DD.index);
-           (null == aD ? void 0 : aD.style) && aD.style.removeProperty(DD.remove.property)
-         }
+       setActiveCameraByID(UU) {
+         return this.setActiveCameraById(UU)
```

#### 564. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11134-L11154` → after: `L31779-L31780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31779-L31780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31779-L31780) · [Before (L11134-L11154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11134-L11154)

```diff
-       applyAdoptedStyleSheet(DD) {
-         var ED;
-         const aD = this.mirror.getNode(DD.id);
-         if (!aD) return;
-         null == (ED = DD.styles) || ED.forEach((DD => {
-           var ED;
-           let cD = null,
-             mD = null;
-           if (WT(aD) ? mD = (null == (ED = aD.ownerDocument) ? void 0 : ED.defaultView) || null : "#document" === aD.nodeName && (mD = aD.defaultView), mD) try {
-             cD = new mD.CSSStyleSheet, this.styleMirror.add(cD, DD.styleId), this.applyStyleSheetRule({
-               source: QT.StyleSheetRule,
-               adds: DD.rules
-             }, cD)
-           } catch (kD) {}
-         }));
-         let cD = 0;
- ... (5 more removed lines; see GitHub link above)
+       getMaterialByID(UU) {
+         return this.getMaterialById(UU)
```

#### 565. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11156-L11201` → after: `L31782-L31783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31782-L31783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31782-L31783) · [Before (L11156-L11201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11156-L11201)

```diff
-       legacy_resolveMissingNode(DD, ED, aD, cD) {
-         const {
-           previousId: mD,
-           nextId: kD
-         } = cD, TD = mD && DD[mD], vD = kD && DD[kD];
-         if (TD) {
-           const {
-             node: cD,
-             mutation: mD
-           } = TD;
-           ED.insertBefore(cD, aD), delete DD[mD.node.id], delete this.legacy_missingNodeRetryMap[mD.node.id], (mD.previousId || mD.nextId) && this.legacy_resolveMissingNode(DD, ED, cD, mD)
-         }
-         if (vD) {
-           const {
-             node: cD,
-             mutation: mD
- ... (30 more removed lines; see GitHub link above)
+       getLastMaterialByID(UU) {
+         return this.getLastMaterialById(UU)
```

#### 566. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11203-L11209` → after: `L31785-L31786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31785-L31786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31785-L31786) · [Before (L11203-L11209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11203-L11209)

```diff
-       hoverElements(DD) {
-         var ED;
-         null == (ED = this.lastHoveredRootNode || this.iframe.contentDocument) || ED.querySelectorAll(".\\:hover").forEach((DD => {
-           DD.classList.remove(":hover")
-         })), this.lastHoveredRootNode = DD.getRootNode();
-         let aD = DD;
-         for (; aD;) aD.classList && aD.classList.add(":hover"), aD = aD.parentElement
+       getTextureByUniqueID(UU) {
+         return this.getTextureByUniqueId(UU)
```

#### 567. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11211-L11212` → after: `L31788-L31789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31788-L31789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31788-L31789) · [Before (L11211-L11212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11211-L11212)

```diff
-       isUserInteraction(DD) {
-         return DD.type === HT.IncrementalSnapshot && (DD.data.source > QT.Mutation && DD.data.source <= QT.Input)
+       getCameraByID(UU) {
+         return this.getCameraById(UU)
```

#### 568. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11214-L11219` → after: `L31791-L31792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31791-L31792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31791-L31792) · [Before (L11214-L11219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11214-L11219)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(RT.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       getCameraByUniqueID(UU) {
+         return this.getCameraByUniqueId(UU)
```

#### 569. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11221-L11222` → after: `L31794-L31795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31794-L31795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31794-L31795) · [Before (L11221-L11222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11221-L11222)

```diff
-       warnNodeNotFound(DD, ED) {
-         this.warn(`Node with id '${ED}' not found. `, DD)
+       getBoneByID(UU) {
+         return this.getBoneById(UU)
```

#### 570. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11224-L11225` → after: `L31797-L31798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31797-L31798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31797-L31798) · [Before (L11224-L11225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11224-L11225)

```diff
-       warnCanvasMutationFailed(DD, ED) {
-         this.warn("Has error on canvas update", ED, "canvas mutation:", DD)
+       getLightByID(UU) {
+         return this.getLightById(UU)
```

#### 571. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11227-L11228` → after: `L31800-L31801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31800-L31801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31800-L31801) · [Before (L11227-L11228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11227-L11228)

```diff
-       debugNodeNotFound(DD, ED) {
-         this.debug(`Node with id '${ED}' not found. `, DD)
+       getLightByUniqueID(UU) {
+         return this.getLightByUniqueId(UU)
```

#### 572. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11230-L11234` → after: `L31803-L31804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31803-L31804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31803-L31804) · [Before (L11230-L11234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11230-L11234)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
-           this.config.logger.warn(Tn, ...ED)
-         }
+       getParticleSystemByID(UU) {
+         return this.getParticleSystemById(UU)
```

#### 573. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11236-L11239` → after: `L31806-L31864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31806-L31864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31806-L31864) · [Before (L11236-L11239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11236-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
-           this.config.logger.log(Tn, ...ED)
+       getGeometryByID(UU) {
+         return this.getGeometryById(UU)
+       }
+       getMeshByID(UU) {
+         return this.getMeshById(UU)
+       }
+       getMeshByUniqueID(UU) {
+         return this.getMeshByUniqueId(UU)
+       }
+       getLastMeshByID(UU) {
+         return this.getLastMeshById(UU)
+       }
+       getMeshesByID(UU) {
+         return this.getMeshesById(UU)
+       }
+       getTransformNodeByID(UU) {
+ ... (43 more added lines; see GitHub link above)
```

#### 574. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11243-L11249` → after: `L31930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R31930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L31930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L31930) · [Before (L11243-L11249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L11243-L11249)

```diff
-     const {
-       addCustomEvent: In
-     } = Hv, {
-       freezePage: un
-     } = Hv, {
-       takeFullSnapshot: yn
-     } = Hv
+     "function" === typeof SuppressedError && SuppressedError
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/343.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/343.js#L4)

```diff
-   44678: (DD, ED, aD) => {
+   44820: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/343.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/343.js#L6)

```diff
-       PRESET_SOURCES: () => cD
+       default: () => FE
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L9-L15` → after: `L100-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L100-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/343.js#L100-L678) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/343.js#L9-L15)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+       AltRight: "Right Alt",
+       MetaLeft: "Meta",
+       MetaRight: "Right Meta",
+       ArrowUp: "\u2191",
+ ... (563 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L17-L26` → after: `L680-L2597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L680-L2597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/343.js#L680-L2597) · [Before (L17-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/343.js#L17-L26)

```diff
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       vp = {
+         [JU.j.MouseUp]: "mouse",
+         [JU.j.TouchEnd]: "touch",
+         [JU.j.TouchCancel]: "touch"
+       };
+ 
+     function Ap(UU) {
+       var pU, aU;
+       const EU = UU.data;
+       if (UU.type !== JU.b.IncrementalSnapshot || (null === EU || void 0 === EU ? void 0 : EU.source) !== JU.f.MouseInteraction) return null;
+       const cU = Dp[null !== (pU = EU.type) && void 0 !== pU ? pU : -1],
+         XU = null !== cU && void 0 !== cU ? cU : vp[null !== (aU = EU.type) && void 0 !== aU ? aU : -1];
+       return void 0 === XU ? null : {
+         kind: 1 === EU.pointerType ? "touch" : XU,
+         change: void 0 === cU ? -1 : 1
+       }
+ ... (1902 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L28-L37` → after: `L2599-L2699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2599-L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/343.js#L2599-L2699) · [Before (L28-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/343.js#L28-L37)

```diff
-       ultra: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       lE = {
+         mobile: "studio:replayTagMobile",
+         tablet: "studio:replayTagTablet",
+         chromebook: "studio:replayTagChromebook",
+         newPlayer: "studio:replayTagNewPlayer",
+         quickQuit: "studio:replayTagQuickQuit",
+         neverMoved: "studio:replayTagNeverMoved",
+         leftAfterDying: "studio:replayTagLeftAfterDying",
+         unboundKeys: "studio:replayTagUnboundKeys",
+         lowFps: "studio:replayTagLowFps",
+         error: "studio:replayTagError"
+       };
+ 
+     function RE(UU) {
+       let {
+         item: pU,
+ ... (85 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see 1snwdh.344.ceef3430.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.344.41999726.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/344.js#L5-L10) · [Before (L5-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/344.js#L5-L24)

```diff
-   44686: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       FirebaseError: () => cD.c,
-       SDK_VERSION: () => cD.g,
-       _DEFAULT_ENTRY_NAME: () => cD.j,
-       _addComponent: () => cD.n,
-       _addOrOverwriteComponent: () => cD.o,
-       _apps: () => cD.s,
-       _clearComponents: () => cD.t,
-       _components: () => cD.x,
-       _getProvider: () => cD.y,
-       _registerComponent: () => cD.B,
-       _removeServiceInstance: () => cD.F,
-       deleteApp: () => cD.G,
-       getApp: () => cD.N,
-       getApps: () => cD.J,
- ... (4 more removed lines; see GitHub link above)
+   44824: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => MH,
+       f: () => KH,
+       j: () => VH,
+       k: () => Ch
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L26-L27` → after: `L12-L11358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L12-L11358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/344.js#L12-L11358) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/344.js#L26-L27)

```diff
-     var cD = aD(44694);
-     (0, cD.X)("firebase", "9.23.0", "app")
+     var EU, cU = Object.defineProperty,
+       XU = (UU, pU, aU) => pU in UU ? cU(UU, pU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: aU
+       }) : UU[pU] = aU,
+       dU = (UU, pU, aU) => XU(UU, "symbol" !== typeof pU ? pU + "" : pU, aU),
+       HU = Object.defineProperty,
+       sU = (UU, pU, aU) => pU in UU ? HU(UU, pU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: aU
+       }) : UU[pU] = aU,
+       hU = (UU, pU, aU) => sU(UU, "symbol" !== typeof pU ? pU + "" : pU, aU),
+ ... (11331 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/345.js#L4-L6) · [Before (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/345.js#L5-L30)

```diff
-   44710: (DD, ED, aD) => {
-     aD.d(ED, {
-       $: () => eD,
-       A: () => QD,
-       E: () => uD,
-       I: () => ID,
-       J: () => yD,
-       N: () => xD,
-       Q: () => CD,
-       U: () => jD,
-       X: () => ND,
-       c: () => SD,
-       cb: () => bD,
-       e: () => AD,
-       fb: () => FD,
-       h: () => MD,
- ... (10 more removed lines; see GitHub link above)
+   44853: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       PRESET_SOURCES: () => EU
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L651-L1231` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L9-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/345.js#L9-L37) · [Before (L651-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/345.js#L651-L1231)

```diff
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
-       sE = new kD.e("app", "Firebase", nE);
-     class IE {
-       constructor(DD, ED, aD) {
-         this._isDeleted = !1, this._options = Object.assign({}, DD), this._config = Object.assign({}, ED), this._name = ED.name, this._automaticDataCollectionEnabled = ED.automaticDataCollectionEnabled, this._container = aD, this.container.vaD(new cD.f("app", (() => this), "PUBLI … [truncated]
- ... (565 more removed lines; see GitHub link above)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/346.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/346.js#L1)

```diff
- /*! For license information please see 1snwdh.346.09fbb8fe.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.346.ef2a1dbc.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/346.js#L5) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/346.js#L5)

```diff
-   44722: (DD, ED, aD) => {
+   44862: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L7-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/346.js#L7-L24) · [Before (L7-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/346.js#L7-L18)

```diff
-       getAnalytics: () => YE,
-       getGoogleAnalyticsClientId: () => ZE,
-       initializeAnalytics: () => UE,
-       isSupported: () => pE,
-       logEvent: () => aa,
-       setAnalyticsCollectionEnabled: () => Da,
-       setConsent: () => ca,
-       setCurrentScreen: () => gE,
-       setDefaultEventParameters: () => Ea,
-       setUserId: () => OE,
-       setUserProperties: () => dE,
-       settings: () => lE
+       FirebaseError: () => EU.d,
+       SDK_VERSION: () => EU.f,
+       _DEFAULT_ENTRY_NAME: () => EU.j,
+       _addComponent: () => EU.n,
+       _addOrOverwriteComponent: () => EU.r,
+       _apps: () => EU.s,
+       _clearComponents: () => EU.w,
+       _components: () => EU.x,
+       _getProvider: () => EU.y,
+       _registerComponent: () => EU.A,
+       _removeServiceInstance: () => EU.E,
+       deleteApp: () => EU.F,
+       getApp: () => EU.J,
+       getApps: () => EU.H,
+       initializeApp: () => EU.M,
+       onLog: () => EU.N,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/346.js#L26-L27) · [Before (L20-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/346.js#L20-L1039)

```diff
-     var cD = aD(44694),
-       mD = aD(44716),
-       kD = aD(44710),
-       TD = aD(44703);
-     let vD, nD;
-     const sD = new WeakMap,
-       ID = new WeakMap,
-       uD = new WeakMap,
-       yD = new WeakMap,
-       SD = new WeakMap;
-     let CD = {
-       get(DD, ED, aD) {
-         if (DD instanceof IDBTransaction) {
-           if ("done" === ED) return ID.get(DD);
-           if ("objectStoreNames" === ED) return DD.objectStoreNames || uD.get(DD);
-           if ("store" === ED) return aD.objectStoreNames[1] ? void 0 : aD.objectStore(aD.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var EU = aU(44868);
+     (0, EU.P)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L1)

```diff
- /*! For license information please see 1snwdh.347.6752f96f.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.347.6ffa8d8c.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L5-L98` → after: `L5-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L5-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L5-L119) · [Before (L5-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L5-L98)

```diff
-     44724: (DD, ED, aD) => {
-         aD.r(ED), aD.d(ED, {
-           ActionCodeOperation: () => yD,
-           ActionCodeURL: () => ZE,
-           AuthCredential: () => oE,
-           AuthErrorCodes: () => VD,
-           EmailAuthCredential: () => hE,
-           EmailAuthProvider: () => dE,
-           FacebookAuthProvider: () => ca,
-           FactorId: () => nD,
-           GithubAuthProvider: () => ka,
-           GoogleAuthProvider: () => ma,
-           OAuthCredential: () => UE,
-           OAuthProvider: () => aa,
-           OperationType: () => uD,
-           PhoneAuthCredential: () => gE,
- ... (78 more removed lines; see GitHub link above)
+   44879: (UU, pU, aU) => {
+     aU.d(pU, {
+       A: () => MU,
+       E: () => VU,
+       F: () => yU,
+       J: () => CU,
+       N: () => TU,
+       O: () => xU,
+       S: () => WU,
+       U: () => qU,
+       V: () => rU,
+       X: () => fU,
+       _: () => YU,
+       bb: () => uU,
+       d: () => bU,
+       db: () => lU,
+ ... (99 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L101-L126` → after: `L122-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L122-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L122-L458) · [Before (L101-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L101-L126)

```diff
-         }
-         Object.create;
-         Object.create;
-         "function" === typeof SuppressedError && SuppressedError;
-         var TD = aD(44716),
-           vD = aD(44703);
-         const nD = {
-             PHONE: "phone",
-             TOTP: "totp"
-           },
-           sD = {
-             FACEBOOK: "facebook.com",
-             GITHUB: "github.com",
-             GOOGLE: "google.com",
-             PASSWORD: "password",
-             PHONE: "phone",
- ... (10 more removed lines; see GitHub link above)
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let UU = 0; UU < this.ENCODED_VALS.length; UU++) this.byteToCharMap_[UU] = this.ENCODED_VALS.charAt(UU), this.charToByteMap_[this.byteToCharMap_[UU]] = UU, this.byteToCharMapWebSafe_[UU] = this.ENCODED_VALS_WEBSAFE.charAt(UU), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class dU extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const HU = function(UU) {
+         const pU = EU(UU);
+         return XU.encodeByteArray(pU, !0)
+ ... (321 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L128-L131` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L460-L461) · [Before (L128-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L128-L131)

```diff
-           uD = {
-             LINK: "link",
-             REAUTHENTICATE: "reauthenticate",
-             SIGN_IN: "signIn"
+           cU = () => {
+             pU(bU(UU.result)), EU()
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L133-L139` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L463-L464) · [Before (L133-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L133-L139)

```diff
-           yD = {
-             EMAIL_SIGNIN: "EMAIL_SIGNIN",
-             PASSWORD_RESET: "PASSWORD_RESET",
-             RECOVER_EMAIL: "RECOVER_EMAIL",
-             REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
-             VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
-             VERIFY_EMAIL: "VERIFY_EMAIL"
+           XU = () => {
+             aU(UU.error), EU()
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L141-L254` → after: `L466-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L466-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L466-L477) · [Before (L141-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L141-L254)

```diff
- 
-         function SD() {
-           return {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }
-         }
-         const CD = function() {
-             return {
-               "admin-restricted-operation": "This operation is restricted to administrators only.",
-               "argument-error": "",
-               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
-               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
-               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
-               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
-               "cordova-not-ready": "Cordova framework is not ready.",
-               "cors-unsupported": "This browser is not supported.",
- ... (98 more removed lines; see GitHub link above)
+         UU.addEventListener("success", cU), UU.addEventListener("error", XU)
+       }));
+       return pU.then((pU => {
+         pU instanceof IDBCursor && sU.set(pU, UU)
+       })).catch((() => {})), AU.set(pU, UU), pU
+     }
+ 
+     function MU(UU) {
+       if (hU.has(UU)) return;
+       const pU = new Promise(((pU, aU) => {
+         const EU = () => {
+             UU.removeEventListener("complete", cU), UU.removeEventListener("error", XU), UU.removeEventListener("abort", XU)
```

#### 7. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L256-L363` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L479-L480) · [Before (L256-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L256-L363)

```diff
-           FD = SD,
-           jD = new cD.e("auth", "Firebase", {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }),
-           VD = {
-             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
-             ARGUMENT_ERROR: "auth/argument-error",
-             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
-             APP_NOT_INSTALLED: "auth/app-not-installed",
-             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
-             CODE_EXPIRED: "auth/code-expired",
-             CORDOVA_NOT_READY: "auth/cordova-not-ready",
-             CORS_UNSUPPORTED: "auth/cors-unsupported",
-             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
-             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
-             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
- ... (92 more removed lines; see GitHub link above)
+           cU = () => {
+             pU(), EU()
```

#### 8. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L365-L386` → after: `L482-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L482-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L482-L821) · [Before (L365-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L365-L386)

```diff
-           eD = new TD.i("@firebase/auth");
- 
-         function bD(DD) {
-           if (eD.logLevel <= TD.e.ERROR) {
-             for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
-             eD.error(`Auth (${mD.g}): ${DD}`, ...aD)
-           }
-         }
- 
-         function WD(DD) {
-           for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
-           throw PD(DD, ...aD)
-         }
- 
-         function wD(DD) {
-           for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
- ... (6 more removed lines; see GitHub link above)
+           XU = () => {
+             aU(UU.error || new DOMException("AbortError", "AbortError")), EU()
+           };
+         UU.addEventListener("complete", cU), UU.addEventListener("error", XU), UU.addEventListener("abort", XU)
+       }));
+       hU.set(UU, pU)
+     }
+     let KU = {
+       get(UU, pU, aU) {
+         if (UU instanceof IDBTransaction) {
+           if ("done" === pU) return hU.get(UU);
+           if ("objectStoreNames" === pU) return UU.objectStoreNames || DU.get(UU);
+           if ("store" === pU) return aU.objectStoreNames[1] ? void 0 : aU.objectStore(aU.objectStoreNames[0])
+         }
+         return bU(UU[pU])
+       },
+ ... (324 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L388-L389` → after: `L823-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L823-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L823-L930) · [Before (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L388-L389)

```diff
-           return new cD.e("auth", "Firebase", mD).create(ED, {
-             appName: DD.name
+           IU.warn(UU.message)
+         }
+       }
+     }
+     async function Fp(UU, pU) {
+       try {
+         const aU = (await lp()).transaction(Wp, "readwrite"),
+           EU = aU.objectStore(Wp);
+         await EU.put(pU, Pp(UU)), await aU.done
+       } catch (aU) {
+         if (aU instanceof XU.g) IU.warn(aU.message);
+         else {
+           const UU = Ap.create("idb-set", {
+             originalErrorMessage: null === aU || void 0 === aU ? void 0 : aU.message
+           });
+           IU.warn(UU.message)
+ ... (92 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L392-L519` → after: `L933-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L933-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L933-L941) · [Before (L392-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L392-L519)

```diff
- 
-         function AD(DD, ED, aD) {
-           if (!(ED instanceof aD)) throw aD.name !== ED.constructor.name && WD(DD, "argument-error"), MD(DD, "argument-error", `Type of ${ED.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
-         }
- 
-         function PD(DD) {
-           for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
-           if ("string" !== typeof DD) {
-             const ED = aD[0],
-               cD = [...aD.slice(1)];
-             return cD[0] && (cD[0].appName = DD.name), DD._errorFactory.create(ED, ...cD)
-           }
-           return jD.create(DD, ...aD)
-         }
- 
-         function ND(DD, ED) {
- ... (112 more removed lines; see GitHub link above)
+       }
+       async add(UU) {
+         var pU;
+         if (await this._canUseIndexedDBPromise) {
+           const aU = await this.read();
+           return Fp(this.app, {
+             lastSentHeartbeatDate: null !== (pU = UU.lastSentHeartbeatDate) && void 0 !== pU ? pU : aU.lastSentHeartbeatDate,
+             heartbeats: [...aU.heartbeats, ...UU.heartbeats]
+           })
```

#### 11. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L521-L526` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L943-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L943-L989) · [Before (L521-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L521-L526)

```diff
-         async function oD(DD, ED, aD, mD) {
-           return LD(DD, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
-             let kD = {},
-               TD = {};
-             mD && ("GET" === ED ? TD = mD : kD = {
-               body: JSON.stringify(mD)
+       }
+     }
+ 
+     function Bp(UU) {
+       return (0, XU.p)(JSON.stringify({
+         version: 2,
+         heartbeats: UU
+       })).length
+     }
+     var Yp;
+     Yp = "", Hp(new EU.e("platform-logger", (UU => new lU(UU)), "PRIVATE")), Hp(new EU.e("heartbeat", (UU => new Ip(UU)), "PRIVATE")), rp(FU, PU, Yp), rp(FU, PU, "esm2017"), rp("fire-js", "")
+   },
+   44877: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => sU,
+       e: () => cU
+ ... (31 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L528-L601` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L991) · [Before (L528-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L528-L601)

```diff
-             const vD = (0, cD.qb)(Object.assign({
-                 key: DD.config.apiKey
-               }, TD)).slice(1),
-               nD = await DD._getAdditionalHeaders();
-             return nD["Content-Type"] = "application/json", DD.languageCode && (nD["X-Firebase-Locale"] = DD.languageCode), BD.fetch()(iD(DD, DD.config.apiHost, aD, vD), Object.assign({
-               method: ED,
-               headers: nD,
-               referrerPolicy: "no-referrer"
-             }, kD))
-           }))
-         }
-         async function LD(DD, ED, aD) {
-           DD._canInitEmulator = !1;
-           const mD = Object.assign(Object.assign({}, JD), ED);
-           try {
-             const ED = new zD(DD),
- ... (58 more removed lines; see GitHub link above)
+             aU && UU.resolve(aU)
```

#### 13. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L604-L848` → after: `L994-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L994-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L994-L1006) · [Before (L604-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L604-L848)

```diff
- 
-         function hD(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return (0, cD.N)(DD).getIdToken(ED)
-         }
-         async function YD(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const aD = (0, cD.N)(DD),
-             mD = await aD.getIdToken(ED),
-             kD = pD(mD);
-           ND(kD && kD.exp && kD.auth_time && kD.iat, aD.auth, "internal-error");
-           const TD = "object" === typeof kD.firebase ? kD.firebase : void 0,
-             vD = null === TD || void 0 === TD ? void 0 : TD.sign_in_provider;
-           return {
-             claims: kD,
-             token: mD,
- ... (229 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(pU).promise
+       }
+       getImmediate(UU) {
+         var pU;
+         const aU = this.normalizeInstanceIdentifier(null === UU || void 0 === UU ? void 0 : UU.identifier),
+           EU = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.optional) && void 0 !== pU && pU;
+         if (!this.isInitialized(aU) && !this.shouldAutoInitialize()) {
+           if (EU) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: aU
```

#### 14. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L850-L920` → after: `L1008-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1008-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1008-L1022) · [Before (L850-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L850-L920)

```diff
-         }
-         class cE {
-           constructor(DD) {
-             var {
-               uid: ED,
-               auth: aD,
-               stsTokenManager: cD
-             } = DD, mD = kD(DD, ["uid", "auth", "stsTokenManager"]);
-             this.providerId = "firebase", this.proactiveRefresh = new ZD(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = ED, this.auth = aD, this.stsTokenManager = cD, this.accessToken = cD.accessToken, this.displayName = mD.displayName || null, this.ema … [truncated]
-           }
-           async getIdToken(DD) {
-             const ED = await gD(this, this.stsTokenManager.getToken(this.auth, DD));
-             return ND(ED, this.auth, "internal-error"), this.accessToken !== ED && (this.accessToken = ED, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), ED
-           }
-           getIdTokenResult(DD) {
-             return YD(this, DD)
- ... (55 more removed lines; see GitHub link above)
+         } catch (cU) {
+           if (EU) return null;
+           throw cU
+         }
+       }
+       getComponent() {
+         return this.component
+       }
+       setComponent(UU) {
+         if (UU.name !== this.name) throw Error(`Mismatching Component ${UU.name} for Provider ${this.name}.`);
+         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
+         if (this.component = UU, this.shouldAutoInitialize()) {
+           if (HU(UU)) try {
+             this.getOrInitializeService({
+               instanceIdentifier: XU
```

#### 15. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L922-L1053` → after: `L1024-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1024-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1024-L1031) · [Before (L922-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L922-L1053)

```diff
-           }
-           get refreshToken() {
-             return this.stsTokenManager.refreshToken || ""
-           }
-           static _fromJSON(DD, ED) {
-             var aD, cD, mD, kD, TD, vD, nD, sD;
-             const ID = null !== (aD = ED.displayName) && void 0 !== aD ? aD : void 0,
-               uD = null !== (cD = ED.email) && void 0 !== cD ? cD : void 0,
-               yD = null !== (mD = ED.phoneNumber) && void 0 !== mD ? mD : void 0,
-               SD = null !== (kD = ED.photoURL) && void 0 !== kD ? kD : void 0,
-               CD = null !== (TD = ED.tenantId) && void 0 !== TD ? TD : void 0,
-               FD = null !== (vD = ED._redirectEventId) && void 0 !== vD ? vD : void 0,
-               jD = null !== (nD = ED.createdAt) && void 0 !== nD ? nD : void 0,
-               VD = null !== (sD = ED.lastLoginAt) && void 0 !== sD ? sD : void 0,
-               {
-                 uid: eD,
- ... (116 more removed lines; see GitHub link above)
+           } catch (pU) {}
+           for (const [UU, aU] of this.instancesDeferred.entries()) {
+             const EU = this.normalizeInstanceIdentifier(UU);
+             try {
+               const UU = this.getOrInitializeService({
+                 instanceIdentifier: EU
+               });
+               aU.resolve(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1256-L1276` → after: `L1035-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1035-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1035-L1236) · [Before (L1256-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L1256-L1276)

```diff
-         class HE {
-           constructor(DD) {
-             this.auth = DD, this.queue = []
-           }
-           pushCallback(DD, ED) {
-             const aD = ED => new Promise(((aD, cD) => {
-               try {
-                 aD(DD(ED))
-               } catch (mD) {
-                 cD(mD)
-               }
-             }));
-             aD.onAbort = ED, this.queue.push(aD);
-             const cD = this.queue.length - 1;
-             return () => {
-               this.queue[cD] = () => Promise.resolve()
- ... (5 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU;
+         this.instancesDeferred.delete(UU), this.instancesOptions.delete(UU), this.instances.delete(UU)
+       }
+       async delete() {
+         const UU = Array.from(this.instances.values());
+         await Promise.all([...UU.filter((UU => "INTERNAL" in UU)).map((UU => UU.INTERNAL.delete())), ...UU.filter((UU => "_delete" in UU)).map((UU => UU._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU;
+         return this.instances.has(UU)
+       }
+ ... (186 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1278` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1238) · [Before (L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L1278)

```diff
-               for (const aD of this.queue) await aD(DD), aD.onAbort && ED.push(aD.onAbort)
+               return JSON.stringify(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1280-L1286` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1240) · [Before (L1280-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L1280-L1286)

```diff
-               ED.reverse();
-               for (const DD of ED) try {
-                 DD()
-               } catch (cD) {}
-               throw this.auth._errorFactory.create("login-blocked", {
-                 originalMessage: null === aD || void 0 === aD ? void 0 : aD.message
-               })
+               return null
```

#### 19. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1288` → after: `L1242-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1242-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1242-L1248) · [Before (L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L1288)

```diff
-           }
+           })).filter((UU => UU)).join(" ");
+           aU >= (null !== EU && void 0 !== EU ? EU : pU.logLevel) && UU({
+             level: cU[aU].toLowerCase(),
+             message: sU,
+             args: dU,
+             type: pU.name
+           })
```

#### 20. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1290-L4026` → after: `L1250-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1250-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/347.js#L1250-L1255) · [Before (L1290-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/347.js#L1290-L4026)

```diff
-         class QE {
-           constructor(DD, ED, aD, cD) {
-             this.app = DD, this.heartbeatServiceProvider = ED, this.appCheckServiceProvider = aD, this.config = cD, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new qE(this), this.idTokenSubscription = new  … [truncated]
-               appVerificationDisabledForTesting: !1
-             }, this.frameworks = [], this.name = DD.name, this.clientVersion = cD.sdkClientVersion
-           }
-           _initializeWithPersistence(DD, ED) {
-             return ED && (this._popupRedirectResolver = kE(ED)), this._initializationPromise = this.queue((async () => {
-               var aD, cD;
-               if (!this._deleted && (this.persistenceManager = await sE.create(this, DD), !this._deleted)) {
-                 if (null === (aD = this._popupRedirectResolver) || void 0 === aD ? void 0 : aD._shouldInitProactively) try {
-                   await this._popupRedirectResolver._initialize(this)
-                 } catch (mD) {}
-                 await this.initializeCurrentUser(ED), this.lastNotifiedUid = (null === (cD = this.currentUser) || void 0 === cD ? void 0 : cD.uid) || null, this._deleted || (this._isInitialized = !0)
-               }
-             })), this._initializationPromise
- ... (2721 more removed lines; see GitHub link above)
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const UU in modules) Object.freeze(modules[UU]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/348.js#L5) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/348.js#L4)

```diff
-   44728: (DD, ED, aD) => {
+   44892: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L6-L9` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L7-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/348.js#L7-L18) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/348.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => uD,
-       hashEmailForVenatus: () => ID,
-       normaliseEmailForVenatus: () => sD,
-       startVenatusHashedEmailId: () => yD
+       getAnalytics: () => Pa,
+       getGoogleAnalyticsClientId: () => za,
+       initializeAnalytics: () => Ia,
+       isSupported: () => Za,
+       logEvent: () => La,
+       setAnalyticsCollectionEnabled: () => Ya,
+       setConsent: () => Ga,
+       setCurrentScreen: () => xa,
+       setDefaultEventParameters: () => Na,
+       setUserId: () => Ba,
+       setUserProperties: () => ua,
+       settings: () => la
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L11-L21` → after: `L20-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L20-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/348.js#L20-L200) · [Before (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/348.js#L11-L21)

```diff
-     var cD = aD(1067),
-       mD = aD(1222),
-       kD = aD(1803),
-       TD = aD(6888),
-       vD = aD(28),
-       nD = aD(1456);
- 
-     function sD(DD) {
-       const ED = DD.trim().toLowerCase(),
-         aD = ED.lastIndexOf("@");
-       return "gmail.com" !== ED.slice(aD + 1) ? ED : `${ED.slice(0,aD).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     var EU = aU(44868),
+       cU = aU(44887),
+       XU = aU(44879),
+       dU = aU(44877);
+     let HU, sU;
+     const hU = new WeakMap,
+       DU = new WeakMap,
+       vU = new WeakMap,
+       AU = new WeakMap,
+       nU = new WeakMap;
+ 
+     function MU(UU) {
+       const pU = new Promise(((pU, aU) => {
+         const EU = () => {
+             UU.removeEventListener("success", cU), UU.removeEventListener("error", XU)
+           },
+ ... (165 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L24-L25` → after: `L203-L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L203-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/348.js#L203-L854) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/348.js#L24-L25)

```diff
-       const ED = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(sD(DD)));
-       return (0, TD.g)(new Uint8Array(ED))
+       const pU = await UU();
+       return pU.status >= 500 && pU.status < 600 ? UU() : pU
+     }
+ 
+     function SU(UU) {
+       return `${IU} ${UU}`
+     }
+     async function iU(UU, pU) {
+       let {
+         appConfig: aU,
+         heartbeatServiceProvider: EU
+       } = UU, {
+         fid: cU
+       } = pU;
+       const XU = BU(aU),
+         dU = NU(aU),
+ ... (636 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L28-L41` → after: `L857-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L857-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/348.js#L857-L968) · [Before (L28-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/348.js#L28-L41)

```diff
-       constructor(DD, ED, aD) {
-         this.firebaseSdk = DD, this.setHashedEmail = ED, this.clearHashedEmail = aD, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(DD) {
-         const ED = ++this.latestUpdate,
-           aD = (0, cD.f)(mD.p, DD) ? await this.emailOf(DD) : null,
-           kD = null === aD ? null : await ID(aD);
-         ED === this.latestUpdate && kD !== this.sentHash && (this.sentHash = kD, null === kD ? this.clearHashedEmail() : this.setHashedEmail(kD))
-       }
-       async emailOf(DD) {
-         var ED, aD;
-         const cD = null !== (ED = await (null === (aD = await this.firebaseSdk()) || void 0 === aD ? void 0 : aD.getCurrentUserEmail(DD))) && void 0 !== ED ? ED : null;
-         return null === cD && console.warn(`AD: The ${DD} login has no email to hash for Venatus`), cD
-       }
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(UU) {
+         this.listeners.push(UU)
+       }
+       abort() {
+         this.listeners.forEach((UU => UU()))
+       }
+     }
+     let Ea, ca;
+     async function Xa(UU, pU, aU, EU, cU) {
+       if (cU && cU.global) UU("event", aU, EU);
+       else {
+         const cU = await pU;
+         UU("event", aU, Object.assign(Object.assign({}, EU), {
+ ... (96 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L45-L61` → after: `L972-L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L972-L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/348.js#L972-L1083) · [Before (L45-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/348.js#L45-L61)

```diff
-       const DD = new uD((() => kD.bloxdSdkManager.firebase()), (DD => {
-           window.__VM.push(((ED, aD) => {
-             aD.Instances.userIdentityManager.setUserHashedUserEmail(DD), console.log("AD: Gave Venatus the hashed email ID", DD)
-           }))
-         }), (() => {
-           window.__VM.push(((DD, ED) => {
-             ED.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         ED = ED => {
-           DD.onLogin(ED.type).catch((DD => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", DD)
-           }))
-         },
-         aD = nD.userContextManager.peekCurrentUserContext();
-       null !== aD && ED(aD), vD.l.subscribe("userContextUpdated", ED)
- ... (1 more removed lines; see GitHub link above)
+       const UU = [];
+       if ((0, XU.N)() && UU.push("This is a browser extension environment."), (0, XU.j)() || UU.push("Cookies are not available."), UU.length > 0) {
+         const pU = UU.map(((UU, pU) => `(${pU+1}) ${UU}`)).join(" "),
+           aU = Lp.create("invalid-analytics-context", {
+             errorInfo: pU
+           });
+         Yp.warn(aU.message)
+       }
+     }
+ 
+     function Fa(UU, pU, aU) {
+       Ra();
+       const EU = UU.options.appId;
+       if (!EU) throw Lp.create("no-app-id");
+       if (!UU.options.apiKey) {
+         if (!UU.options.measurementId) throw Lp.create("no-api-key");
+ ... (96 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L145` → after: `L5-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L5-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L5-L88) · [Before (L4-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L4-L145)

```diff
-   44745: (DD, ED, aD) => {
-     aD.d(ED, {
-       $: () => pD,
-       Ac: () => GD,
-       B: () => YE,
-       Bd: () => nD,
-       Be: () => Ya,
-       Bf: () => mc,
-       Cb: () => VD,
-       Cc: () => sE,
-       Cd: () => ID,
-       Db: () => eE,
-       Dd: () => jE,
-       Dg: () => Ca,
-       E: () => yD,
-       Ec: () => nE,
- ... (126 more removed lines; see GitHub link above)
+   44900: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       ActionCodeOperation: () => AU,
+       ActionCodeURL: () => Ra,
+       AuthCredential: () => aa,
+       AuthErrorCodes: () => bU,
+       EmailAuthCredential: () => Ma,
+       EmailAuthProvider: () => Pa,
+       FacebookAuthProvider: () => za,
+       FactorId: () => sU,
+       GithubAuthProvider: () => ua,
+       GoogleAuthProvider: () => Ba,
+       OAuthCredential: () => Va,
+       OAuthProvider: () => xa,
+       OperationType: () => vU,
+       PhoneAuthCredential: () => Wa,
+ ... (68 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L147-L705` → after: `L90-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L90-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L90-L109) · [Before (L147-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L147-L705)

```diff
-     const cD = -2147483648,
-       mD = 12,
-       kD = 12,
-       TD = 4095,
-       vD = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       nD = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (543 more removed lines; see GitHub link above)
+     var EU = aU(44879),
+       cU = aU(44868);
+ 
+     function XU(UU, pU) {
+       var aU = {};
+       for (var EU in UU) Object.prototype.hasOwnProperty.call(UU, EU) && pU.indexOf(EU) < 0 && (aU[EU] = UU[EU]);
+       if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
+         var cU = 0;
+         for (EU = Object.getOwnPropertySymbols(UU); cU < EU.length; cU++) pU.indexOf(EU[cU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, EU[cU]) && (aU[EU[cU]] = UU[EU[cU]])
+       }
+       return aU
+     }
+     Object.create;
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var dU = aU(44887),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L708-L711` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L112-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L112-L117) · [Before (L708-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L708-L711)

```diff
-         BYTES: 8,
-         amount: (DD, ED) => DD.getUint32(ED + 0, !0),
-         item: (DD, ED) => DD.getUint16(ED + 4, !0),
-         from: (DD, ED) => DD.getUint16(ED + 6, !0)
+         FACEBOOK: "facebook.com",
+         GITHUB: "github.com",
+         GOOGLE: "google.com",
+         PASSWORD: "password",
+         PHONE: "phone",
+         TWITTER: "twitter.com"
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L714-L722` → after: `L120-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L120-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L120-L126) · [Before (L714-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L714-L722)

```diff
-         BYTES: 16,
-         serverId: (DD, ED) => DD.getInt32(ED + 0, !0),
-         len: (DD, ED) => DD.getUint32(ED + 4, !0),
-         kind: (DD, ED) => DD.getUint16(ED + 8, !0),
-         variation: (DD, ED) => DD.getUint16(ED + 10, !0),
-         pose: (DD, ED) => DD.getUint8(ED + 12),
-         meta: (DD, ED) => DD.getUint8(ED + 13),
-         mesh: (DD, ED) => DD.getUint8(ED + 14),
-         flags: (DD, ED) => DD.getUint8(ED + 15)
+         EMAIL_LINK: "emailLink",
+         EMAIL_PASSWORD: "password",
+         FACEBOOK: "facebook.com",
+         GITHUB: "github.com",
+         GOOGLE: "google.com",
+         PHONE: "phone",
+         TWITTER: "twitter.com"
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L725-L751` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L129-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L129-L131) · [Before (L725-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L725-L751)

```diff
-         BYTES: 104,
-         terrainOpaque: (DD, ED) => DD.getUint32(ED + 0, !0),
-         terrainTransparent: (DD, ED) => DD.getUint32(ED + 4, !0),
-         terrainPack: (DD, ED) => DD.getUint32(ED + 8, !0),
-         earthSky: (DD, ED) => DD.getUint32(ED + 12, !0),
-         skyMeshes: (DD, ED) => DD.getUint32(ED + 16, !0),
-         regular: (DD, ED) => DD.getUint32(ED + 20, !0),
-         thin: (DD, ED) => DD.getUint32(ED + 24, !0),
-         line: (DD, ED) => DD.getUint32(ED + 28, !0),
-         text: (DD, ED) => DD.getUint32(ED + 32, !0),
-         particles: (DD, ED) => DD.getUint32(ED + 36, !0),
-         terrainParts: (DD, ED) => DD.getUint32(ED + 40, !0),
-         terrainCompiling: (DD, ED) => DD.getUint32(ED + 44, !0),
-         ringCopiesMax: (DD, ED) => DD.getUint32(ED + 48, !0),
-         ringBusyWrites: (DD, ED) => DD.getUint32(ED + 52, !0),
-         glCalls: (DD, ED) => DD.getUint32(ED + 56, !0),
- ... (11 more removed lines; see GitHub link above)
+         LINK: "link",
+         REAUTHENTICATE: "reauthenticate",
+         SIGN_IN: "signIn"
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L754-L758` → after: `L134-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L134-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L134-L254) · [Before (L754-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L754-L758)

```diff
-         BYTES: 16,
-         fov: (DD, ED) => DD.getFloat32(ED + 0, !0),
-         baseFov: (DD, ED) => DD.getFloat32(ED + 4, !0),
-         aspect: (DD, ED) => DD.getFloat32(ED + 8, !0),
-         bodyHeading: (DD, ED) => DD.getFloat32(ED + 12, !0)
+         EMAIL_SIGNIN: "EMAIL_SIGNIN",
+         PASSWORD_RESET: "PASSWORD_RESET",
+         RECOVER_EMAIL: "RECOVER_EMAIL",
+         REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
+         VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
+         VERIFY_EMAIL: "VERIFY_EMAIL"
+       };
+ 
+     function nU() {
+       return {
+         "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+       }
+     }
+     const MU = function() {
+         return {
+           "admin-restricted-operation": "This operation is restricted to administrators only.",
+ ... (105 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L761-L764` → after: `L261-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L261-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L261-L363) · [Before (L761-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L761-L764)

```diff
-         BYTES: 32,
-         eye: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
-         heading: (DD, ED) => DD.getFloat32(ED + 24, !0),
-         pitch: (DD, ED) => DD.getFloat32(ED + 28, !0)
+         ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+         ARGUMENT_ERROR: "auth/argument-error",
+         APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+         APP_NOT_INSTALLED: "auth/app-not-installed",
+         CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+         CODE_EXPIRED: "auth/code-expired",
+         CORDOVA_NOT_READY: "auth/cordova-not-ready",
+         CORS_UNSUPPORTED: "auth/cors-unsupported",
+         CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+         CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+         CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
+         DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
+         DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
+         EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
+         EMAIL_EXISTS: "auth/email-already-in-use",
+         EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
+ ... (87 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L766-L775` → after: `L365-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L365-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L365-L525) · [Before (L766-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L766-L775)

```diff
-       ma = {
-         BYTES: 56,
-         feet: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
-         eyeHeight: (DD, ED) => DD.getFloat32(ED + 24, !0),
-         heading: (DD, ED) => DD.getFloat32(ED + 28, !0),
-         headingIsDrawn: (DD, ED) => DD.getUint32(ED + 32, !0),
-         pitch: (DD, ED) => DD.getFloat32(ED + 36, !0),
-         lookHeading: (DD, ED) => DD.getFloat32(ED + 40, !0),
-         armourWorn: (DD, ED) => DD.getUint32(ED + 44, !0),
-         opacity: (DD, ED) => DD.getFloat32(ED + 48, !0)
+       CU = new dU.f("@firebase/auth");
+ 
+     function rU(UU) {
+       if (CU.logLevel <= dU.e.WARN) {
+         for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
+         CU.warn(`Auth (${cU.f}): ${UU}`, ...aU)
+       }
+     }
+ 
+     function TU(UU) {
+       if (CU.logLevel <= dU.e.ERROR) {
+         for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
+         CU.error(`Auth (${cU.f}): ${UU}`, ...aU)
+       }
+     }
+ 
+ ... (145 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L777-L804` → after: `L527-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L527-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L527-L604) · [Before (L777-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L777-L804)

```diff
-       ka = 32,
-       Ta = 63,
-       va = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (12 more removed lines; see GitHub link above)
+       GU = new uU(3e4, 6e4);
+ 
+     function SU(UU, pU) {
+       return UU.tenantId && !pU.tenantId ? Object.assign(Object.assign({}, pU), {
+         tenantId: UU.tenantId
+       }) : pU
+     }
+     async function iU(UU, pU, aU, cU) {
+       return jU(UU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
+         let XU = {},
+           dU = {};
+         cU && ("GET" === pU ? dU = cU : XU = {
+           body: JSON.stringify(cU)
+         });
+         const HU = (0, EU.bb)(Object.assign({
+             key: UU.config.apiKey
+ ... (62 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L807-L861` → after: `L620-L2964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L620-L2964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L620-L2964) · [Before (L807-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L807-L861)

```diff
-     function na(DD, ED, aD, cD, mD) {
-       var kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD, wD, MD, AD, PD, ND, GD, tD, KD, HD;
-       switch (DD) {
-         case 32:
-           return 4 === cD && (null === (kD = mD.tickEnd) || void 0 === kD || kD.call(mD, VE.My(ED, aD)), !0);
-         case 33:
-           return 12 === cD && (null === (TD = mD.entitySpawned) || void 0 === TD || TD.call(mD, eE.serverId(ED, aD), eE.index(ED, aD), eE.kind(ED, aD)), !0);
-         case 34:
-           return 12 === cD && (null === (vD = mD.entityDespawned) || void 0 === vD || vD.call(mD, eE.serverId(ED, aD), eE.index(ED, aD), eE.kind(ED, aD)), !0);
-         case 39:
-           return !(cD < 20) && (null === (nD = mD.changeBlockFail) || void 0 === nD || nD.call(mD, bE.pos(ED, aD, 0), bE.pos(ED, aD, 1), bE.pos(ED, aD, 2), bE.actual(ED, aD), bE.dataLen(ED, aD), aD + 20, cD - 20), !0);
-         case 46:
-           return 0 === cD && (null === (sD = mD.changeBlockFailEnd) || void 0 === sD || sD.call(mD), !0);
-         case 48:
-           return 20 === cD && (null === (ID = mD.inventoryEvent) || void 0 === ID || ID.call(mD, WE.what(ED, aD), WE.value(ED, aD), WE.pos(ED, aD, 0), WE.pos(ED, aD, 1), WE.pos(ED, aD, 2), WE.block(ED, aD)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function gU(UU) {
+       if (UU) try {
+         const pU = new Date(Number(UU));
+         if (!isNaN(pU.getTime())) return pU.toUTCString()
+       } catch (pU) {}
+     }
+ 
+     function mU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return (0, EU.F)(UU).getIdToken(pU)
+     }
+     async function wU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const aU = (0, EU.F)(UU),
+         cU = await aU.getIdToken(pU),
+         XU = Up(cU);
+ ... (2329 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L864-L920` → after: `L2967-L2977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R2967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L2967-L2977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L2967-L2977) · [Before (L864-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L864-L920)

```diff
-     const sa = {
-       SetChunkAddDistance: 2,
-       WatchEntityInfo: 66,
-       EventResync: 67,
-       WatchPromptPick: 68,
-       SetLocalDbId: 69,
-       SetAltVeto: 128,
-       EnchantOfferRequest: 130,
-       ClearPickupDelay: 131,
-       SyncOpMarker: 132,
-       SetHooks: 133,
-       SetPublicLobby: 144,
-       ClickCodeBlock: 145,
-       Send: 256,
-       Leave: 257,
-       SetPaused: 258,
- ... (41 more removed lines; see GitHub link above)
+     ac.type = "LOCAL";
+     const Ec = ac;
+     class cc extends Uc {
+       constructor() {
+         super((() => window.sessionStorage), "SESSION")
+       }
+       _addListener(UU, pU) {}
+       _removeListener(UU, pU) {}
+     }
+     cc.type = "SESSION";
+     const Xc = cc;
```

#### 12. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L923` → after: `L2980-L2992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R2980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L2980-L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L2980-L2992) · [Before (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L923)

```diff
-       return Ia.buffer !== DD.buffer && (Ia = new Uint8Array(DD.buffer)), Ia
+       return Promise.all(UU.map((async UU => {
+         try {
+           return {
+             fulfilled: !0,
+             value: await UU
+           }
+         } catch (pU) {
+           return {
+             fulfilled: !1,
+             reason: pU
+           }
+         }
+       })))
```

#### 13. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L925-L929` → after: `L2994-L3035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R2994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L2994-L3035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L2994-L3035) · [Before (L925-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L925-L929)

```diff
- 
-     function ya(DD, ED, aD) {
-       const cD = DD.Fy(66, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint8(cD + 0, aD), !0
+     class Hc {
+       constructor(UU) {
+         this.eventTarget = UU, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
+       }
+       static _getInstance(UU) {
+         const pU = this.receivers.find((pU => pU.isListeningto(UU)));
+         if (pU) return pU;
+         const aU = new Hc(UU);
+         return this.receivers.push(aU), aU
+       }
+       isListeningto(UU) {
+         return this.eventTarget === UU
+       }
+       async handleEvent(UU) {
+         const pU = UU,
+           {
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L932-L935` → after: `L3038-L3043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3038-L3043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3038-L3043) · [Before (L932-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L932-L935)

```diff
-     function Sa(DD, ED, aD) {
-       const cD = DD.Fy(67, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint32(cD + 0, aD, !0), !0
+     function sc() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
+         pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
+         aU = "";
+       for (let EU = 0; EU < pU; EU++) aU += Math.floor(10 * Math.random());
+       return UU + aU
```

#### 15. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L937-L941` → after: `L3045-L3089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3045-L3089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3045-L3089) · [Before (L937-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L937-L941)

```diff
- 
-     function Ca(DD, ED, aD) {
-       const cD = DD.Fy(68, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint8(cD + 0, aD), !0
+     Hc.receivers = [];
+     class hc {
+       constructor(UU) {
+         this.target = UU, this.handlers = new Set
+       }
+       removeMessageHandler(UU) {
+         UU.messageChannel && (UU.messageChannel.port1.removeEventListener("message", UU.NA), UU.messageChannel.port1.close()), this.handlers.delete(UU)
+       }
+       async _send(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
+         const EU = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
+         if (!EU) throw new Error("connection_unavailable");
+         let cU, XU;
+         return new Promise(((dU, HU) => {
+           const sU = sc("", 20);
+           EU.port1.start();
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L944-L948` → after: `L3092-L3093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3092-L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3092-L3093) · [Before (L944-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L944-L948)

```diff
-     function Fa(DD, ED, aD, cD) {
-       const mD = DD.Fy(69, ED, 4 + cD.length);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setUint8(mD + 0, aD), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
+     function Dc() {
+       return window
```

#### 17. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L951-L955` → after: `L3096-L3097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3096-L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3096-L3097) · [Before (L951-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L951-L955)

```diff
-     function ja(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(128, ED, 4 + mD.length);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       return TD.setUint8(kD + 0, aD), TD.setUint16(kD + 2, cD, !0), ua(TD).set(mD, TD.byteOffset + kD + 4), !0
+     function vc(UU) {
+       Dc().location.href = UU
```

#### 18. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L958-L961` → after: `L3100-L3101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3100-L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3100-L3101) · [Before (L958-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L958-L961)

```diff
-     function Va(DD, ED, aD) {
-       const cD = DD.Fy(131, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setInt32(cD + 0, aD, !0), !0
+     function Ac() {
+       return "undefined" !== typeof Dc().WorkerGlobalScope && "function" === typeof Dc().importScripts
```

#### 19. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L963-L967` → after: `L3103-L3109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3103-L3109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3103-L3109) · [Before (L963-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L963-L967)

```diff
- 
-     function ea(DD, ED, aD) {
-       const cD = DD.Fy(132, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint32(cD + 0, aD, !0), !0
+     async function nc() {
+       if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
+       try {
+         return (await navigator.serviceWorker.ready).active
+       } catch (UU) {
+         return null
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L970-L973` → after: `L3112-L3114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3112-L3114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3112-L3114) · [Before (L970-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L970-L973)

```diff
-     function ba(DD, ED, aD) {
-       const cD = DD.Fy(133, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint32(cD + 0, aD, !0), !0
+     function Mc() {
+       var UU;
+       return (null === (UU = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === UU ? void 0 : UU.controller) || null
```

#### 21. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L975-L979` → after: `L3116-L3131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3116-L3131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3116-L3131) · [Before (L975-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L975-L979)

```diff
- 
-     function Wa(DD, ED, aD) {
-       const cD = DD.Fy(144, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint8(cD + 0, aD), !0
+     const Kc = "firebaseLocalStorageDb",
+       Vc = "firebaseLocalStorage",
+       bc = "fbase_key";
+     class Cc {
+       constructor(UU) {
+         this.request = UU
+       }
+       toPromise() {
+         return new Promise(((UU, pU) => {
+           this.request.addEventListener("success", (() => {
+             UU(this.request.result)
+           })), this.request.addEventListener("error", (() => {
+             pU(this.request.error)
+           }))
+         }))
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L982-L986` → after: `L3134-L3135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3134-L3135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3134-L3135) · [Before (L982-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L982-L986)

```diff
-     function wa(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(145, ED, 12);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       return TD.setInt32(kD + 0, aD, !0), TD.setInt32(kD + 4, cD, !0), TD.setInt32(kD + 8, mD, !0), !0
+     function rc(UU, pU) {
+       return UU.transaction([Vc], pU ? "readwrite" : "readonly").objectStore(Vc)
```

#### 23. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L989-L993` → after: `L3138-L3140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3138-L3140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3138-L3140) · [Before (L989-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L989-L993)

```diff
-     function Ma(DD, ED, aD, cD) {
-       const mD = DD.Fy(256, ED, 4 + cD.length);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setUint16(mD + 0, aD, !0), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
+     function Tc() {
+       const UU = indexedDB.deleteDatabase(Kc);
+       return new Cc(UU).toPromise()
```

#### 24. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L996-L999` → after: `L3143-L3161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3143-L3161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3143-L3161) · [Before (L996-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L996-L999)

```diff
-     function Aa(DD, ED, aD) {
-       const cD = DD.Fy(258, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint8(cD + 0, aD), !0
+     function fc() {
+       const UU = indexedDB.open(Kc, 1);
+       return new Promise(((pU, aU) => {
+         UU.addEventListener("error", (() => {
+           aU(UU.error)
+         })), UU.addEventListener("upgradeneeded", (() => {
+           const pU = UU.result;
+           try {
+             pU.createObjectStore(Vc, {
+               keyPath: bc
+             })
+           } catch (EU) {
+             aU(EU)
+           }
+         })), UU.addEventListener("success", (async () => {
+           const aU = UU.result;
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1001-L1009` → after: `L3163-L3168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3163-L3168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3163-L3168) · [Before (L1001-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1001-L1009)

```diff
- 
-     function Pa(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-       const sD = DD.Fy(320, ED, 48 + nD.length);
-       if (sD < 0) return !1;
-       const ID = DD.view;
-       ID.setUint32(sD + 0, aD, !0), ID.setUint16(sD + 4, cD, !0), ID.setUint16(sD + 6, mD, !0), ID.setUint32(sD + 8, kD, !0);
-       for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 12 + 8 * uD, TD[uD], !0);
-       for (let uD = 0; uD < 3; uD++) ID.setFloat32(sD + 36 + 4 * uD, vD[uD], !0);
-       return ua(ID).set(nD, ID.byteOffset + sD + 48), !0
+     async function Wc(UU, pU, aU) {
+       const EU = rc(UU, !0).put({
+         [bc]: pU,
+         value: aU
+       });
+       return new Cc(EU).toPromise()
```

#### 26. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1011-L1019` → after: `L3170-L3173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3170-L3173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3170-L3173) · [Before (L1011-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1011-L1019)

```diff
- 
-     function Na(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-       const sD = DD.Fy(321, ED, 48 + nD.length);
-       if (sD < 0) return !1;
-       const ID = DD.view;
-       ID.setUint32(sD + 0, aD, !0), ID.setInt32(sD + 4, cD, !0), ID.setUint16(sD + 8, mD, !0), ID.setUint16(sD + 10, kD, !0);
-       for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 12 + 8 * uD, TD[uD], !0);
-       for (let uD = 0; uD < 3; uD++) ID.setFloat32(sD + 36 + 4 * uD, vD[uD], !0);
-       return ua(ID).set(nD, ID.byteOffset + sD + 48), !0
+     async function qc(UU, pU) {
+       const aU = rc(UU, !1).get(pU),
+         EU = await new Cc(aU).toPromise();
+       return void 0 === EU ? null : EU.value
```

#### 27. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1022-L1029` → after: `L3176-L3178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3176-L3178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3176-L3178) · [Before (L1022-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1022-L1029)

```diff
-     function Ga(DD, ED, aD, cD, mD, kD, TD) {
-       const vD = DD.Fy(322, ED, 44 + TD.length);
-       if (vD < 0) return !1;
-       const nD = DD.view;
-       nD.setUint32(vD + 0, aD, !0), nD.setUint32(vD + 4, cD, !0);
-       for (let sD = 0; sD < 3; sD++) nD.setFloat64(vD + 8 + 8 * sD, mD[sD], !0);
-       for (let sD = 0; sD < 3; sD++) nD.setFloat32(vD + 32 + 4 * sD, kD[sD], !0);
-       return ua(nD).set(TD, nD.byteOffset + vD + 44), !0
+     function lc(UU, pU) {
+       const aU = rc(UU, !0).delete(pU);
+       return new Cc(aU).toPromise()
```

#### 28. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1031-L1035` → after: `L3180-L3279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3180-L3279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3180-L3279) · [Before (L1031-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1031-L1035)

```diff
- 
-     function ta(DD, ED, aD) {
-       const cD = DD.Fy(323, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint32(cD + 0, aD, !0), !0
+     class Rc {
+       constructor() {
+         this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._worke … [truncated]
+       }
+       async _openDb() {
+         return this.db || (this.db = await fc()), this.db
+       }
+       async _withRetries(UU) {
+         let pU = 0;
+         for (;;) try {
+           const pU = await this._openDb();
+           return await UU(pU)
+         } catch (aU) {
+           if (pU++ > 3) throw aU;
+           this.db && (this.db.close(), this.db = void 0)
+         }
+ ... (84 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1038-L1044` → after: `L3284-L3285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3284-L3285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3284-L3285) · [Before (L1038-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1038-L1044)

```diff
-     function Ka(DD, ED, aD, cD, mD, kD) {
-       const TD = DD.Fy(324, ED, 32 + kD.length);
-       if (TD < 0) return !1;
-       const vD = DD.view;
-       vD.setUint32(TD + 0, aD, !0), vD.setUint32(TD + 4, cD, !0);
-       for (let nD = 0; nD < 3; nD++) vD.setFloat64(TD + 8 + 8 * nD, mD[nD], !0);
-       return ua(vD).set(kD, vD.byteOffset + TD + 32), !0
+     function Pc(UU, pU) {
+       return iU(UU, "POST", "/v2/accounts/mfaSignIn:start", SU(UU, pU))
```

#### 30. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1048` → after: `L3289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3289) · [Before (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1048)

```diff
-       return !(DD.Fy(325, ED, 0) < 0)
+       return iU(UU, "POST", "/v2/accounts/mfaSignIn:finalize", SU(UU, pU))
```

#### 31. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1051-L1055` → after: `L3292-L3293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3292-L3293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3292-L3293) · [Before (L1051-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1051-L1055)

```diff
-     function Qa(DD, ED, aD, cD, mD, kD) {
-       const TD = DD.Fy(384, ED, 16);
-       if (TD < 0) return !1;
-       const vD = DD.view;
-       return vD.setUint32(TD + 0, aD, !0), vD.setUint32(TD + 4, cD, !0), vD.setFloat32(TD + 8, mD, !0), vD.setFloat32(TD + 12, kD, !0), !0
+     function Zc(UU, pU) {
+       return iU(UU, "POST", "/v2/accounts/mfaSignIn:finalize", SU(UU, pU))
```

#### 32. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1057-L1064` → after: `L3295-L3356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3295-L3356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3295-L3356) · [Before (L1057-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1057-L1064)

```diff
- 
-     function ra(DD, ED, aD, cD, mD, kD, TD) {
-       const vD = DD.Fy(385, ED, 36 + TD.length);
-       if (vD < 0) return !1;
-       const nD = DD.view;
-       nD.setUint32(vD + 0, aD, !0), nD.setUint32(vD + 4, cD, !0);
-       for (let sD = 0; sD < 3; sD++) nD.setFloat64(vD + 8 + 8 * sD, mD[sD], !0);
-       return nD.setUint32(vD + 32, kD, !0), ua(nD).set(TD, nD.byteOffset + vD + 36), !0
+     const xc = 1e12;
+     class zc {
+       constructor(UU) {
+         this.auth = UU, this.counter = xc, this._widgets = new Map
+       }
+       render(UU, pU) {
+         const aU = this.counter;
+         return this._widgets.set(aU, new Bc(UU, this.auth.name, pU || {})), this.counter++, aU
+       }
+       reset(UU) {
+         var pU;
+         const aU = UU || xc;
+         null === (pU = this._widgets.get(aU)) || void 0 === pU || pU.delete(), this._widgets.delete(aU)
+       }
+       getResponse(UU) {
+         var pU;
+ ... (46 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1067-L1074` → after: `L3359-L3399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3359-L3399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3359-L3399) · [Before (L1067-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1067-L1074)

```diff
-     function qa(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-       const sD = DD.Fy(386, ED, 56 + nD.length);
-       if (sD < 0) return !1;
-       const ID = DD.view;
-       ID.setUint32(sD + 0, aD, !0), ID.setUint8(sD + 4, cD);
-       for (let uD = 0; uD < 4; uD++) ID.setFloat32(sD + 8 + 4 * uD, mD[uD], !0);
-       for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 24 + 8 * uD, kD[uD], !0);
-       return ID.setUint32(sD + 48, TD, !0), ID.setUint32(sD + 52, vD, !0), ua(ID).set(nD, ID.byteOffset + sD + 56), !0
+     function uc(UU) {
+       const pU = [],
+         aU = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
+       for (let EU = 0; EU < UU; EU++) pU.push(aU.charAt(Math.floor(62 * Math.random())));
+       return pU.join("")
+     }
+     const Yc = jp("rcb"),
+       Nc = new uU(3e4, 6e4);
+     class Lc {
+       constructor() {
+         var UU;
+         this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (UU = Dc().grecaptcha) || void 0 === UU ? void 0 : UU.render)
+       }
+       load(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         return FU(Gc(pU), UU, "argument-error"), this.shouldResolveImmediately(pU) && Np(Dc().grecaptcha) ? Promise.resolve(Dc().grecaptcha) : new Promise(((aU, cU) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1077-L1086` → after: `L3402-L3487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3402-L3487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3402-L3487) · [Before (L1077-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1077-L1086)

```diff
-     function Ba(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-       const sD = DD.Fy(387, ED, 56);
-       if (sD < 0) return !1;
-       const ID = DD.view;
-       ID.setUint32(sD + 0, aD, !0), ID.setUint16(sD + 4, cD, !0), ID.setUint8(sD + 6, mD);
-       for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 8 + 8 * uD, kD[uD], !0);
-       for (let uD = 0; uD < 2; uD++) ID.setFloat32(sD + 32 + 4 * uD, TD[uD], !0);
-       ID.setFloat32(sD + 40, vD, !0);
-       for (let uD = 0; uD < 3; uD++) ID.setFloat32(sD + 44 + 4 * uD, nD[uD], !0);
-       return !0
+     function Gc(UU) {
+       return UU.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(UU)
+     }
+     class Sc {
+       async load(UU) {
+         return new zc(UU)
+       }
+       clearedOneInstance() {}
+     }
+     const ic = "recaptcha",
+       jc = {
+         theme: "light",
+         type: "image"
+       };
+     class ec {
+       constructor(UU) {
+ ... (70 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1089-L1092` → after: `L3490-L3596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3490-L3596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3490-L3596) · [Before (L1089-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1089-L1092)

```diff
-     function Ja(DD, ED, aD) {
-       const cD = DD.Fy(388, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint32(cD + 0, aD, !0), !0
+     function Qc() {
+       let UU = null;
+       return new Promise((pU => {
+         "complete" !== document.readyState ? (UU = () => pU(), window.addEventListener("load", UU)) : pU()
+       })).catch((pU => {
+         throw UU && window.removeEventListener("load", UU), pU
+       }))
+     }
+     class tc {
+       constructor(UU, pU) {
+         this.verificationId = UU, this.onConfirmation = pU
+       }
+       confirm(UU) {
+         const pU = Wa._fromVerification(this.verificationId, UU);
+         return this.onConfirmation(pU)
+       }
+ ... (91 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1095-L1099` → after: `L3599-L3627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3599-L3627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3599-L3627) · [Before (L1095-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1095-L1099)

```diff
-     function Ra(DD, ED, aD, cD) {
-       const mD = DD.Fy(389, ED, 8);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setInt32(mD + 0, aD, !0), kD.setFloat32(mD + 4, cD, !0), !0
+     function wc(UU, pU) {
+       return pU ? Mp(pU) : (FU(UU._popupRedirectResolver, UU, "argument-error"), UU._popupRedirectResolver)
+     }
+     mc.PROVIDER_ID = "phone", mc.PHONE_SIGN_IN_METHOD = "phone";
+     class Oc extends aa {
+       constructor(UU) {
+         super("custom", "custom"), this.params = UU
+       }
+       _getIdTokenResponse(UU) {
+         return Ka(UU, this._buildIdpRequest())
+       }
+       _linkToIdToken(UU, pU) {
+         return Ka(UU, this._buildIdpRequest(pU))
+       }
+       _getReauthenticationResolver(UU) {
+         return Ka(UU, this._buildIdpRequest())
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1102-L1106` → after: `L3630-L3631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3630-L3631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3630-L3631) · [Before (L1102-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1102-L1106)

```diff
-     function Xa(DD, ED, aD, cD) {
-       const mD = DD.Fy(390, ED, 8);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setInt32(mD + 0, aD, !0), kD.setFloat32(mD + 4, cD, !0), !0
+     function UX(UU) {
+       return ga(UU.auth, new Oc(UU), UU.bypassAuthState)
```

#### 38. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1109-L1113` → after: `L3634-L3816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3634-L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3634-L3816) · [Before (L1109-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1109-L1113)

```diff
-     function oa(DD, ED, aD, cD, mD, kD) {
-       const TD = DD.Fy(391, ED, 12);
-       if (TD < 0) return !1;
-       const vD = DD.view;
-       return vD.setFloat32(TD + 0, aD, !0), vD.setFloat32(TD + 4, cD, !0), vD.setUint8(TD + 8, mD), vD.setUint8(TD + 9, kD), !0
+     function pX(UU) {
+       const {
+         auth: pU,
+         user: aU
+       } = UU;
+       return FU(aU, pU, "internal-error"), oa(aU, new Oc(UU), UU.bypassAuthState)
+     }
+     async function aX(UU) {
+       const {
+         auth: pU,
+         user: aU
+       } = UU;
+       return FU(aU, pU, "internal-error"), ya(aU, new Oc(UU), UU.bypassAuthState)
+     }
+     class EX {
+       constructor(UU, pU, aU, EU) {
+ ... (167 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1116-L1119` → after: `L3819-L3820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3819-L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3819-L3820) · [Before (L1116-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1116-L1119)

```diff
-     function La(DD, ED, aD) {
-       const cD = DD.Fy(392, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint32(cD + 0, aD, !0), !0
+     function MX(UU, pU) {
+       DX.set(UU._key(), pU)
```

#### 40. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1122-L1126` → after: `L3823-L3824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3823-L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3823-L3824) · [Before (L1122-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1122-L1126)

```diff
-     function xa(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(393, ED, 12);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       return TD.setUint32(kD + 0, aD, !0), TD.setUint16(kD + 4, cD, !0), TD.setFloat32(kD + 8, mD, !0), !0
+     function KX(UU) {
+       return Mp(UU._redirectPersistence)
```

#### 41. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1129-L1137` → after: `L3827-L3828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3827-L3828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3827-L3828) · [Before (L1129-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1129-L1137)

```diff
-     function ia(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD) {
-       const SD = DD.Fy(394, ED, 60 + yD.length);
-       if (SD < 0) return !1;
-       const CD = DD.view;
-       CD.setUint32(SD + 0, aD, !0), CD.setUint16(SD + 4, cD, !0), CD.setUint8(SD + 6, mD), CD.setUint8(SD + 7, kD);
-       for (let FD = 0; FD < 3; FD++) CD.setFloat64(SD + 8 + 8 * FD, TD[FD], !0);
-       CD.setFloat32(SD + 32, vD, !0), CD.setInt32(SD + 36, nD, !0);
-       for (let FD = 0; FD < 3; FD++) CD.setFloat32(SD + 40 + 4 * FD, sD[FD], !0);
-       return CD.setFloat32(SD + 52, ID, !0), CD.setFloat32(SD + 56, uD, !0), ua(CD).set(yD, CD.byteOffset + SD + 60), !0
+     function VX(UU) {
+       return bp(hX, UU.config.apiKey, UU.name)
```

#### 42. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1141-L1143` → after: `L3832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3832) · [Before (L1141-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1141-L1143)

```diff
-       const cD = DD.Fy(398, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setUint32(cD + 0, aD, !0), !0
+       return CX(UU, pU, aU)
```

#### 43. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1145-L1150` → after: `L3834-L3838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3834-L3838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3834-L3838) · [Before (L1145-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1145-L1150)

```diff
- 
-     function fa(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(399, ED, 12);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       return TD.setUint32(kD + 0, aD, !0), TD.setUint32(kD + 4, cD, !0), TD.setFloat32(kD + 8, mD, !0), !0
+     async function CX(UU, pU, aU) {
+       const EU = yp(UU);
+       lU(UU, pU, Ia), await EU._initializationPromise;
+       const cU = wc(EU, aU);
+       return await nX(cU, EU), cU._openRedirect(EU, pU, "signInViaRedirect")
```

#### 44. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1154-L1158` → after: `L3842-L3850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3842-L3850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3842-L3850) · [Before (L1154-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1154-L1158)

```diff
-       const cD = DD.Fy(400, ED, 128);
-       if (cD < 0) return !1;
-       const mD = DD.view;
-       for (let kD = 0; kD < 32; kD++) mD.setFloat32(cD + 0 + 4 * kD, aD[kD], !0);
-       return !0
+       return TX(UU, pU, aU)
+     }
+     async function TX(UU, pU, aU) {
+       const cU = (0, EU.F)(UU);
+       lU(cU.auth, pU, Ia), await cU.auth._initializationPromise;
+       const XU = wc(cU.auth, aU);
+       await nX(XU, cU.auth);
+       const dU = await RX(cU);
+       return XU._openRedirect(cU.auth, pU, "reauthViaRedirect", dU)
```

#### 45. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1162-L1164` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3854) · [Before (L1162-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1162-L1164)

```diff
-       const cD = DD.Fy(448, ED, 4);
-       if (cD < 0) return !1;
-       return DD.view.setFloat32(cD + 0, aD, !0), !0
+       return WX(UU, pU, aU)
```

#### 46. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1166-L1172` → after: `L3856-L3862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3856-L3862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3856-L3862) · [Before (L1166-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1166-L1172)

```diff
- 
-     function Ya(DD, ED, aD, cD) {
-       const mD = DD.Fy(450, ED, 12);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       for (let TD = 0; TD < 2; TD++) kD.setFloat32(mD + 0 + 4 * TD, aD[TD], !0);
-       return kD.setUint8(mD + 8, cD), !0
+     async function WX(UU, pU, aU) {
+       const cU = (0, EU.F)(UU);
+       lU(cU.auth, pU, Ia), await cU.auth._initializationPromise;
+       const XU = wc(cU.auth, aU);
+       await ka(!1, cU, pU.providerId), await nX(XU, cU.auth);
+       const dU = await RX(cU);
+       return XU._openRedirect(cU.auth, pU, "linkViaRedirect", dU)
```

#### 47. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1174-L1179` → after: `L3864-L3865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3864-L3865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3864-L3865) · [Before (L1174-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1174-L1179)

```diff
- 
-     function Ua(DD, ED, aD, cD) {
-       const mD = DD.Fy(452, ED, 8);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setFloat32(mD + 0, aD, !0), kD.setUint8(mD + 4, cD), !0
+     async function qX(UU, pU) {
+       return await yp(UU)._initializationPromise, lX(UU, pU, !1)
```

#### 48. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1181-L1186` → after: `L3867-L3873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3867-L3873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3867-L3873) · [Before (L1181-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1181-L1186)

```diff
- 
-     function pa(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(454, ED, 4);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       return TD.setUint8(kD + 0, aD), TD.setUint8(kD + 1, cD), TD.setUint8(kD + 2, mD), !0
+     async function lX(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const EU = yp(UU),
+         cU = wc(EU, pU),
+         XU = new vX(EU, cU, aU),
+         dU = await XU.execute();
+       return dU && !aU && (delete dU.user._redirectEventId, await EU._persistUserIfCurrent(dU.user), await EU._setRedirectUser(null, pU)), dU
```

#### 49. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1188-L1194` → after: `L3875-L3877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3875-L3877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3875-L3877) · [Before (L1188-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1188-L1194)

```diff
- 
-     function ga(DD, ED, aD, cD) {
-       const mD = DD.Fy(455, ED, 40);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       for (let TD = 0; TD < 9; TD++) kD.setInt32(mD + 0 + 4 * TD, aD[TD], !0);
-       return kD.setUint32(mD + 36, cD, !0), !0
+     async function RX(UU) {
+       const pU = sc(`${UU.uid}:::`);
+       return UU._redirectEventId = pU, await UU.auth._setRedirectUser(UU), await UU.auth._persistUserIfCurrent(UU), pU
```

#### 50. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1196-L1201` → after: `L3879-L3912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3879-L3912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3879-L3912) · [Before (L1196-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1196-L1201)

```diff
- 
-     function Za(DD, ED, aD, cD) {
-       const mD = DD.Fy(456, ED, 8);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setFloat32(mD + 0, aD, !0), kD.setUint8(mD + 4, cD), !0
+     class FX {
+       constructor(UU) {
+         this.auth = UU, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
+       }
+       registerConsumer(UU) {
+         this.consumers.add(UU), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, UU) && (this.sendToConsumer(this.queuedRedirectEvent, UU), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
+       }
+       unregisterConsumer(UU) {
+         this.consumers.delete(UU)
+       }
+       onEvent(UU) {
+         if (this.hasEventBeenHandled(UU)) return !1;
+         let pU = !1;
+         return this.consumers.forEach((aU => {
+           this.isEventForConsumer(UU, aU) && (pU = !0, this.sendToConsumer(UU, aU), this.saveEventToCache(UU))
+         })), this.hasHandledPotentialRedirect || !ZX(UU) || (this.hasHandledPotentialRedirect = !0, pU || (this.queuedRedirectEvent = UU, pU = !0)), pU
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1204-L1210` → after: `L3915-L3916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3915-L3916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3915-L3916) · [Before (L1204-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1204-L1210)

```diff
-     function Oa(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(457, ED, 16);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       for (let vD = 0; vD < 3; vD++) TD.setInt32(kD + 0 + 4 * vD, aD[vD], !0);
-       for (let vD = 0; vD < 3; vD++) TD.setInt8(kD + 12 + 1 * vD, cD[vD]);
-       return TD.setUint8(kD + 15, mD), !0
+     function PX(UU) {
+       return [UU.type, UU.eventId, UU.sessionId, UU.tenantId].filter((UU => UU)).join("-")
```

#### 52. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1213-L1218` → after: `L3919-L3924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3919-L3924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3919-L3924) · [Before (L1213-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1213-L1218)

```diff
-     function da(DD, ED, aD, cD) {
-       const mD = DD.Fy(458, ED, 16);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       for (let TD = 0; TD < 3; TD++) kD.setFloat32(mD + 0 + 4 * TD, aD[TD], !0);
-       return kD.setFloat32(mD + 12, cD, !0), !0
+     function IX(UU) {
+       let {
+         type: pU,
+         error: aU
+       } = UU;
+       return "unknown" === pU && "auth/no-auth-event" === (null === aU || void 0 === aU ? void 0 : aU.code)
```

#### 53. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1221-L1225` → after: `L3927-L3952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3927-L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3927-L3952) · [Before (L1221-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1221-L1225)

```diff
-     function Dc(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(459, ED, 12);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       return TD.setInt32(kD + 0, aD, !0), TD.setUint32(kD + 4, cD, !0), TD.setUint8(kD + 8, mD), !0
+     function ZX(UU) {
+       switch (UU.type) {
+         case "signInViaRedirect":
+         case "linkViaRedirect":
+         case "reauthViaRedirect":
+           return !0;
+         case "unknown":
+           return IX(UU);
+         default:
+           return !1
+       }
+     }
+     async function xX(UU) {
+       return iU(UU, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
+     }
+     const zX = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1228-L1232` → after: `L3955-L3968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3955-L3968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3955-L3968) · [Before (L1228-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1228-L1232)

```diff
-     function Ec(DD, ED, aD, cD) {
-       const mD = DD.Fy(530, ED, 4 + cD.length);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setUint8(mD + 0, aD), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
+     function YX(UU) {
+       const pU = ZU(),
+         {
+           protocol: aU,
+           hostname: EU
+         } = new URL(pU);
+       if (UU.startsWith("chrome-extension://")) {
+         const cU = new URL(UU);
+         return "" === cU.hostname && "" === EU ? "chrome-extension:" === aU && UU.replace("chrome-extension://", "") === pU.replace("chrome-extension://", "") : "chrome-extension:" === aU && cU.hostname === EU
+       }
+       if (!BX.test(aU)) return !1;
+       if (zX.test(UU)) return EU === UU;
+       const cU = UU.replace(/\./g, "\\.");
+       return new RegExp("^(.+\\." + cU + "|" + cU + ")$", "i").test(EU)
```

#### 55. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1235-L1239` → after: `L3972-L3977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3972-L3977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3972-L3977) · [Before (L1235-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1235-L1239)

```diff
-     function ac(DD, ED, aD, cD, mD, kD) {
-       const TD = DD.Fy(531, ED, 12 + kD.length);
-       if (TD < 0) return !1;
-       const vD = DD.view;
-       return vD.setFloat32(TD + 0, aD, !0), vD.setFloat32(TD + 4, cD, !0), vD.setUint32(TD + 8, mD, !0), ua(vD).set(kD, vD.byteOffset + TD + 12), !0
+     function LX() {
+       const UU = Dc().___jsl;
+       if (null === UU || void 0 === UU ? void 0 : UU.H)
+         for (const pU of Object.keys(UU.H))
+           if (UU.H[pU].r = UU.H[pU].r || [], UU.H[pU].L = UU.H[pU].L || [], UU.H[pU].r = [...UU.H[pU].L], UU.CP)
+             for (let aU = 0; aU < UU.CP.length; aU++) UU.CP[aU] = null
```

#### 56. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1242-L1246` → after: `L3980-L4007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R3980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L3980-L4007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L3980-L4007) · [Before (L1242-L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1242-L1246)

```diff
-     function cc(DD, ED, aD, cD, mD, kD) {
-       const TD = DD.Fy(532, ED, 12 + kD.length);
-       if (TD < 0) return !1;
-       const vD = DD.view;
-       return vD.setInt32(TD + 0, aD, !0), vD.setInt32(TD + 4, cD, !0), vD.setUint32(TD + 8, mD, !0), ua(vD).set(kD, vD.byteOffset + TD + 12), !0
+     function GX(UU) {
+       return new Promise(((pU, aU) => {
+         var EU, cU, XU;
+ 
+         function dU() {
+           LX(), gapi.load("gapi.iframes", {
+             callback: () => {
+               pU(gapi.iframes.getContext())
+             },
+             ontimeout: () => {
+               LX(), aU(WU(UU, "network-request-failed"))
+             },
+             timeout: NX.get()
+           })
+         }
+         if (null === (cU = null === (EU = Dc().gapi) || void 0 === EU ? void 0 : EU.iframes) || void 0 === cU ? void 0 : cU.Iframe) pU(gapi.iframes.getContext());
+ ... (12 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1249-L1253` → after: `L4011-L4012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4011-L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4011-L4012) · [Before (L1249-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1249-L1253)

```diff
-     function mc(DD, ED, aD, cD, mD) {
-       const kD = DD.Fy(533, ED, 8 + mD.length);
-       if (kD < 0) return !1;
-       const TD = DD.view;
-       return TD.setInt32(kD + 0, aD, !0), TD.setInt32(kD + 4, cD, !0), ua(TD).set(mD, TD.byteOffset + kD + 8), !0
+     function iX(UU) {
+       return SX = SX || GX(UU), SX
```

#### 58. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1256-L1257` → after: `L4031-L4043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4031-L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4031-L4043) · [Before (L1256-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1256-L1257)

```diff
-     function kc(DD, ED) {
-       return !(DD.Fy(576, ED, 0) < 0)
+     function tX(UU) {
+       const pU = UU.config;
+       FU(pU.authDomain, UU, "auth-domain-config-required");
+       const aU = pU.emulator ? YU(pU, "emulator/auth/iframe") : `https://${UU.config.authDomain}/__/auth/iframe`,
+         XU = {
+           apiKey: pU.apiKey,
+           appName: UU.name,
+           v: cU.f
+         },
+         dU = QX.get(UU.config.apiHost);
+       dU && (XU.eid = dU);
+       const HU = UU._getFrameworks();
+       return HU.length && (XU.fw = HU.join(",")), `${aU}?${(0,EU.bb)(XU).slice(1)}`
```

#### 59. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1260-L1267` → after: `L4063-L4085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4063-L4085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4063-L4085) · [Before (L1260-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1260-L1267)

```diff
-     function Tc(DD, ED, aD, cD, mD, kD) {
-       const TD = DD.Fy(577, ED, 36 + kD.length);
-       if (TD < 0) return !1;
-       const vD = DD.view;
-       vD.setUint8(TD + 0, aD);
-       for (let nD = 0; nD < 16; nD++) vD.setUint8(TD + 4 + 1 * nD, cD[nD]);
-       for (let nD = 0; nD < 16; nD++) vD.setUint8(TD + 20 + 1 * nD, mD[nD]);
-       return ua(vD).set(kD, vD.byteOffset + TD + 36), !0
+         function dU() {
+           Dc().clearTimeout(XU), aU(pU)
+         }
+         pU.ping(dU).then(dU, (() => {
+           EU(cU)
+         }))
+       }))))
+     }
+     const yX = {
+       location: "yes",
+       resizable: "yes",
+       statusbar: "yes",
+       toolbar: "no"
+     };
+     class kX {
+       constructor(UU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1270-L1274` → after: `L4088-L4112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4088-L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4088-L4112) · [Before (L1270-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1270-L1274)

```diff
-     function vc(DD, ED, aD, cD) {
-       const mD = DD.Fy(578, ED, 4 + cD.length);
-       if (mD < 0) return !1;
-       const kD = DD.view;
-       return kD.setUint8(mD + 0, aD), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
+     function oX(UU, pU, aU) {
+       let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
+         XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
+       const dU = Math.max((window.screen.availHeight - XU) / 2, 0).toString(),
+         HU = Math.max((window.screen.availWidth - cU) / 2, 0).toString();
+       let sU = "";
+       const hU = Object.assign(Object.assign({}, yX), {
+           width: cU.toString(),
+           height: XU.toString(),
+           top: dU,
+           left: HU
+         }),
+         DU = (0, EU.J)().toLowerCase();
+       aU && (sU = Wp(DU) ? "_blank" : aU), Tp(DU) && (pU = pU || "http://localhost", hU.scrollbars = "yes");
+       const vU = Object.entries(hU).reduce(((UU, pU) => {
+         let [aU, EU] = pU;
+ ... (9 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1277-L1281` → after: `L4115-L4119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4115-L4119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4115-L4119) · [Before (L1277-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1277-L1281)

```diff
-     function nc(DD, ED, aD, cD, mD, kD, TD, vD) {
-       const nD = DD.Fy(579, ED, 36);
-       if (nD < 0) return !1;
-       const sD = DD.view;
-       return sD.setFloat64(nD + 0, aD, !0), sD.setFloat64(nD + 8, cD, !0), sD.setFloat64(nD + 16, mD, !0), sD.setFloat64(nD + 24, kD, !0), sD.setUint16(nD + 32, TD, !0), sD.setUint8(nD + 34, vD), !0
+     function gX(UU, pU) {
+       const aU = document.createElement("a");
+       aU.href = UU, aU.target = pU;
+       const EU = document.createEvent("MouseEvent");
+       EU.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), aU.dispatchEvent(EU)
```

#### 62. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1283-L1285` → after: `L4121-L4134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4121-L4134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4121-L4134) · [Before (L1283-L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1283-L1285)

```diff
-     class sc {
-       constructor(DD, ED) {
-         this.core = DD, this.afterCall = ED
+     const mX = encodeURIComponent("fac");
+     async function wX(UU, pU, aU, XU, dU, HU) {
+       FU(UU.config.authDomain, UU, "auth-domain-config-required"), FU(UU.config.apiKey, UU, "invalid-api-key");
+       const sU = {
+         apiKey: UU.config.apiKey,
+         appName: UU.name,
+         authType: aU,
+         redirectUrl: XU,
+         v: cU.f,
+         eventId: dU
+       };
+       if (pU instanceof Ia) {
+         pU.setDefaultLanguage(UU.languageCode), sU.providerId = pU.providerId || "", (0, EU.O)(pU.getCustomParameters()) || (sU.customParameters = JSON.stringify(pU.getCustomParameters()));
+         for (const [UU, pU] of Object.entries(HU || {})) sU[UU] = pU
```

#### 63. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1287-L1289` → after: `L4136-L4157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4136-L4157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4136-L4157) · [Before (L1287-L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1287-L1289)

```diff
-       canModify(DD, ED, aD) {
-         const cD = this.core.Qp(DD, ED, aD);
-         return this.afterCall(), cD
+       if (pU instanceof Za) {
+         const UU = pU.getScopes().filter((UU => "" !== UU));
+         UU.length > 0 && (sU.scopes = UU.join(","))
+       }
+       UU.tenantId && (sU.tid = UU.tenantId);
+       const hU = sU;
+       for (const EU of Object.keys(hU)) void 0 === hU[EU] && delete hU[EU];
+       const DU = await UU._getAppCheckToken(),
+         vU = DU ? `#${mX}=${encodeURIComponent(DU)}` : "";
+       return `${OX(UU)}?${(0,EU.bb)(hU).slice(1)}${vU}`
+     }
+ 
+     function OX(UU) {
+       let {
+         config: pU
+       } = UU;
+ ... (6 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1291-L1293` → after: `L4159-L4162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4159-L4162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4159-L4162) · [Before (L1291-L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1291-L1293)

```diff
-       terrainBlocked(DD, ED, aD, cD, mD) {
-         const kD = this.core.VDD(DD, ED, aD, cD, mD);
-         return this.afterCall(), kD
+       async _openPopup(UU, pU, aU, EU) {
+         var cU;
+         IU(null === (cU = this.eventManagers[UU._key()]) || void 0 === cU ? void 0 : cU.manager, "_initialize() not called before _openPopup()");
+         return oX(UU, await wX(UU, pU, aU, ZU(), EU), sc())
```

#### 65. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1295-L1297` → after: `L4164-L4166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4164-L4166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4164-L4166) · [Before (L1295-L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1295-L1297)

```diff
-       Uy(DD, ED, aD, cD) {
-         const mD = this.core.Y1(DD, ED, aD, cD);
-         return this.afterCall(), mD
+       async _openRedirect(UU, pU, aU, EU) {
+         await this._originValidation(UU);
+         return vc(await wX(UU, pU, aU, ZU(), EU)), new Promise((() => {}))
```

#### 66. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1299-L1301` → after: `L4168-L4182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4168-L4182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4168-L4182) · [Before (L1299-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1299-L1301)

```diff
-       blockData(DD, ED, aD) {
-         const cD = this.core.pU(DD, ED, aD);
-         return this.afterCall(), cD
+       _initialize(UU) {
+         const pU = UU._key();
+         if (this.eventManagers[pU]) {
+           const {
+             manager: UU,
+             promise: aU
+           } = this.eventManagers[pU];
+           return UU ? Promise.resolve(UU) : (IU(aU, "If manager is not set, promise should be"), aU)
+         }
+         const aU = this.initAndGetManager(UU);
+         return this.eventManagers[pU] = {
+           promise: aU
+         }, aU.catch((() => {
+           delete this.eventManagers[pU]
+         })), aU
```

#### 67. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1303-L1305` → after: `L4184-L4194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4184-L4194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4184-L4194) · [Before (L1303-L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1303-L1305)

```diff
-       cameraSweep(DD, ED, aD, cD, mD, kD, TD) {
-         const vD = this.core.Cp(DD, ED, aD, cD, mD, kD, TD);
-         return this.afterCall(), vD
+       async initAndGetManager(UU) {
+         const pU = await JX(UU),
+           aU = new FX(UU);
+         return pU.register("authEvent", (pU => {
+           FU(null === pU || void 0 === pU ? void 0 : pU.authEvent, UU, "invalid-auth-event");
+           return {
+             status: aU.onEvent(pU.authEvent) ? "ACK" : "ERROR"
+           }
+         }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[UU._key()] = {
+           manager: aU
+         }, this.iframes[UU._key()] = pU, aU
```

#### 68. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1307-L1309` → after: `L4196-L4203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4196-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4196-L4203) · [Before (L1307-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1307-L1309)

```diff
-       hasServerTarget(DD) {
-         const ED = this.core.o5(DD);
-         return this.afterCall(), ED
+       _isIframeWebStorageSupported(UU, pU) {
+         this.iframes[UU._key()].send(Ud, {
+           type: Ud
+         }, (aU => {
+           var EU;
+           const cU = null === (EU = null === aU || void 0 === aU ? void 0 : aU[0]) || void 0 === EU ? void 0 : EU[Ud];
+           void 0 !== cU && pU(!!cU), fU(UU, "internal-error")
+         }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)
```

#### 69. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1311-L1313` → after: `L4205-L4207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4205-L4207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4205-L4207) · [Before (L1311-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1311-L1313)

```diff
-       entityInteractable(DD) {
-         const ED = this.core.O4(DD);
-         return this.afterCall(), ED
+       _originValidation(UU) {
+         const pU = UU._key();
+         return this.originValidationPromises[pU] || (this.originValidationPromises[pU] = uX(UU)), this.originValidationPromises[pU]
```

#### 70. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1315-L1317` → after: `L4209-L4210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4209-L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4209-L4210) · [Before (L1315-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1315-L1317)

```diff
-       entityCrouching(DD) {
-         const ED = this.core.K9(DD);
-         return this.afterCall(), ED
+       get _shouldInitProactively() {
+         return Zp() || fp() || Pp()
```

#### 71. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1319-L1321` → after: `L4212-L4215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4212-L4215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4212-L4215) · [Before (L1319-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1319-L1321)

```diff
-       entityDrawn(DD) {
-         const ED = this.core.W4(DD);
-         return this.afterCall(), ED
+     };
+     class Ed {
+       constructor(UU) {
+         this.factorId = UU
```

#### 72. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1323-L1325` → after: `L4217-L4225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4217-L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4217-L4225) · [Before (L1323-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1323-L1325)

```diff
-       predictServerPosition(DD, ED, aD, cD) {
-         const mD = this.core.Q_(DD, ED, aD, cD);
-         return this.afterCall(), mD
+       _process(UU, pU, aU) {
+         switch (pU.type) {
+           case "enroll":
+             return this._finalizeEnroll(UU, pU.credential, aU);
+           case "signin":
+             return this._finalizeSignIn(UU, pU.credential);
+           default:
+             return PU("unexpected MultiFactorSessionType")
+         }
```

#### 73. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1327-L1329` → after: `L4227-L4230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4227-L4230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4227-L4230) · [Before (L1327-L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1327-L1329)

```diff
-       setOtherEntitySetting(DD, ED, aD) {
-         const cD = this.core.DDD(DD, ED, aD);
-         return this.afterCall(), cD
+     }
+     class cd extends Ed {
+       constructor(UU) {
+         super("phone"), this.credential = UU
```

#### 74. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1331-L1333` → after: `L4232-L4233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4232-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4232-L4233) · [Before (L1331-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1331-L1333)

```diff
-       entityInfoBatch(DD) {
-         const ED = this.core.K4(DD);
-         return this.afterCall(), ED
+       static _fromCredential(UU) {
+         return new cd(UU)
```

#### 75. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1335-L1337` → after: `L4235-L4240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4235-L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4235-L4240) · [Before (L1335-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1335-L1337)

```diff
-       entityName(DD) {
-         const ED = this.core.I6(DD);
-         return this.afterCall(), ED
+       _finalizeEnroll(UU, pU, aU) {
+         return kE(UU, {
+           idToken: pU,
+           displayName: aU,
+           phoneVerificationInfo: this.credential._makeVerificationRequest()
+         })
```

#### 76. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1339-L1341` → after: `L4242-L4246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4242-L4246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4242-L4246) · [Before (L1339-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1339-L1341)

```diff
-       hasEffect(DD, ED) {
-         const aD = this.core.I5(DD, ED);
-         return this.afterCall(), aD
+       _finalizeSignIn(UU, pU) {
+         return Ic(UU, {
+           mfaPendingCredential: pU,
+           phoneVerificationInfo: this.credential._makeVerificationRequest()
+         })
```

#### 77. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1343-L1345` → after: `L4248-L4252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4248-L4252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4248-L4252) · [Before (L1343-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1343-L1345)

```diff
-       scratchPtr() {
-         const DD = this.core.h_();
-         return this.afterCall(), DD
+     }
+     class Xd {
+       constructor() {}
+       static assertion(UU) {
+         return cd._fromCredential(UU)
```

#### 78. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1347-L1349` → after: `L4254-L4258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4254-L4258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4254-L4258) · [Before (L1347-L1349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1347-L1349)

```diff
-       invSwap(DD, ED) {
-         const aD = this.core.n_(DD, ED);
-         return this.afterCall(), aD
+     }
+     Xd.FACTOR_ID = "phone";
+     class dd {
+       static assertionForEnrollment(UU, pU) {
+         return Hd._fromSecret(UU, pU)
```

#### 79. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1351-L1353` → after: `L4260-L4261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4260-L4261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4260-L4261) · [Before (L1351-L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1351-L1353)

```diff
-       invMove(DD, ED, aD) {
-         const cD = this.core.k_(DD, ED, aD);
-         return this.afterCall(), cD
+       static assertionForSignIn(UU, pU) {
+         return Hd._fromEnrollmentId(UU, pU)
```

#### 80. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1355-L1357` → after: `L4263-L4271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4263-L4271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4263-L4271) · [Before (L1355-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1355-L1357)

```diff
-       invQuickMove(DD, ED, aD, cD) {
-         const mD = this.core.T_(DD, ED, aD, cD);
-         return this.afterCall(), mD
+       static async generateSecret(UU) {
+         const pU = UU;
+         FU("undefined" !== typeof pU.auth, "internal-error");
+         const aU = await (EU = pU.auth, cU = {
+           idToken: pU.credential,
+           totpEnrollmentInfo: {}
+         }, iU(EU, "POST", "/v2/accounts/mfaEnrollment:start", SU(EU, cU)));
+         var EU, cU;
+         return sd._fromStartTotpMfaEnrollmentResponse(aU, pU.auth)
```

#### 81. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1359-L1361` → after: `L4273-L4277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4273-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4273-L4277) · [Before (L1359-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1359-L1361)

```diff
-       invRemove(DD, ED, aD) {
-         const cD = this.core.v_(DD, ED, aD);
-         return this.afterCall(), cD
+     }
+     dd.FACTOR_ID = "totp";
+     class Hd extends Ed {
+       constructor(UU, pU, aU) {
+         super("totp"), this.otp = UU, this.enrollmentId = pU, this.secret = aU
```

#### 82. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1363-L1365` → after: `L4279-L4280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4279-L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4279-L4280) · [Before (L1363-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1363-L1365)

```diff
-       invEnchant(DD, ED, aD, cD, mD) {
-         const kD = this.core.m_(DD, ED, aD, cD, mD);
-         return this.afterCall(), kD
+       static _fromSecret(UU, pU) {
+         return new Hd(pU, void 0, UU)
```

#### 83. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1367-L1369` → after: `L4282-L4283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4282-L4283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4282-L4283) · [Before (L1367-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1367-L1369)

```diff
-       craft(DD, ED, aD) {
-         const cD = this.core.craft(DD, ED, aD);
-         return this.afterCall(), cD
+       static _fromEnrollmentId(UU, pU) {
+         return new Hd(pU, UU)
```

#### 84. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1371-L1373` → after: `L4285-L4290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4285-L4290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4285-L4290) · [Before (L1371-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1371-L1373)

```diff
-       salvage(DD, ED, aD) {
-         const cD = this.core.salvage(DD, ED, aD);
-         return this.afterCall(), cD
+       async _finalizeEnroll(UU, pU, aU) {
+         return FU("undefined" !== typeof this.secret, UU, "argument-error"), oE(UU, {
+           idToken: pU,
+           displayName: aU,
+           totpVerificationInfo: this.secret._makeTotpVerificationInfo(this.otp)
+         })
```

#### 85. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1375-L1377` → after: `L4292-L4301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4292-L4301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4292-L4301) · [Before (L1375-L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1375-L1377)

```diff
-       selectSlot(DD) {
-         const ED = this.core.Y_(DD);
-         return this.afterCall(), ED
+       async _finalizeSignIn(UU, pU) {
+         FU(void 0 !== this.enrollmentId && void 0 !== this.otp, UU, "argument-error");
+         const aU = {
+           verificationCode: this.otp
+         };
+         return Zc(UU, {
+           mfaPendingCredential: pU,
+           mfaEnrollmentId: this.enrollmentId,
+           totpVerificationInfo: aU
+         })
```

#### 86. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1379-L1381` → after: `L4303-L4306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4303-L4306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4303-L4306) · [Before (L1379-L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1379-L1381)

```diff
-       closeChest() {
-         const DD = this.core.Bp();
-         return this.afterCall(), DD
+     }
+     class sd {
+       constructor(UU, pU, aU, EU, cU, XU, dU) {
+         this.sessionInfo = XU, this.auth = dU, this.secretKey = UU, this.hashingAlgorithm = pU, this.codeLength = aU, this.codeIntervalSeconds = EU, this.enrollmentCompletionDeadline = cU
```

#### 87. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1383-L1385` → after: `L4308-L4309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4308-L4309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4308-L4309) · [Before (L1383-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1383-L1385)

```diff
-       itemAttributesBatch(DD) {
-         const ED = this.core.y_(DD);
-         return this.afterCall(), ED
+       static _fromStartTotpMfaEnrollmentResponse(UU, pU) {
+         return new sd(UU.totpSessionInfo.sharedSecretKey, UU.totpSessionInfo.hashingAlgorithm, UU.totpSessionInfo.verificationCodeLength, UU.totpSessionInfo.periodSec, new Date(UU.totpSessionInfo.finalizeEnrollmentTime).toUTCString(), UU.totpSessionInfo.sessionInfo, pU)
```

#### 88. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1387-L1389` → after: `L4311-L4315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4311-L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4311-L4315) · [Before (L1387-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1387-L1389)

```diff
-       itemNames() {
-         const DD = this.core.DH();
-         return this.afterCall(), DD
+       _makeTotpVerificationInfo(UU) {
+         return {
+           sessionInfo: this.sessionInfo,
+           verificationCode: UU
+         }
```

#### 89. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1391-L1393` → after: `L4317-L4320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4317-L4320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4317-L4320) · [Before (L1391-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1391-L1393)

```diff
-       blockProps() {
-         const DD = this.core.kp();
-         return this.afterCall(), DD
+       generateQrCodeUrl(UU, pU) {
+         var aU;
+         let EU = !1;
+         return (hd(UU) || hd(pU)) && (EU = !0), EU && (hd(UU) && (UU = (null === (aU = this.auth.currentUser) || void 0 === aU ? void 0 : aU.email) || "unknownuser"), hd(pU) && (pU = this.auth.name)), `otpauth://totp/${pU}:${UU}?secret=${this.secretKey}&issuer=${pU}&algorithm=${t … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1395-L1397` → after: `L4322-L4331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4322-L4331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4322-L4331) · [Before (L1395-L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1395-L1397)

```diff
-       itemProps() {
-         const DD = this.core.S_();
-         return this.afterCall(), DD
+     }
+ 
+     function hd(UU) {
+       return "undefined" === typeof UU || 0 === (null === UU || void 0 === UU ? void 0 : UU.length)
+     }
+     var Dd = "@firebase/auth",
+       vd = "0.23.2";
+     class Ad {
+       constructor(UU) {
+         this.auth = UU, this.internalListeners = new Map
```

#### 91. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1399-L1401` → after: `L4333-L4335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4333-L4335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4333-L4335) · [Before (L1399-L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1399-L1401)

```diff
-       salvageRecipe(DD) {
-         const ED = this.core.l_(DD);
-         return this.afterCall(), ED
+       getUid() {
+         var UU;
+         return this.assertAuthConfigured(), (null === (UU = this.auth.currentUser) || void 0 === UU ? void 0 : UU.uid) || null
```

#### 92. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1403-L1405` → after: `L4337-L4341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4337-L4341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4337-L4341) · [Before (L1403-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1403-L1405)

```diff
-       craftingView(DD, ED, aD) {
-         const cD = this.core.wZ(DD, ED, aD);
-         return this.afterCall(), cD
+       async getToken(UU) {
+         if (this.assertAuthConfigured(), await this.auth._initializationPromise, !this.auth.currentUser) return null;
+         return {
+           accessToken: await this.auth.currentUser.getIdToken(UU)
+         }
```

#### 93. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1407-L1409` → after: `L4343-L4348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4343-L4348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4343-L4348) · [Before (L1407-L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1407-L1409)

```diff
-       directorView() {
-         const DD = this.core.I9();
-         return this.afterCall(), DD
+       addAuthTokenListener(UU) {
+         if (this.assertAuthConfigured(), this.internalListeners.has(UU)) return;
+         const pU = this.auth.onIdTokenChanged((pU => {
+           UU((null === pU || void 0 === pU ? void 0 : pU.stsTokenManager.accessToken) || null)
+         }));
+         this.internalListeners.set(UU, pU), this.updateProactiveRefresh()
```

#### 94. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1411-L1413` → after: `L4350-L4353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4350-L4353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4350-L4353) · [Before (L1411-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1411-L1413)

```diff
-       directorDefaultPose() {
-         const DD = this.core.HZ();
-         return this.afterCall(), DD
+       removeAuthTokenListener(UU) {
+         this.assertAuthConfigured();
+         const pU = this.internalListeners.get(UU);
+         pU && (this.internalListeners.delete(UU), pU(), this.updateProactiveRefresh())
```

#### 95. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1415-L1417` → after: `L4355-L4356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4355-L4356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4355-L4356) · [Before (L1415-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1415-L1417)

```diff
-       directorEntity(DD) {
-         const ED = this.core.W8(DD);
-         return this.afterCall(), ED
+       assertAuthConfigured() {
+         FU(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth")
```

#### 96. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1419-L1421` → after: `L4358-L4359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4358-L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4358-L4359) · [Before (L1419-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1419-L1421)

```diff
-       directorPose(DD, ED, aD, cD, mD, kD) {
-         const TD = this.core.K8(DD, ED, aD, cD, mD, kD);
-         return this.afterCall(), TD
+       updateProactiveRefresh() {
+         this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh()
```

#### 97. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1423-L1425` → after: `L4361-L4374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4361-L4374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4361-L4374) · [Before (L1423-L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1423-L1425)

```diff
-       passTimings(DD) {
-         const ED = this.core.b_(DD);
-         return this.afterCall(), ED
+     }
+ 
+     function nd(UU) {
+       switch (UU) {
+         case "Node":
+           return "node";
+         case "ReactNative":
+           return "rn";
+         case "Worker":
+           return "webworker";
+         case "Cordova":
+           return "cordova";
+         default:
+           return
```

#### 98. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1427-L1429` → after: `L4376-L4403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4376-L4403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/349.js#L4376-L4403) · [Before (L1427-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/349.js#L1427-L1429)

```diff
-       drawCensus() {
-         const DD = this.core.G9();
-         return this.afterCall(), DD
+     }
+     const Md = (0, EU.E)("authIdTokenMaxAge") || 300;
+     let Kd = null;
+     const Vd = UU => async pU => {
+       const aU = pU && await pU.getIdTokenResult(),
+         EU = aU && ((new Date).getTime() - Date.parse(aU.issuedAtTime)) / 1e3;
+       if (EU && EU > Md) return;
+       const cU = null === aU || void 0 === aU ? void 0 : aU.token;
+       Kd !== cU && (Kd = cU, await fetch(UU, {
+         method: cU ? "POST" : "DELETE",
+         headers: cU ? {
+           Authorization: `Bearer ${cU}`
+         } : {}
+       }))
+     };
+ 
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/350.js#L4-L9) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/350.js#L4-L8)

```diff
-   44790: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => nD,
-       f: () => vD,
-       j: () => TD
+   44908: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       VenatusHashedEmailId: () => vU,
+       hashEmailForVenatus: () => DU,
+       normaliseEmailForVenatus: () => hU,
+       startVenatusHashedEmailId: () => AU
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L10-L12` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/350.js#L11-L16) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/350.js#L10-L12)

```diff
-     var cD = aD(44792),
-       mD = aD(8576),
-       kD = aD(44795);
+     var EU = aU(1123),
+       cU = aU(1243),
+       XU = aU(1832),
+       dU = aU(7013),
+       HU = aU(31),
+       sU = aU(1484);
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L15` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/350.js#L19-L21) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/350.js#L15)

```diff
-       return DD.payloadKind === mD.Jc.Msgpack ? (0, cD.c)(DD.payload) : void 0
+       const pU = UU.trim().toLowerCase(),
+         aU = pU.lastIndexOf("@");
+       return "gmail.com" !== pU.slice(aU + 1) ? pU : `${pU.slice(0,aU).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17-L19` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/350.js#L23-L25) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/350.js#L17-L19)

```diff
- 
-     function vD(DD, ED) {
-       if (ED.payloadKind === mD.Jc.Bytes || ED.payloadKind === mD.Jc.MsgpackBin) return (0, kD.d)(DD, ED.payload)
+     async function DU(UU) {
+       const pU = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(hU(UU)));
+       return (0, dU.i)(new Uint8Array(pU))
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L21-L45` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/350.js#L27-L40) · [Before (L21-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/350.js#L21-L45)

```diff
- 
-     function nD(DD) {
-       return null !== DD && "object" === typeof DD
-     }
-   },
-   44804: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => uD,
-       e: () => yD,
-       f: () => SD,
-       j: () => ID,
-       m: () => jD
-     });
-     var cD = aD(8576),
-       mD = aD(42634);
-     const kD = new Map,
- ... (9 more removed lines; see GitHub link above)
+     class vU {
+       constructor(UU, pU, aU) {
+         this.firebaseSdk = UU, this.setHashedEmail = pU, this.clearHashedEmail = aU, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(UU) {
+         const pU = ++this.latestUpdate,
+           aU = (0, EU.f)(cU.n, UU) ? await this.emailOf(UU) : null,
+           XU = null === aU ? null : await DU(aU);
+         pU === this.latestUpdate && XU !== this.sentHash && (this.sentHash = XU, null === XU ? this.clearHashedEmail() : this.setHashedEmail(XU))
+       }
+       async emailOf(UU) {
+         var pU, aU;
+         const EU = null !== (pU = await (null === (aU = await this.firebaseSdk()) || void 0 === aU ? void 0 : aU.getCurrentUserEmail(UU))) && void 0 !== pU ? pU : null;
+         return null === EU && console.warn(`AD: The ${UU} login has no email to hash for Venatus`), EU
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L50-L1136` → after: `L45-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L45-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/350.js#L45-L60) · [Before (L50-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/350.js#L50-L1136)

```diff
-       return 0 !== nD
-     }
- 
-     function yD(DD) {
-       return TD.add(DD), () => {
-         TD.delete(DD)
-       }
-     }
- 
-     function SD(DD) {
-       return vD.add(DD), () => {
-         vD.delete(DD)
-       }
-     }
-     const CD = "A raw message listener threw";
- 
- ... (1071 more removed lines; see GitHub link above)
+       const UU = new vU((() => XU.bloxdSdkManager.firebase()), (UU => {
+           window.__VM.push(((pU, aU) => {
+             aU.Instances.userIdentityManager.setUserHashedUserEmail(UU), console.log("AD: Gave Venatus the hashed email ID", UU)
+           }))
+         }), (() => {
+           window.__VM.push(((UU, pU) => {
+             pU.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         pU = pU => {
+           UU.onLogin(pU.type).catch((UU => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", UU)
+           }))
+         },
+         aU = sU.userContextManager.peekCurrentUserContext();
+       null !== aU && pU(aU), HU.n.subscribe("userContextUpdated", pU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L4-L7)

```diff
-   45089: (DD, ED, aD) => {
-     function cD(DD) {
-       return "string" === typeof DD ? DD : DD.key
-     }
+   44920: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L10-L44` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L82-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L82-L90) · [Before (L10-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L10-L44)

```diff
-       c: () => cD
-     });
-     class mD {
-       constructor(DD, ED) {
-         this.layout = ED, this.layers = new Map;
-         const aD = DD.split("\n"),
-           cD = ED.imagesPerAtlas.reduce(((DD, ED) => DD + ED), 0);
-         aD.length === cD && ED.blockAtlasUrls.length === ED.imagesPerAtlas.length ? aD.forEach(((DD, ED) => {
-           this.layers.set(DD, ED)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${aD.length} texture names for the built atlas's ${cD} layers`)
-       }
-       cell(DD, ED) {
-         const aD = this.layers.get(DD);
-         if (void 0 === aD) return null;
-         const {
-           blockAtlasUrls: cD,
- ... (19 more removed lines; see GitHub link above)
+       bb: () => Ua,
+       bd: () => ap,
+       bf: () => oa,
+       cb: () => oU,
+       cg: () => XE,
+       df: () => Ya,
+       ec: () => mU,
+       ee: () => yp,
+       ef: () => La,
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L46-L47` → after: `L92-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L92-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L92-L114) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L46-L47)

```diff
-       j: () => VD,
-       k: () => jD,
+       fb: () => wp,
+       fd: () => RU,
+       ff: () => Na,
+       fg: () => HE,
+       gb: () => Op,
+       hb: () => kU,
+       hc: () => pp,
+       hd: () => TU,
+       he: () => iU,
+       hf: () => UE,
+       i: () => qU,
+       id: () => EU,
+       jc: () => Kp,
+       jg: () => wa,
+       kb: () => mp,
+       ke: () => Ap,
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L49` → after: `L116-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L116-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L116-L146) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L49)

```diff
-       r: () => SD
+       nd: () => dp,
+       ng: () => la,
+       ob: () => GU,
+       oc: () => zU,
+       pb: () => Xa,
+       pc: () => Xp,
+       pf: () => Ba,
+       pg: () => Ca,
+       qe: () => jp,
+       r: () => ha,
+       rc: () => CU,
+       rd: () => VU,
+       re: () => Up,
+       sb: () => da,
+       sf: () => ta,
+       tb: () => SU,
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L51-L55` → after: `L148-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L148-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L148-L237) · [Before (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L51-L55)

```diff
-     const cD = 4,
-       mD = 1e4;
-     let kD = 0,
-       TD = 0,
-       vD = 0,
+     const EU = -2147483648,
+       cU = 12,
+       XU = 12,
+       dU = 4095,
+       HU = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       sU = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (74 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L57-L60` → after: `L239-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L239-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L239-L929) · [Before (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L57-L60)

```diff
-       sD = 0,
-       ID = 0,
-       uD = !1;
-     const yD = [];
+       bU = 4294967295,
+       CU = 4,
+       rU = 123,
+       TU = -2147483648,
+       fU = {
+         Off: 0,
+         All: 1,
+         Filter: 2
+       },
+       WU = 51,
+       qU = 5,
+       lU = 4294967295,
+       RU = 4294967295,
+       FU = 128,
+       PU = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
+       IU = 16,
+ ... (675 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L63` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L932) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L63)

```diff
-       yD.push(DD), CD()
+       return Aa.buffer !== UU.buffer && (Aa = new Uint8Array(UU.buffer)), Aa
```

#### 8. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L66-L83` → after: `L935-L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L935-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L935-L938) · [Before (L66-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L66-L83)

```diff
-     function CD() {
-       if (!uD) {
-         uD = !0;
-         try {
-           for (; ID < cD && yD.length > 0;) {
-             const DD = yD.shift();
-             ID++;
-             let ED = !1;
-             const aD = () => {
-                 ED || (ED = !0, clearTimeout(cD), ID--, CD())
-               },
-               cD = setTimeout(aD, mD);
-             DD(aD)
-           }
-         } finally {
-           uD = !1
- ... (2 more removed lines; see GitHub link above)
+     function Ma(UU, pU, aU) {
+       const EU = UU.nA(66, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint8(EU + 0, aU), !0
```

#### 9. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L86-L88` → after: `L941-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L941-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L941-L950) · [Before (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L86-L88)

```diff
-     function FD(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       kD += aD, TD += aD * DD, vD += aD * ED
+     function Ka(UU, pU, aU) {
+       const EU = UU.nA(67, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
+     }
+ 
+     function Va(UU, pU, aU) {
+       const EU = UU.nA(68, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint8(EU + 0, aU), !0
```

#### 10. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L91-L92` → after: `L953-L957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L953-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L953-L957) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L91-L92)

```diff
-     function jD() {
-       nD++
+     function ba(UU, pU, aU, EU) {
+       const cU = UU.nA(69, pU, 4 + EU.length);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setUint8(cU + 0, aU), na(XU).set(EU, XU.byteOffset + cU + 4), !0
```

#### 11. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L95-L96` → after: `L960-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L960-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L960-L964) · [Before (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L95-L96)

```diff
-     function VD() {
-       sD++
+     function Ca(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(128, pU, 4 + cU.length);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setUint8(XU + 0, aU), dU.setUint16(XU + 2, EU, !0), na(dU).set(cU, dU.byteOffset + XU + 4), !0
```

#### 12. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L99-L106` → after: `L967-L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L967-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L967-L970) · [Before (L99-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L99-L106)

```diff
-     function eD() {
-       return {
-         keptImages: kD,
-         keptImageKiB: Math.round(TD / 1024),
-         keptDecodedKiB: Math.round(vD / 1024),
-         imageRedecodes: nD,
-         imageRedecodeFailures: sD
-       }
+     function ra(UU, pU, aU) {
+       const EU = UU.nA(131, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setInt32(EU + 0, aU, !0), !0
```

#### 13. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L108-L154` → after: `L972-L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L972-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L972-L976) · [Before (L108-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L108-L154)

```diff
-   },
-   44979: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => MD,
-       f: () => yD,
-       g: () => bD,
-       k: () => wD,
-       o: () => WD,
-       q: () => AD
-     });
-     var cD = aD(855),
-       mD = aD(25),
-       kD = aD(28),
-       TD = aD(6678),
-       vD = aD(1656),
-       nD = aD(39954),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function Ta(UU, pU, aU) {
+       const EU = UU.nA(132, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
```

#### 14. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L157-L160` → after: `L979-L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L979-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L979-L982) · [Before (L157-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L157-L160)

```diff
-     function bD(DD) {
-       const ED = (0, TD.m)(),
-         [aD, cD] = eD().size(ED);
-       return (0, TD.k)(aD, cD, ED, DD.n)
+     function fa(UU, pU, aU) {
+       const EU = UU.nA(133, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
```

#### 15. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L163-L169` → after: `L985-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L985-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L985-L988) · [Before (L163-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L163-L169)

```diff
-     function WD(DD) {
-       var ED, aD, cD, mD;
-       const kD = (0, TD.m)(),
-         [nD, sD] = eD().size(kD);
-       if (nD <= 0 || sD <= 0) return null;
-       const ID = (0, TD.k)(nD, sD, kD, yD().n);
-       return (0, TD.h)(DD, ID), DD.style.left = `${null!==(ED=null===(aD=jD)||void 0===aD?void 0:aD.rect.left)&&void 0!==ED?ED:0}px`, DD.style.top = `${null!==(cD=null===(mD=jD)||void 0===mD?void 0:mD.rect.top)&&void 0!==cD?cD:0}px`, (0, vD.Ib)(DD.style, jD), ID
+     function Wa(UU, pU, aU) {
+       const EU = UU.nA(144, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint8(EU + 0, aU), !0
```

#### 16. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L172-L173` → after: `L991-L995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L991-L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L991-L995) · [Before (L172-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L172-L173)

```diff
-     function wD(DD) {
-       jD = DD, eD(), (0, vD.Bb)(CD.style, DD, ""), VD()
+     function qa(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(145, pU, 12);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setInt32(XU + 0, aU, !0), dU.setInt32(XU + 4, EU, !0), dU.setInt32(XU + 8, cU, !0), !0
```

#### 17. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L176-L177` → after: `L998-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L998-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L998-L1053) · [Before (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L176-L177)

```diff
-     function MD(DD, ED) {
-       DD.style.imageRendering = (0, TD.L)(ED.pixelated)
+     function la(UU, pU, aU, EU) {
+       const cU = UU.nA(256, pU, 4 + EU.length);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setUint16(cU + 0, aU, !0), na(XU).set(EU, XU.byteOffset + cU + 4), !0
+     }
+ 
+     function Ra(UU, pU, aU) {
+       const EU = UU.nA(258, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint8(EU + 0, aU), !0
+     }
+ 
+     function Fa(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+       const hU = UU.nA(320, pU, 48 + sU.length);
+       if (hU < 0) return !1;
+ ... (40 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L181-L188` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1057) · [Before (L181-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L181-L188)

```diff
-       const aD = (0, kD.m)("appManagerUpdated|clientEscMenuOptions", (() => {
-           MD(DD, yD()), ED()
-         })),
-         cD = (0, nD.R)(ED),
-         mD = (0, sD.s)(ED);
-       return eD(), FD.add(ED), () => {
-         aD(), cD(), mD(), FD.delete(ED)
-       }
+       return !(UU.nA(325, pU, 0) < 0)
```

#### 19. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L246-L305` → after: `L1060-L1065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1060-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1060-L1065) · [Before (L246-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L246-L305)

```diff
-     function ND(DD) {
-       PD = DD
-     }
-     async function GD(DD, ED, aD) {
-       const cD = PD,
-         mD = null === cD ? 0 : performance.now();
-       let kD, TD = 0;
-       try {
-         const ED = new Blob([DD.slice()], {
-             type: "image/png"
-           }),
-           mD = createImageBitmap(ED, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             imageOrientation: aD
-           });
- ... (44 more removed lines; see GitHub link above)
+     function Ba(UU, pU, aU, EU, cU, XU) {
+       const dU = UU.nA(384, pU, 16);
+       if (dU < 0) return !1;
+       const HU = UU.view;
+       return HU.setUint32(dU + 0, aU, !0), HU.setUint32(dU + 4, EU, !0), HU.setFloat32(dU + 8, cU, !0), HU.setFloat32(dU + 12, XU, !0), !0
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L307-L336` → after: `L1067-L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1067-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1067-L1073) · [Before (L307-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L307-L336)

```diff
-     function qD(DD) {
-       if ("undefined" === typeof window) return null;
-       const ED = new URLSearchParams(window.location.search).get(DD);
-       if (null !== ED) return ED;
-       try {
-         return window.localStorage.getItem(DD)
-       } catch {
-         return null
-       }
-     }
- 
-     function BD() {
-       var DD;
-       if (void 0 === (null === (DD = KD) || void 0 === DD ? void 0 : DD.pDD) || (0, ID.f)()) return !1;
-       const ED = qD("labImageLevels");
-       return "on" === ED || "off" === ED ? "on" === ED : (0, yD.c)()
- ... (14 more removed lines; see GitHub link above)
+     function ua(UU, pU, aU, EU, cU, XU, dU) {
+       const HU = UU.nA(385, pU, 36 + dU.length);
+       if (HU < 0) return !1;
+       const sU = UU.view;
+       sU.setUint32(HU + 0, aU, !0), sU.setUint32(HU + 4, EU, !0);
+       for (let hU = 0; hU < 3; hU++) sU.setFloat64(HU + 8 + 8 * hU, cU[hU], !0);
+       return sU.setUint32(HU + 32, XU, !0), na(sU).set(dU, sU.byteOffset + HU + 36), !0
```

#### 21. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L339-L340` → after: `L1076-L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1076-L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1076-L1083) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L339-L340)

```diff
-     function XD(DD) {
-       return BD() ? oD(DD()) : null
+     function Ya(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+       const hU = UU.nA(386, pU, 56 + sU.length);
+       if (hU < 0) return !1;
+       const DU = UU.view;
+       DU.setUint32(hU + 0, aU, !0), DU.setUint8(hU + 4, EU);
+       for (let vU = 0; vU < 4; vU++) DU.setFloat32(hU + 8 + 4 * vU, cU[vU], !0);
+       for (let vU = 0; vU < 3; vU++) DU.setFloat64(hU + 24 + 8 * vU, XU[vU], !0);
+       return DU.setUint32(hU + 48, dU, !0), DU.setUint32(hU + 52, HU, !0), na(DU).set(sU, DU.byteOffset + hU + 56), !0
```

#### 22. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L343-L360` → after: `L1086-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1086-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1086-L1096) · [Before (L343-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L343-L360)

```diff
-     function oD(DD) {
-       var ED;
-       let {
-         width: aD,
-         height: cD,
-         texels: mD
-       } = DD;
-       if (void 0 === (null === (ED = KD) || void 0 === ED ? void 0 : ED.pDD)) return null;
-       const kD = QD++;
-       return KD.pDD(kD, aD, cD, mD), {
-         id: kD,
-         width: aD,
-         height: cD
-       }
-     }
-     const LD = new Map,
- ... (2 more removed lines; see GitHub link above)
+     function Na(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+       const hU = UU.nA(387, pU, 56);
+       if (hU < 0) return !1;
+       const DU = UU.view;
+       DU.setUint32(hU + 0, aU, !0), DU.setUint16(hU + 4, EU, !0), DU.setUint8(hU + 6, cU);
+       for (let vU = 0; vU < 3; vU++) DU.setFloat64(hU + 8 + 8 * vU, XU[vU], !0);
+       for (let vU = 0; vU < 2; vU++) DU.setFloat32(hU + 32 + 4 * vU, dU[vU], !0);
+       DU.setFloat32(hU + 40, HU, !0);
+       for (let vU = 0; vU < 3; vU++) DU.setFloat32(hU + 44 + 4 * vU, sU[vU], !0);
+       return !0
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L362-L368` → after: `L1098-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1098-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1098-L1122) · [Before (L362-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L362-L368)

```diff
-     function zD(DD) {
-       var ED;
-       if (KD = DD, null !== DD) {
-         null === (ED = DD.FY) || void 0 === ED || ED.call(DD, hD), BD() && (0, kD.p)();
-         for (const [ED, aD] of HD) fD(DD, ED, aD);
-         HD.clear()
-       }
+     function La(UU, pU, aU) {
+       const EU = UU.nA(388, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
+     }
+ 
+     function Ga(UU, pU, aU, EU) {
+       const cU = UU.nA(389, pU, 8);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setInt32(cU + 0, aU, !0), XU.setFloat32(cU + 4, EU, !0), !0
+     }
+ 
+     function Sa(UU, pU, aU, EU) {
+       const cU = UU.nA(390, pU, 8);
+       if (cU < 0) return !1;
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L372` → after: `L1126-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1126-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1126-L1128) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L372)

```diff
-       rD.has(ED) && void 0 !== DD.rY ? DD.rY(ED, aD) : DD.VY(ED, aD)
+       const EU = UU.nA(392, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
```

#### 25. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L375-L376` → after: `L1131-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1131-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1131-L1135) · [Before (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L375-L376)

```diff
-     function lD(DD, ED) {
-       KD ? fD(KD, DD, ED) : HD.set(DD, ED)
+     function ea(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(393, pU, 12);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setUint32(XU + 0, aU, !0), dU.setUint16(XU + 4, EU, !0), dU.setFloat32(XU + 8, cU, !0), !0
```

#### 26. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L379-L381` → after: `L1138-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1138-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1138-L1146) · [Before (L379-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L379-L381)

```diff
-     function hD(DD) {
-       const ED = rD.get(DD);
-       void 0 !== ED && (ED.wanted = !0, YD(DD, ED))
+     function Qa(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU) {
+       const nU = UU.nA(394, pU, 60 + AU.length);
+       if (nU < 0) return !1;
+       const MU = UU.view;
+       MU.setUint32(nU + 0, aU, !0), MU.setUint16(nU + 4, EU, !0), MU.setUint8(nU + 6, cU), MU.setUint8(nU + 7, XU);
+       for (let KU = 0; KU < 3; KU++) MU.setFloat64(nU + 8 + 8 * KU, dU[KU], !0);
+       MU.setFloat32(nU + 32, HU, !0), MU.setInt32(nU + 36, sU, !0);
+       for (let KU = 0; KU < 3; KU++) MU.setFloat32(nU + 40 + 4 * KU, hU[KU], !0);
+       return MU.setFloat32(nU + 52, DU, !0), MU.setFloat32(nU + 56, vU, !0), na(MU).set(AU, MU.byteOffset + nU + 60), !0
```

#### 27. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L384-L428` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1149-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1149-L1167) · [Before (L384-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L384-L428)

```diff
-     function YD(DD, ED) {
-       if (ED.trying || !ED.wanted || rD.get(DD) !== ED) return;
-       const aD = function(DD) {
-         const ED = null === DD.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
-           aD = ED && DD.failures >= WD && DD.failures % 2 === 0 ? "image" : "blob";
-         if (DD.unsettled[aD] < eD) return aD;
-         const cD = "image" === aD ? "blob" : "image";
-         return ("blob" === cD || ED) && DD.unsettled[cD] < eD ? cD : null
-       }(ED);
-       null !== aD ? (ED.trying = !0, (0, uD.r)((cD => {
-         rD.get(DD) === ED && ED.wanted ? function(DD, ED, aD, cD) {
-           ED.unsettled[aD]++;
-           let mD = !1;
-           const kD = setTimeout((() => {
-               vD(new Error(`unsettled after ${VD} ms`))
-             }), VD),
- ... (29 more removed lines; see GitHub link above)
+     function ta(UU, pU, aU) {
+       const EU = UU.nA(398, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
+     }
+ 
+     function Ja(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(399, pU, 12);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setUint32(XU + 0, aU, !0), dU.setUint32(XU + 4, EU, !0), dU.setFloat32(XU + 8, cU, !0), !0
+     }
+ 
+     function ya(UU, pU, aU) {
+       const EU = UU.nA(400, pU, 128);
+       if (EU < 0) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L432-L435` → after: `L1171-L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1171-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1171-L1173) · [Before (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L432-L435)

```diff
-       const cD = KD;
-       if (void 0 === (null === cD || void 0 === cD ? void 0 : cD.gDD)) return null;
-       const mD = QD++;
-       return cD.gDD(mD, ED, aD, DD), mD
+       const EU = UU.nA(448, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setFloat32(EU + 0, aU, !0), !0
```

#### 29. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L439-L529` → after: `L1177-L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1177-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1177-L1262) · [Before (L439-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L439-L529)

```diff
-       const mD = QD++;
-       if ((0, ID.f)()) {
-         const kD = DD.width * DD.height * 4;
-         rD.set(mD, {
-           bytes: ED,
-           rederive: aD,
-           decodedBytes: kD,
-           url: cD,
-           orientation: "none",
-           wanted: !1,
-           trying: !1,
-           unsettled: {
-             blob: 0,
-             image: 0
-           },
-           blocked: !1,
- ... (75 more removed lines; see GitHub link above)
+       const cU = UU.nA(450, pU, 12);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       for (let dU = 0; dU < 2; dU++) XU.setFloat32(cU + 0 + 4 * dU, aU[dU], !0);
+       return XU.setUint8(cU + 8, EU), !0
+     }
+ 
+     function ga(UU, pU, aU, EU) {
+       const cU = UU.nA(452, pU, 8);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setFloat32(cU + 0, aU, !0), XU.setUint8(cU + 4, EU), !0
+     }
+ 
+     function ma(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(454, pU, 4);
+ ... (70 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L533-L534` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1266) · [Before (L533-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L533-L534)

```diff
-       const aD = xD.get(ED);
-       void 0 !== aD && (!aD.holders.delete(DD) || aD.holders.size > 0) || EE(ED)
+       return !(UU.nA(576, pU, 0) < 0)
```

#### 31. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L537-L539` → after: `L1269-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1269-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/351.js#L1269-L1276) · [Before (L537-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/351.js#L537-L539)

```diff
-     function DE(DD) {
-       const ED = xD.get(DD);
-       void 0 !== ED && ED.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${DD} is shared: releaseHeldImage releases it once its last holder does`) : EE(DD)
+     function sE(UU, pU, aU, EU, cU, XU) {
+       const dU = UU.nA(577, pU, 36 + XU.length);
+       if (dU < 0) return !1;
+       const HU = UU.view;
+       HU.setUint8(dU + 0, aU);
+       for (let sU = 0; sU < 16; sU++) HU.setUint8(dU + 4 + 1 * sU, EU[sU]);
+       for (let sU = 0; sU < 16; sU++) HU.setUint8(dU + 20 + 1 * sU, cU[sU]);
+       return na(HU).set(XU, HU.byteOffset + dU + 36), !0
```
